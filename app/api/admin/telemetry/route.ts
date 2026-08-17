import { NextResponse } from "next/server";

import { NO_STORE_HEADERS } from "@/lib/request-guard";
import { authorizeTelemetryAdmin } from "@/lib/telemetry-admin-auth";
import { getTelemetrySummary } from "@/lib/telemetry-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authorization = authorizeTelemetryAdmin(request);
  if (!authorization.authorized) {
    const notConfigured = authorization.reason === "not-configured";
    return NextResponse.json(
      { error: notConfigured ? "Telemetry admin access is not configured." : "Unauthorized." },
      {
        status: notConfigured ? 503 : 401,
        headers: {
          ...NO_STORE_HEADERS,
          ...(notConfigured ? {} : { "WWW-Authenticate": "Bearer" })
        }
      }
    );
  }

  const days = parseDays(new URL(request.url).searchParams.get("days"));
  if (days === null) {
    return NextResponse.json(
      { error: "days must be an integer between 1 and 90." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const summary = await getTelemetrySummary({ days });
    return NextResponse.json(summary, { headers: NO_STORE_HEADERS });
  } catch (error) {
    console.error(
      "Telemetry summary failed",
      error instanceof Error ? error.name : "UnknownError"
    );
    return NextResponse.json(
      { error: "Telemetry summary is temporarily unavailable." },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }
}

function parseDays(value: string | null) {
  if (value === null) return 7;
  if (!/^\d{1,2}$/.test(value)) return null;
  const days = Number(value);
  return days >= 1 && days <= 90 ? days : null;
}
