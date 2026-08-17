import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { createRequire } from "node:module";
import ts from "typescript";

const nativeRequire = createRequire(import.meta.url);
const modules = new Map();

function loadTypeScriptModule(filePath) {
  const resolvedPath = path.resolve(filePath);
  if (modules.has(resolvedPath)) return modules.get(resolvedPath).exports;

  const module = { exports: {} };
  modules.set(resolvedPath, module);
  const output = ts.transpileModule(fs.readFileSync(resolvedPath, "utf8"), {
    compilerOptions: {
      esModuleInterop: true,
      module: ts.ModuleKind.CommonJS,
      resolveJsonModule: true,
      target: ts.ScriptTarget.ES2022
    }
  }).outputText;

  vm.runInNewContext(output, {
    module,
    exports: module.exports,
    process,
    console,
    Date,
    URL,
    Request,
    AbortController,
    setTimeout,
    clearTimeout,
    fetch,
    require(specifier) {
      if (specifier.endsWith("sources-and-permissions.json")) {
        return JSON.parse(
          fs.readFileSync("public/images/universities/sources-and-permissions.json", "utf8")
        );
      }
      if (specifier.startsWith(".")) {
        const candidate = path.resolve(path.dirname(resolvedPath), specifier);
        return loadTypeScriptModule(path.extname(candidate) ? candidate : `${candidate}.ts`);
      }
      return nativeRequire(specifier);
    }
  });

  return module.exports;
}

const contracts = loadTypeScriptModule("src/lib/catalogue-provider-contract.ts");
const provider = loadTypeScriptModule("src/lib/university-catalogue-provider.ts");
const exchangeMap = loadTypeScriptModule("src/lib/exchange-map-data.ts");

test("catalogue API contract covers all universities without fabricated coordinates", async () => {
  const result = await provider.buildUniversityCatalogue({
    coordinateProvider: "catalogue",
    now: () => new Date("2026-07-30T10:00:00.000Z")
  });
  const parsed = contracts.universityCatalogueResponseSchema.safeParse(result);
  const canonicalCount = exchangeMap.getAllUniversities().length;

  assert.equal(parsed.success, true, parsed.success ? "" : JSON.stringify(parsed.error.issues));
  assert.equal(result.universities.length, canonicalCount);
  assert.equal(new Set(result.universities.map((item) => item.id)).size, canonicalCount);
  assert.equal(result.provider.total, canonicalCount);
  assert.equal(result.provider.catalogueResolved, 45);
  assert.equal(result.provider.providerResolved, 0);
  assert.equal(result.provider.unresolved, canonicalCount - 45);
  assert.equal(result.provider.providerErrors, 0);
  assert.equal(result.provider.fetchedAt, "2026-07-30T10:00:00.000Z");

  const ucl = result.universities.find((item) => item.name === "University College London");
  assert.deepEqual(
    { ...ucl.coordinate.coordinates },
    { latitude: 51.5246, longitude: -0.134 }
  );
  assert.equal(ucl.coordinate.provenance.status, "verified-catalogue");

  const waterloo = result.universities.find((item) => item.name === "University of Waterloo");
  assert.equal(waterloo.coordinate.coordinates, null);
  assert.equal(waterloo.coordinate.provenance.status, "unresolved");
  assert.match(waterloo.coordinate.warning, /no campus-level coordinate/i);
  assert.equal(JSON.stringify(waterloo.coordinate).includes("43.4643"), false);
});

test("accommodation provider listings never masquerade as generated search links", async () => {
  const result = await provider.buildUniversityCatalogue({
    coordinateProvider: "catalogue",
    now: () => new Date("2026-07-30T10:00:00.000Z")
  });
  const ucl = result.universities.find((item) => item.name === "University College London");
  const waterloo = result.universities.find((item) => item.name === "University of Waterloo");

  assert.deepEqual(Array.from(ucl.accommodation.providerListings), []);
  assert.equal(ucl.accommodation.officialHousingLinks.length, 1);
  assert.equal(ucl.accommodation.officialHousingLinks[0].kind, "official-housing-link");
  assert.equal(ucl.accommodation.liveSearchLinks[0].kind, "live-search-link");
  assert.equal(ucl.accommodation.liveSearchLinks[0].status, "discovery-only");
  assert.deepEqual(Array.from(waterloo.accommodation.providerListings), []);
  assert.deepEqual(Array.from(waterloo.accommodation.officialHousingLinks), []);
  assert.equal(waterloo.accommodation.liveSearchLinks.length, 1);
});

