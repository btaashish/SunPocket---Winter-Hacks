import type { PlanRequest, PlanResponse, SeatPlan } from "../api/types";
import { toMinutes } from "./time";

export interface Preview {
  seatId: string | null;
  minute: number;
}

export const atArrival = (seat: SeatPlan | null, request: PlanRequest): Preview => ({
  seatId: seat?.seatId ?? null,
  minute: toMinutes(seat?.arrival ?? request.earliestDeparture),
});

type Visit = { request: PlanRequest; plan: PlanResponse };

/** Keep a scrubbed time only while the user is inspecting the same valid result. */
export function replanPreview(previous: Visit | null, next: Visit, current: Preview): Preview {
  const before = previous?.plan.recommendation;
  const best = next.plan.recommendation;
  if (!previous || previous.request !== next.request || !best ||
      before?.seatId !== best.seatId || before.arrival !== best.arrival) {
    return atArrival(best, next.request);
  }
  if (current.seatId === best.seatId) return current;
  const alternative = next.plan.alternatives.find((s) => s.seatId === current.seatId);
  if (!alternative) return atArrival(best, next.request);
  const old = previous.plan.alternatives.find((s) => s.seatId === current.seatId);
  return old?.arrival === alternative.arrival ? current : atArrival(alternative, next.request);
}
