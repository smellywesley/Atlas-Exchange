import { NextResponse } from "next/server";

import { coordinateProviderRequestSchema } from "@/lib/catalogue-provider-contract";
import { NO_STORE_HEADERS, takeGlobalRateLimit } from "@/lib/request-guard";
import { buildUniversityCatalogue } from "@/lib/university-catalogue-provider";

export async function GET(request: Request) {
  const globalLimit = takeGlobalRateLimit("route:university-catalogue", 12, 60_000);
  if (!globalLimit.allowed) {
    return NextResponse.json(
      { error: "Too many university catalogue requests." },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(globalLimit.retryAfterSeconds)
        }
      }
    );
  }

  const url = new URL(request.url);
  const parsedProvider = coordinateProviderRequestSchema.safeParse(
    url.searchParams.get("coordinateProvider") ?? "catalogue"
  );
  if (!parsedProvider.success) {
    return NextResponse.json(
      {
        error: "Invalid coordinate provider.",
        allowed: coordinateProviderRequestSchema.options
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const catalogue = await buildUniversityCatalogue({
    coordinateProvider: parsedProvider.data,
    signal: request.signal
  });
  return NextResponse.json(catalogue, { headers: NO_STORE_HEADERS });
}
