import { timingSafeEqual } from "node:crypto";

export type TelemetryAdminAuthResult =
  | { authorized: true }
  | { authorized: false; reason: "not-configured" | "unauthorized" };

export function authorizeTelemetryAdmin(
  request: Request,
  configuredToken = process.env.TELEMETRY_ADMIN_TOKEN
): TelemetryAdminAuthResult {
  if (!configuredToken || configuredToken.length < 24) {
    return { authorized: false, reason: "not-configured" };
  }

  const authorization = request.headers.get("authorization");
  const match = authorization?.match(/^Bearer ([\x21-\x7e]+)$/);
  if (!match) return { authorized: false, reason: "unauthorized" };

  const supplied = Buffer.from(match[1], "utf8");
  const expected = Buffer.from(configuredToken, "utf8");
  if (supplied.length !== expected.length) {
    return { authorized: false, reason: "unauthorized" };
  }

  return timingSafeEqual(supplied, expected)
    ? { authorized: true }
    : { authorized: false, reason: "unauthorized" };
}
