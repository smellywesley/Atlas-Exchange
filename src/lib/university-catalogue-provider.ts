import { z } from "zod";

import { getVerifiedCatalogueCoordinates } from "./catalogue-coordinate-index";
import {
  coordinateResolutionSchema,
  universityCatalogueResponseSchema,
  universityCoordinatesSchema,
  type CampusCoordinateProvider,
  type CampusCoordinateProviderInput,
  type CoordinateProviderRequest,
  type CoordinateResolution,
  type UniversityCatalogueResponse
} from "./catalogue-provider-contract";
import { londonPartners } from "./demo-data";
import { getAllUniversities, type SearchableExchangeUniversity } from "./exchange-map-data";
import { getUniversityImagePath, toUniversityAssetSlug } from "./university-assets";

const GOOGLE_PLACES_ENDPOINT = "https://places.googleapis.com/v1/places:searchText";
const GOOGLE_PLACES_FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.location",
  "places.googleMapsUri",
  "places.types"
].join(",");
const DEFAULT_GOOGLE_TIMEOUT_MS = 5_000;
const DEFAULT_PROVIDER_CONCURRENCY = 4;
const DEFAULT_PROVIDER_LOOKUP_LIMIT = 60;

const googlePlacesResponseSchema = z.object({
  places: z.array(z.object({
    id: z.string().min(1),
    displayName: z.object({
      text: z.string().min(1)
    }),
    formattedAddress: z.string().optional(),
    location: universityCoordinatesSchema,
    googleMapsUri: z.string().url().optional(),
    types: z.array(z.string()).optional()
  })).default([])
});

type FetchLike = (
  input: string | URL | Request,
  init?: RequestInit
) => Promise<Pick<Response, "ok" | "status" | "json">>;

type GooglePlacesProviderOptions = {
  apiKey: string;
  fetchImpl?: FetchLike;
  timeoutMs?: number;
  now?: () => Date;
};

type BuildCatalogueOptions = {
  coordinateProvider?: CoordinateProviderRequest;
  provider?: CampusCoordinateProvider | null;
  now?: () => Date;
  maxProviderConcurrency?: number;
  maxProviderLookups?: number;
  signal?: AbortSignal;
};

const officialHousingByUniversity = new Map(
  londonPartners.map((partner) => [partner.name.toLowerCase(), partner.accommodationUrl] as const)
);

export function isGooglePlacesConfigured(env: NodeJS.ProcessEnv = process.env) {
  return Boolean(
    env.GOOGLE_PLACES_API_KEY?.trim() &&
    env.GOOGLE_PLACES_PROVIDER_ENABLED !== "false"
  );
}

export function createGooglePlacesCoordinateProvider(
  options: GooglePlacesProviderOptions
): CampusCoordinateProvider {
  const apiKey = options.apiKey.trim();
  if (!apiKey) {
    throw new TypeError("A Google Places API key is required.");
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  const timeoutMs = normalizePositiveInteger(
    options.timeoutMs,
    DEFAULT_GOOGLE_TIMEOUT_MS
  );
  const now = options.now ?? (() => new Date());

  return {
    id: "google-places",
    async resolve(input, signal) {
      const query = campusQuery(input);
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), timeoutMs);
      const relayAbort = () => controller.abort();
      signal?.addEventListener("abort", relayAbort, { once: true });

      try {
        const response = await fetchImpl(GOOGLE_PLACES_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask": GOOGLE_PLACES_FIELD_MASK
          },
          body: JSON.stringify({
            textQuery: query,
            languageCode: "en",
            maxResultCount: 1
          }),
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`Google Places request failed with status ${response.status}.`);
        }

        const parsed = googlePlacesResponseSchema.safeParse(await response.json());
        if (!parsed.success) {
          throw new Error("Google Places returned an invalid coordinate payload.");
        }

        const place = parsed.data.places[0];
        const fetchedAt = now().toISOString();
        if (!place) {
          return unresolvedCoordinate(
            fetchedAt,
            "google-places",
            "Google Places returned no campus match."
          );
        }

        return coordinateResolutionSchema.parse({
          coordinates: place.location,
          provenance: {
            provider: "google-places",
            sourceId: `google-place:${place.id}`,
            sourceUrl: place.googleMapsUri ?? null,
            providerRecordId: place.id,
            fetchedAt,
            status: "provider-resolved"
          },
          warning:
            "Coordinates were returned by Google Places for the campus query; confirm the campus if the institution has multiple locations."
        });
      } finally {
        clearTimeout(timeout);
        signal?.removeEventListener("abort", relayAbort);
      }
    }
  };
}

