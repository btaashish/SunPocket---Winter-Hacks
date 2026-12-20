import { expect, test } from "vitest";
import type { PlanRequest, PlanResponse, SeatPlan } from "../api/types";
import { replanPreview } from "./preview";

const request = { earliestDeparture: "09:00" } as PlanRequest;
const neem = { seatId: "neem", arrival: "09:02" } as SeatPlan;
const library = { seatId: "library", arrival: "09:08" } as SeatPlan;
const visit = (recommendation: SeatPlan | null, alternatives: SeatPlan[] = []) => ({
  request,
  plan: { recommendation, alternatives } as PlanResponse,
});
const first = visit(neem, [library]);
const manual = { seatId: "neem", minute: 600 };

test("rerouting follows the new arrival even when the request is unchanged", () => {
  expect(replanPreview(first, visit(library), manual)).toEqual({ seatId: "library", minute: 548 });
  expect(replanPreview(first, visit({ ...neem, arrival: "09:04" }), manual).minute).toBe(544);
});
test("scrubbing survives a route-only update, but resets with a fresh request", () => {
  expect(replanPreview(first, visit(neem), manual)).toEqual(manual);
  expect(replanPreview(first, { ...first, request: { ...request } }, manual).minute).toBe(542);
});
test("losing an alternative or all seats clears a stale selection", () => {
  const preview = { seatId: "library", minute: 590 };
  expect(replanPreview(first, first, preview)).toEqual(preview);
  expect(replanPreview(first, visit(neem), preview)).toEqual({ seatId: "neem", minute: 542 });
  expect(replanPreview(first, visit(null), preview)).toEqual({ seatId: null, minute: 540 });
});
