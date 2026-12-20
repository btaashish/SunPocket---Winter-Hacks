import type { PlanRequest, PlanResponse, Site } from "../api/types";

interface Props {
  site: Site;
  plan: PlanResponse;
  request: PlanRequest;
}

export function Answer({ site, plan, request }: Props) {
  const best = plan.recommendation;
  if (!best) {
    return (
      <div className="answer">
        <h2>No seat fits this visit.</h2>
        <p>
          No seat gives {request.durationMin} minutes of clear sun between {request.earliestDeparture} and{" "}
          {request.latestFinish}
          {request.stepFree ? " on a step-free route" : ""}. Each seat’s reason is listed below.
        </p>
      </div>
    );
  }
  const seat = site.benches.find((b) => b.id === best.seatId)?.name ?? best.seatId;
  const near = plan.baseline;
  const nearName = site.benches.find((b) => b.id === near?.seatId)?.name;
  const places = best.route.nodes
    .slice(1, -1)
    .map((id) => site.nodes.find((n) => n.id === id)?.name)
    .filter(Boolean)
    .join(", ");
  return (
    <div className="answer">
      <h2>{seat} <span>{best.arrival} – {best.finish}</span></h2>
      <p className="walk">
        Leave at <b>{best.departure}</b> · {best.route.travelMin} min walk
        {request.stepFree ? " · Step-free in site data" : " · Steps allowed"}
      </p>
      <div className="sun-total">
        <strong>{best.stayMin} min</strong> of predicted sun
        {near && nearName && (
          <span>Nearest seat · {nearName} at {near.arrival} · <b>{near.clearMin} min</b></span>
        )}
      </div>
      <details>
        <summary>Route and reasons</summary>
        {places && <p>Via {places}</p>}
        <ul>{best.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
      </details>
    </div>
  );
}