export async function buildUniversityCatalogue(
  options: BuildCatalogueOptions = {}
): Promise<UniversityCatalogueResponse> {
  const requested = options.coordinateProvider ?? "catalogue";
  const now = options.now ?? (() => new Date());
  const fetchedAt = now().toISOString();
  const configured = options.provider !== undefined
    ? options.provider !== null
    : isGooglePlacesConfigured();
  const provider = options.provider === undefined
    ? createConfiguredGooglePlacesProvider(now)
    : options.provider;
  const useProvider =
    requested === "google-places" ||
    (requested === "auto" && configured);
  const maxProviderLookups = normalizePositiveInteger(
    options.maxProviderLookups,
    readPositiveIntegerEnv("GOOGLE_PLACES_MAX_LOOKUPS", DEFAULT_PROVIDER_LOOKUP_LIMIT)
  );
  const maxProviderConcurrency = normalizePositiveInteger(
    options.maxProviderConcurrency,
    readPositiveIntegerEnv(
      "GOOGLE_PLACES_MAX_CONCURRENCY",
      DEFAULT_PROVIDER_CONCURRENCY
    )
  );
  const catalogue = getAllUniversities();
  let lookupsStarted = 0;

  const universities = await mapWithConcurrency(
    catalogue,
    maxProviderConcurrency,
    async (university) => {
      const exact = getVerifiedCatalogueCoordinates(university);
      let coordinate: CoordinateResolution;

      if (exact) {
        coordinate = coordinateResolutionSchema.parse({
          coordinates: exact,
          provenance: {
            provider: "atlas-catalogue",
            sourceId: "exchange-map-data:universityCoordinates",
            sourceUrl: null,
            providerRecordId: null,
            fetchedAt,
            status: "verified-catalogue"
          },
          warning: null
        });
      } else if (!useProvider) {
        coordinate = unresolvedCoordinate(
          fetchedAt,
          "none",
          "No campus-level coordinate exists in the verified catalogue."
        );
      } else if (!provider) {
        coordinate = unresolvedCoordinate(
          fetchedAt,
          "none",
          "Google Places is not configured; no coordinate was substituted.",
          "provider-error"
        );
      } else if (lookupsStarted >= maxProviderLookups) {
        coordinate = unresolvedCoordinate(
          fetchedAt,
          "none",
          "Provider lookup budget was exhausted; no coordinate was substituted."
        );
      } else {
        lookupsStarted += 1;
        coordinate = await resolveWithStrictFallback(provider, university, fetchedAt, options.signal);
      }

      return buildCatalogueUniversity(university, coordinate, fetchedAt);
    }
  );

  const statusCounts = countStatuses(universities.map((item) => item.coordinate));
  const providerStatus = !useProvider
    ? "ready"
    : !configured
      ? "not-configured"
      : statusCounts.providerErrors > 0
        ? statusCounts.providerResolved > 0 ? "partial" : "failed"
        : statusCounts.unresolved > 0 ? "partial" : "ready";
  const warnings = [
    "Catalogue coordinates are campus-level only; unresolved entries intentionally contain null coordinates.",
    "Accommodation provider listings and discovery links are separate. Live-search links do not verify price, availability, commute, or eligibility."
  ];
  if (useProvider && !configured) {
    warnings.push(
      "Google Places was requested but is not configured. The strict catalogue fallback was returned."
    );
  }
  if (lookupsStarted >= maxProviderLookups && statusCounts.unresolved > 0) {
    warnings.push(
      "The Google Places lookup budget was reached; remaining universities were left unresolved."
    );
  }

  return universityCatalogueResponseSchema.parse({
    catalogueVersion: "2026-07-30",
    provider: {
      requested,
      active: useProvider && configured ? "google-places" : "catalogue",
      configured,
      status: providerStatus,
      fetchedAt,
      total: universities.length,
      ...statusCounts
    },
    universities,
    warnings
  });
}

