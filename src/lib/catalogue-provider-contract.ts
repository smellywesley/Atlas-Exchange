import { z } from "zod";

export const coordinateProviderRequestSchema = z.enum([
  "catalogue",
  "auto",
  "google-places"
]);

export type CoordinateProviderRequest = z.infer<typeof coordinateProviderRequestSchema>;

export const universityCoordinatesSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180)
});

export type UniversityCoordinates = z.infer<typeof universityCoordinatesSchema>;

export const coordinateResolutionStatusSchema = z.enum([
  "verified-catalogue",
  "provider-resolved",
  "unresolved",
  "provider-error"
]);

export type CoordinateResolutionStatus = z.infer<typeof coordinateResolutionStatusSchema>;

export const coordinateProvenanceSchema = z.object({
  provider: z.enum(["atlas-catalogue", "google-places", "none"]),
  sourceId: z.string().min(1),
  sourceUrl: z.string().url().nullable(),
  providerRecordId: z.string().min(1).nullable(),
  fetchedAt: z.string().min(1),
  status: coordinateResolutionStatusSchema
});

export const coordinateResolutionSchema = z.object({
  coordinates: universityCoordinatesSchema.nullable(),
  provenance: coordinateProvenanceSchema,
  warning: z.string().min(1).nullable()
}).superRefine((resolution, context) => {
  const hasCoordinates = resolution.coordinates !== null;
  const resolved =
    resolution.provenance.status === "verified-catalogue" ||
    resolution.provenance.status === "provider-resolved";

  if (hasCoordinates !== resolved) {
    context.addIssue({
      code: "custom",
      path: ["coordinates"],
      message: "Coordinates must exist only for resolved coordinate statuses."
    });
  }
});

export type CoordinateResolution = z.infer<typeof coordinateResolutionSchema>;

export const accommodationProviderListingSchema = z.object({
  kind: z.literal("provider-listing"),
  provider: z.string().min(1),
  providerRecordId: z.string().min(1),
  url: z.string().url(),
  fetchedAt: z.string().min(1),
  status: z.literal("provider-verified")
});

export const officialHousingLinkSchema = z.object({
  kind: z.literal("official-housing-link"),
  provider: z.literal("university"),
  url: z.string().url(),
  fetchedAt: z.string().min(1),
  status: z.literal("official-link")
});

export const accommodationLiveSearchLinkSchema = z.object({
  kind: z.literal("live-search-link"),
  provider: z.enum(["google-maps"]),
  query: z.string().min(1),
  url: z.string().url(),
  fetchedAt: z.string().min(1),
  status: z.literal("discovery-only")
});

export const accommodationDiscoverySchema = z.object({
  providerListings: z.array(accommodationProviderListingSchema),
  officialHousingLinks: z.array(officialHousingLinkSchema),
  liveSearchLinks: z.array(accommodationLiveSearchLinkSchema),
  warning: z.string().min(1)
});

export type AccommodationDiscovery = z.infer<typeof accommodationDiscoverySchema>;

export const catalogueUniversitySchema = z.object({
  id: z.string().min(1),
  countryId: z.string().min(1),
  country: z.string().min(1),
  city: z.string().min(1),
  region: z.enum(["asia", "europe", "uk", "us", "south-america"]),
  name: z.string().min(1),
  partnership: z.enum(["university-wide", "faculty-level"]),
  faculties: z.array(z.string().min(1)),
  sourceUrl: z.string().url().nullable(),
  imagePath: z.string().startsWith("/images/universities/"),
  coordinate: coordinateResolutionSchema,
  accommodation: accommodationDiscoverySchema
});

export type CatalogueUniversity = z.infer<typeof catalogueUniversitySchema>;

export const catalogueProviderStatusSchema = z.object({
  requested: coordinateProviderRequestSchema,
  active: z.enum(["catalogue", "google-places"]),
  configured: z.boolean(),
  status: z.enum(["ready", "not-configured", "partial", "failed"]),
  fetchedAt: z.string().min(1),
  total: z.number().int().nonnegative(),
  catalogueResolved: z.number().int().nonnegative(),
  providerResolved: z.number().int().nonnegative(),
  unresolved: z.number().int().nonnegative(),
  providerErrors: z.number().int().nonnegative()
});

export const universityCatalogueResponseSchema = z.object({
  catalogueVersion: z.literal("2026-07-30"),
  provider: catalogueProviderStatusSchema,
  universities: z.array(catalogueUniversitySchema),
  warnings: z.array(z.string().min(1))
}).superRefine((response, context) => {
  const counts = response.provider;
  const counted =
    counts.catalogueResolved +
    counts.providerResolved +
    counts.unresolved +
    counts.providerErrors;

  if (counts.total !== response.universities.length || counted !== counts.total) {
    context.addIssue({
      code: "custom",
      path: ["provider", "total"],
      message: "Provider counts must cover every returned university."
    });
  }
});

export type UniversityCatalogueResponse = z.infer<typeof universityCatalogueResponseSchema>;

export type CampusCoordinateProviderInput = {
  universityName: string;
  city: string;
  country: string;
};

export type CampusCoordinateProvider = {
  readonly id: "google-places";
  resolve(
    input: CampusCoordinateProviderInput,
    signal?: AbortSignal
  ): Promise<CoordinateResolution>;
};
