import { Suspense, lazy, useMemo, useState } from "react";
import type { Scenario, Site } from "../api/types";
import { Answer } from "../components/Answer";
import { Baseline } from "../components/Baseline";
import { Challenge } from "../components/Challenge";
import { DayChart } from "../components/DayChart";
import { compass, sunAt } from "../lib/sun";
import { atArrival, type Preview } from "../lib/preview";
import { dayAxis, toClock, toMinutes } from "../lib/time";
import { PlanView } from "../scene/PlanView";
import { SceneBoundary } from "../scene/SceneBoundary";
import type { Planned } from "./Planner";

const CourtyardScene = lazy(() => import("../scene/CourtyardScene"));

interface Props {
  site: Site;
  result: Planned;
  /** The latest edits, which can be a moment ahead of the plan on screen. */
  scenario: Scenario;
  busy: boolean;
  preview: Preview;
  onPreview: (next: Preview) => void;
  onScenario: (scenario: Scenario) => void;
}

function withScenario(site: Site, scenario: Scenario): Site {
  return {
    ...site,
    edges: site.edges.map((e) => (scenario.closedEdges.includes(e.id) ? { ...e, open: false } : e)),
    buildings: site.buildings.map((b) => ({
      ...b,
      ...scenario.buildingHeights.find((h) => h.id === b.id),
    })),
  };
}

export function Results({ site, result, scenario, busy, preview, onPreview, onScenario }: Props) {
  const [view, setView] = useState<"plan" | "3d">("plan");
  const [showShadows, setShowShadows] = useState(true);
  const [sceneError, setSceneError] = useState(false);
  const open3D = () => {
    try {
      const context = document.createElement("canvas").getContext("webgl2");
      if (!context) {
        setSceneError(true);
        return;
      }
      context.getExtension("WEBGL_lose_context")?.loseContext();
      setSceneError(false);
      setView("3d");
    } catch {
      setSceneError(true);
      setView("plan");
    }
  };
  const { seatId: selectedId, minute } = preview;
  const { plan, request } = result;

  // Draw the courtyard this plan was made for, not edits still being worked out.
  const drawnSite = useMemo(() => withScenario(site, result.scenario), [site, result.scenario]);
  const axis = dayAxis(plan.sun, request);
  const now = Math.min(Math.max(minute, axis.start), axis.end, 1439);
  const sun = sunAt(plan.sun, now, site.northOrientationDeg);
  const shown = plan.alternatives.find((p) => p.seatId === selectedId) ?? plan.recommendation;
  const alternate = shown && shown.seatId !== plan.recommendation?.seatId;
  const seatName = site.benches.find((s) => s.id === shown?.seatId)?.name;
  const closed = scenario.closedEdges.at(-1);
  const edgeId = closed ?? plan.recommendation?.route.edges.at(-1);
  const path = site.edges.find((e) => e.id === edgeId);
  const scene = {
    site: drawnSite,
    plan,
    minute: now,
    sun,
    route: shown?.route ?? null,
    chosenSeatId: shown?.seatId ?? null,
    showShadows,
  };
  const overhead = <PlanView {...scene} />;

  return (
    <>
      <div role="status">
        <Answer site={site} plan={plan} request={request} />
        <p className="busy-note">{busy ? "Updating the plan…" : ""}</p>
      </div>

      <section className="scene" aria-label="Courtyard">
        <div className="scene-bar">
          <p>
            {site.dataSource === "synthetic" && <strong>Simulated courtyard. </strong>}
            {sun
              ? `At ${toClock(now)} the sun is ${Math.round(sun.elevation)}° high in the ${compass(sun.azimuth)}.`
              : `At ${toClock(now)} the sun is down.`}
          </p>
          <div className="scene-controls">
            <label className="check">
              <input type="checkbox" checked={showShadows} onChange={(e) => setShowShadows(e.target.checked)} />
              Shadows
            </label>
            <div className="switch" role="group" aria-label="View">
              <button type="button" aria-pressed={view === "plan"} onClick={() => setView("plan")}>
                Plan
              </button>
              <button type="button" aria-pressed={view === "3d"} onClick={open3D}>
                3D
              </button>
            </div>
          </div>
        </div>
        <div className="preview-bar">
          <span>
            <b>{alternate ? "Alternative" : "Map"}</b> · {seatName ? seatName + " · " : ""}{toClock(now)}
          </span>
          {!alternate && path && (
            <button type="button" disabled={busy} onClick={() => onScenario({
              ...scenario,
              closedEdges: closed ? scenario.closedEdges.slice(0, -1) : [...scenario.closedEdges, path.id],
            })}>
              {closed ? "Reopen" : "Close"} {path.name}
            </button>
          )}
          {shown && now !== toMinutes(shown.arrival) && (
            <button type="button" onClick={() => onPreview(atArrival(shown, request))}>
              Jump to arrival · {shown.arrival}
            </button>
          )}
          {alternate && (
            <button type="button" onClick={() => onPreview(atArrival(plan.recommendation, request))}>
              Show recommendation
            </button>
          )}
        </div>
        {sceneError && (
          <p className="scene-note" role="status">
            3D is unavailable. The overhead plan shows the same route. Select 3D to retry.
          </p>
        )}
        <div className="scene-frame">
          {view === "3d" ? (
            <SceneBoundary fallback={overhead} onFailure={() => { setSceneError(true); setView("plan"); }}>
              <Suspense fallback={<p className="loading">Loading the 3D view…</p>}>
                <div className="scene-3d">
                  <CourtyardScene {...scene} />
                </div>
              </Suspense>
            </SceneBoundary>
          ) : (
            overhead
          )}
        </div>
        <p className="scene-note">
          {view === "3d"
            ? "Drag to turn the view. Solid buildings show the lowest height estimate and outlines the tallest. Grey ground depends on the exact height."
            : "Shadows are drawn at seat height. Striped ground depends on the exact building height."}{" "}
          Dashed paths have steps or unknown access.
        </p>
      </section>

      <DayChart
        site={site}
        plan={plan}
        request={request}
        axis={axis}
        minute={now}
        selectedId={shown?.seatId ?? null}
        onMinute={(minute) => onPreview({ ...preview, minute })}
        onSelect={(id) => {
          const seat = plan.alternatives.find((s) => s.seatId === id) ?? plan.recommendation;
          onPreview(atArrival(seat, request));
        }}
      />
      <Baseline site={site} plan={plan} request={request} />
      <Challenge
        site={site}
        scenario={scenario}
        plan={plan}
        busy={busy}
        route={plan.recommendation?.route ?? null}
        onChange={onScenario}
      />

      <section className="limits">
        <h2>What this plan assumes</h2>
        <ul>
          {site.assumptions.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="versions">
          Site model {plan.modelVersion}, engine {plan.engineVersion}, times in {site.timezone}. Planned in{" "}
          {plan.computeMs} ms{plan.cache === "hit" ? " using saved shadows" : ""}.
        </p>
      </section>
    </>
  );
}