test("official Google Places client sends bounded fields and preserves provenance", async () => {
  let request;
  const google = provider.createGooglePlacesCoordinateProvider({
    apiKey: "test-google-places-key",
    now: () => new Date("2026-07-30T11:00:00.000Z"),
    fetchImpl: async (url, init) => {
      request = { url, init };
      return {
        ok: true,
        status: 200,
        async json() {
          return {
            places: [{
              id: "ChIJ-campus",
              displayName: { text: "University of Waterloo" },
              formattedAddress: "200 University Ave W, Waterloo, ON",
              location: { latitude: 43.4723, longitude: -80.5449 },
              googleMapsUri: "https://maps.google.com/?cid=123",
              types: ["university"]
            }]
          };
        }
      };
    }
  });

  const result = await google.resolve({
    universityName: "University of Waterloo",
    city: "Waterloo",
    country: "Canada"
  });

  assert.equal(request.url, "https://places.googleapis.com/v1/places:searchText");
  assert.equal(request.init.method, "POST");
  assert.equal(request.init.headers["X-Goog-Api-Key"], "test-google-places-key");
  assert.match(request.init.headers["X-Goog-FieldMask"], /places\.location/);
  assert.deepEqual(
    JSON.parse(request.init.body),
    {
      textQuery: "University of Waterloo, Waterloo, Canada",
      languageCode: "en",
      maxResultCount: 1
    }
  );
  assert.deepEqual(
    { ...result.coordinates },
    { latitude: 43.4723, longitude: -80.5449 }
  );
  assert.equal(result.provenance.provider, "google-places");
  assert.equal(result.provenance.providerRecordId, "ChIJ-campus");
  assert.equal(result.provenance.fetchedAt, "2026-07-30T11:00:00.000Z");
  assert.equal(result.provenance.status, "provider-resolved");
});

test("provider failures return explicit nulls across the full catalogue", async () => {
  let calls = 0;
  const failingProvider = {
    id: "google-places",
    async resolve() {
      calls += 1;
      throw new Error("provider down");
    }
  };

  const result = await provider.buildUniversityCatalogue({
    coordinateProvider: "google-places",
    provider: failingProvider,
    maxProviderConcurrency: 3,
    maxProviderLookups: 2,
    now: () => new Date("2026-07-30T12:00:00.000Z")
  });
  const unresolved = result.universities.filter(
    (item) => item.coordinate.provenance.status === "provider-error"
  );
  const canonicalCount = exchangeMap.getAllUniversities().length;

  assert.equal(calls, 2);
  assert.equal(unresolved.length, 2);
  assert.equal(unresolved.every((item) => item.coordinate.coordinates === null), true);
  assert.equal(result.universities.length, canonicalCount);
  assert.equal(result.provider.status, "failed");
  assert.equal(result.provider.providerErrors, 2);
  assert.equal(result.provider.unresolved, canonicalCount - 45 - 2);
});

test("requesting Google without configuration performs no provider calls", async () => {
  const result = await provider.buildUniversityCatalogue({
    coordinateProvider: "google-places",
    provider: null,
    now: () => new Date("2026-07-30T13:00:00.000Z")
  });

  assert.equal(result.provider.configured, false);
  assert.equal(result.provider.active, "catalogue");
  assert.equal(result.provider.status, "not-configured");
  assert.equal(result.provider.providerResolved, 0);
  assert.equal(
    result.provider.providerErrors,
    exchangeMap.getAllUniversities().length - 45
  );
  assert.equal(
    result.universities
      .filter((item) => item.coordinate.provenance.status === "provider-error")
      .every((item) => item.coordinate.coordinates === null),
    true
  );
});