function createConfiguredGooglePlacesProvider(now: () => Date) {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  if (!apiKey || !isGooglePlacesConfigured()) {
    return null;
  }

  return createGooglePlacesCoordinateProvider({
    apiKey,
    timeoutMs: readPositiveIntegerEnv(
      "GOOGLE_PLACES_TIMEOUT_MS",
      DEFAULT_GOOGLE_TIMEOUT_MS
    ),
    now
  });
}

async function resolveWithStrictFallback(
  provider: CampusCoordinateProvider,
  university: SearchableExchangeUniversity,
  fetchedAt: string,
  signal?: AbortSignal
) {
  try {
    const result = await provider.resolve({
      universityName: university.name,
      city: university.city,
      country: university.country.name
    }, signal);
    return coordinateResolutionSchema.parse(result);
  } catch {
    return unresolvedCoordinate(
      fetchedAt,
      provider.id,
      "The coordinate provider failed; no city or country coordinate was substituted.",
      "provider-error"
    );
  }
}

function buildCatalogueUniversity(
  university: SearchableExchangeUniversity,
  coordinate: CoordinateResolution,
  fetchedAt: string
) {
  const query = `${university.name} ${university.city} ${university.country.name} student accommodation`;
  const officialHousingUrl = officialHousingByUniversity.get(university.name.toLowerCase());

  return {
    id: [
      university.countryId,
      toUniversityAssetSlug(university.name),
      university.partnership,
      ...(university.faculties ?? []).map((faculty) => faculty.toLowerCase())
    ].join(":"),
    countryId: university.countryId,
    country: university.country.name,
    city: university.city,
    region: university.country.region,
    name: university.name,
    partnership: university.partnership,
    faculties: university.faculties ?? [],
    sourceUrl: university.sourceUrl ?? null,
    imagePath: getUniversityImagePath(university.name) ??
      `/images/universities/${toUniversityAssetSlug(university.name)}.webp`,
    coordinate,
    accommodation: {
      providerListings: [],
      officialHousingLinks: officialHousingUrl
        ? [{
            kind: "official-housing-link" as const,
            provider: "university" as const,
            url: officialHousingUrl,
            fetchedAt,
            status: "official-link" as const
          }]
        : [],
      liveSearchLinks: [{
        kind: "live-search-link" as const,
        provider: "google-maps" as const,
        query,
        url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
        fetchedAt,
        status: "discovery-only" as const
      }],
      warning:
        "No accommodation listing provider was queried. Search links are discovery-only and must not be treated as listings."
    }
  };
}

function unresolvedCoordinate(
  fetchedAt: string,
  provider: "google-places" | "none",
  warning: string,
  status: "unresolved" | "provider-error" = "unresolved"
): CoordinateResolution {
  return coordinateResolutionSchema.parse({
    coordinates: null,
    provenance: {
      provider,
      sourceId: provider === "google-places" ? "google-places:searchText" : "none",
      sourceUrl: null,
      providerRecordId: null,
      fetchedAt,
      status
    },
    warning
  });
}

function campusQuery(input: CampusCoordinateProviderInput) {
  return `${input.universityName}, ${input.city}, ${input.country}`;
}

function countStatuses(coordinates: CoordinateResolution[]) {
  return {
    catalogueResolved: coordinates.filter(
      (item) => item.provenance.status === "verified-catalogue"
    ).length,
    providerResolved: coordinates.filter(
      (item) => item.provenance.status === "provider-resolved"
    ).length,
    unresolved: coordinates.filter(
      (item) => item.provenance.status === "unresolved"
    ).length,
    providerErrors: coordinates.filter(
      (item) => item.provenance.status === "provider-error"
    ).length
  };
}

async function mapWithConcurrency<T, U>(
  items: T[],
  concurrency: number,
  mapper: (item: T) => Promise<U>
) {
  const results = new Array<U>(items.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < items.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await mapper(items[index]);
    }
  }

  await Promise.all(
    Array.from(
      { length: Math.min(concurrency, Math.max(items.length, 1)) },
      () => worker()
    )
  );
  return results;
}

function readPositiveIntegerEnv(name: string, fallback: number) {
  return normalizePositiveInteger(Number(process.env[name]), fallback);
}

function normalizePositiveInteger(value: number | undefined, fallback: number) {
  return Number.isInteger(value) && (value ?? 0) > 0 ? value as number : fallback;
}
