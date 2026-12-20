# Validation

## December 20, 2026 • Fixed local build

The source is based on 538346e plus the included changes. The test host was Linux. Windows batch launch and cloud deployment were not tested.

| Check | Result |
| --- | --- |
| Python 3.13, pytest, Ruff | 110 tests passed. Lint and formatting passed. |
| Node 24, Vitest, TypeScript, Vite | 10 tests passed. The API and Pyodide builds compiled. |
| AWS SAM CLI 1.175.0 | Template validation with lint passed. The Python 3.14 Lambda package built. |
| Python launcher | The package ran on local Python 3.12 and 3.14. Seven fixture scenarios, three read endpoints and two error cases passed. |
| Headless Chromium | Verified close and reopen, alternative selection, jump to arrival, blocked gate, undo, deadline boundary, reset, WebGL and the fallback with WebGL disabled. |
| Responsive layout | No page overflow at 320, 375, 768, 1024 or 1400 CSS pixels. At 375 the visit editor opened and closed after submission. |

[Build and smoke results](evidence/local-build.txt) · [Local Powertools event](evidence/local-powertools.json)

The local HTTP adapter calls the packaged handler directly. Docker, SAM local emulation, live AWS resources and the published site were outside this run. Local logs do not establish CloudWatch ingestion. No field observation or independent usability session was conducted.

## Earlier evidence from the original build

Recorded on December 19, 2026, engine 1.0.0, Python 3.14.2 on Windows 11, before the first commit.

### Results

| Check | Command | Result |
| --- | --- | --- |
| Backend tests | `python -m pytest` | 108 passed |
| Frontend tests | `npm test` | 7 passed |
| Type check and build | `npm run build` | Passed |
| Python lint | `ruff check backend scripts` | Passed |
| AWS template | `cfn-lint infra/template.yaml`, `sam validate --lint` | Passed |
| Lambda package | `sam build --template infra/template.yaml` | Built; the built code returned the expected plan |
| API scenarios | `python scripts/smoke.py <api>` | All passed, against the local server |

### Sun position

Compared with the NREL Solar Position Algorithm in pvlib 0.16.1, which shares no code with ours. The
set has 240 positions: five cities, four dates, every two hours. The sun was up in 120 of them.

| Measure | Largest difference |
| --- | --- |
| Elevation | 0.0074° |
| Azimuth | 0.0154° |

Reproduce it with `python scripts/solar_error.py`. This checks one algorithm against another. It is not
a comparison with a measured sun.

### Blueprint test cases

| Case | Where it is tested |
| --- | --- |
| Reference sun positions | `test_matches_independent_reference_positions` |
| 10 m building, 30° sun, 17.32 m shadow | `test_ten_metre_wall_casts_the_analytic_shadow`, and again in the frontend |
| Uncertain heights | `test_uncertainty_envelope`, `test_uncertain_only_seat_is_never_recommended` |
| Stairs lose to a longer step-free route; unknown and closed paths are rejected | First tests in `test_planning.py`; routes also match a brute-force search on 60 random graphs |
| Stay fits the window and the deadline | `test_stay_must_fit_before_the_window_and_the_deadline` |
| Date and timezone | `test_day_is_local_not_utc`, `test_clock_change_days_are_refused` |
| Replanning leaves the shared site unchanged | `test_saved_scenarios` |
| Same-input baseline | `test_baseline_uses_the_same_inputs` |
| Bad input gets a 400 | `test_bad_inputs_get_a_clear_400` and the tests after it |
| Drawn shadows match the planner | `sun.test.ts`: every seat, every daylight minute of the demo day |

### Latency

200 requests each, one at a time, from the same computer to the **local development server**. This is
not AWS latency. Raw data: [evidence/local-api.json](evidence/local-api.json).

| | p50 | p95 |
| --- | --- | --- |
| New geometry, shadows computed | 90.0 ms | 113.3 ms |
| Saved shadows | 23.5 ms | 32.4 ms |

### Live site

https://sesank09.github.io/sunpocket/, checked on December 19, 2026. The planner runs in the browser, so this is not AWS evidence.

- All seven saved scenarios gave the expected status, seat, arrival and route.
- Closing the ramp, reset, the 3D view, and a 375 px wide screen worked. There were no console errors.
- It loads nothing from other hosts.

Planner time inside the browser, 40 requests each, same build served from the same computer:
new geometry p50 108 ms, p95 204 ms; saved shadows p50 4 ms, p95 6.5 ms.

### Checked by hand in a browser

Chromium-based browser, development and production builds, 1360 px and 375 px wide:

- The default plan, the time slider, choosing another seat, the 3D view, and reset.
- Closing the ramp, then both step-free routes, then the gate: new route, new seat, then no plan.
- Changing a building height, allowing steps, and an invalid time range.
- API switched off: a message and "Try again", with the last plan kept; it recovered when the API
  came back.

The 3D view logs one deprecation warning, `THREE.Clock`, from inside React Three Fiber. It has no effect.

### Not done

- Nothing has been deployed to AWS, so there is no AWS latency, CloudWatch or CORS evidence.
- No real courtyard has been measured or compared with photos.
- Nobody has tried it in a usability session.
- It has not been tested with a screen reader, or in Firefox or Safari.
