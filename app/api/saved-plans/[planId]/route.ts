export const runtime = "nodejs";
export const maxDuration = 15;

import {
  GET as getSavedPlan,
  PUT as updateSavedPlan
} from "../../../../src/lib/saved-plan-http";

type RouteContext = {
  params: Promise<{ planId: string }>;
};

export function GET(request: Request, context: RouteContext) {
  return getSavedPlan(request, context);
}

export function PUT(request: Request, context: RouteContext) {
  return updateSavedPlan(request, context);
}
