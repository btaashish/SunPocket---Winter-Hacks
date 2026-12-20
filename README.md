# ☀️ SunPocket

**Find the sun before it moves.**  
[Try the live demo](https://btaashish.github.io/SunPocket---Winter-Hacks/) · [Architecture](docs/architecture.md) · [Test results](docs/validation.md) · [AWS build log](docs/evidence/local-build.txt)

[![CI](https://github.com/btaashish/SunPocket---Winter-Hacks/actions/workflows/ci.yml/badge.svg)](https://github.com/btaashish/SunPocket---Winter-Hacks/actions/workflows/ci.yml)
[![GitHub Pages](https://github.com/btaashish/SunPocket---Winter-Hacks/actions/workflows/pages.yml/badge.svg)](https://github.com/btaashish/SunPocket---Winter-Hacks/actions/workflows/pages.yml)

**One extra minute of walking buys half an hour of winter sun** in our simulated New Delhi courtyard.

Imagine you have a 30-minute break and need a route without stairs. A bench in sunlight now might be in shadow by the time you sit down. SunPocket checks the entire visit and tells you **where to sit, when to leave and which path to take**.

| Default visit | Walk from the gate | Time at the bench | Modelled direct sun |
|---|---:|---|---:|
| Nearest seat · Gate | 1 min | 09:01–09:31 | 0 min |
| **SunPocket pick · Neem** | **2 min** | **09:02–09:32** | **30 min** |

Both rows use the same starting point, departure time and step-free preference. [Inspect the sample plan](data/sample-plan-response.json).

![Default step-free route to Neem bench, 09:02–09:32](docs/images/plan.jpg)

## Try it in 30 seconds

1. [Open SunPocket](https://btaashish.github.io/SunPocket---Winter-Hacks/) and select **Reset demo**. Compare Neem with the nearest seat.
2. Switch to **3D** and move the time slider to see shadows cross the courtyard.
3. Select **Close Neem bench path**. The planner changes the destination to **Library**, with a new visit from **09:08 to 09:38**.
4. Under **Change the courtyard**, close **Gate walk**. No route remains, so the planner explains why no seat fits. Reset to start again.

| Building shadows in 3D | Rerouting to Library |
|---|---|
| ![3D view of the buildings and their shadows](docs/images/courtyard.jpg) | ![Library bench selected after closing the Neem path](docs/images/reroute.jpg) |

## How the planner decides

```mermaid
flowchart TD
    A[Date and courtyard geometry] --> B[Solar position and shadow tests]
    B --> C[Clear intervals for each seat]
    D[Start and path restrictions] --> E[Shortest permitted walks]
    C --> F[Check arrival, stay and deadline]
    E --> F
    F --> G[Rank plans or explain exclusions]
```

**Sunlight.** The [solar engine](backend/planner/solar.py) uses NOAA equations to calculate the sun’s direction once per minute. The [geometry engine](backend/planner/geometry.py) casts a ray from each seat toward the sun and checks it against building boxes. If a taller estimate of a building could block the ray, that minute cannot count toward the requested stay.

**Walking.** The [route planner](backend/planner/route.py) removes closed paths. With **Avoid steps** enabled, it also removes stairs and paths with unknown access. Dijkstra’s algorithm then finds the fastest remaining walk to each seat. Walking times round up to whole minutes.

**Scheduling.** A visit must fit entirely inside a clear interval and finish by the user’s deadline. The deadline excludes the return walk. The [ranking logic](backend/planner/rank.py) prioritizes the earliest feasible arrival, then the shorter walk, then the longer clear interval. Changing a route can reuse the day’s shadow calculations.

## Where AWS fits

We used **AWS SAM CLI** to validate the [serverless template](infra/template.yaml) and build the Python 3.14 Lambda package. We ran the packaged handler locally. **AWS Lambda Powertools for Python** recorded request duration, error counts, plan outcomes and cache hits.

[View the SAM build and API checks](docs/evidence/local-build.txt) · [Inspect a Powertools event](docs/evidence/local-powertools.json) · [Read the API handler](backend/handler.py)

| Environment | Execution |
|---|---|
| **Public demo** | GitHub Actions publishes the React and TypeScript app to GitHub Pages. A web worker runs the Python planner through Pyodide and WebAssembly. SVG and Three.js render the courtyard. |
| **Local API** | The frontend sends requests to a Python server that calls the same handler. This mode supports request metrics. |
| **AWS deployment design** | The SAM template defines an API Gateway HTTP API, Lambda, DynamoDB caching and CloudWatch logs and alarms. The [deployment script](scripts/deploy.py) supports Amplify hosting. Live AWS resources have not been deployed. |

## Validation

The [local validation report](docs/validation.md) records **110 backend tests and 10 frontend tests** passing. The [API checks](scripts/smoke.py) cover three read endpoints, seven planning scenarios and two error cases.

Across a 240-position reference dataset, the largest reported differences against pvlib’s implementation of the NREL Solar Position Algorithm were **0.0074° in elevation** and **0.0154° in azimuth**. This comparison checks the solar calculation. It does not establish the accuracy of a real courtyard model.

## Run locally

Use Python 3.13 or 3.14, Node.js 24 and Git. No AWS account is needed for development.

**Terminal 1** — clone the repository and start the API.

```bash
git clone https://github.com/btaashish/SunPocket---Winter-Hacks.git
cd SunPocket---Winter-Hacks
python -m pip install -r requirements-dev.txt
python backend/local_server.py
```

**Terminal 2** — start from the repository root and launch the frontend.

```bash
cd frontend
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). The local API listens on port 8787.

### Reproduce the checks

From the repository root, after installing both sets of dependencies and with the local API running:

```bash
python -m pytest
python scripts/smoke.py http://127.0.0.1:8787
npm --prefix frontend test
npm --prefix frontend run build
```

To reproduce the Lambda build, use Python 3.14 and the AWS SAM CLI.

```bash
sam validate --lint --template-file infra/template.yaml
sam build --template-file infra/template.yaml
```

## Model limits

The [sample courtyard](data/demo-courtyard.json) is simulated. Buildings are simplified boxes. The model accounts for height uncertainty but omits clouds, trees, terrain and moving obstacles. One-minute samples make sunlight windows approximate. Actual path conditions need on-site verification. The planner does not estimate warmth or support dates with clock changes.

## Team and credits

**B. Thambi Aashish** · Team Lead  
**Sesank Reddy Yennam** · Team Member  
WeMakeDevs Winter Hacks 2026

We used ChatGPT, Claude Code and Codex for design, implementation, debugging, testing and documentation.

[MIT License](LICENSE) · [Third-party notices](THIRD-PARTY-NOTICES.txt) · [Original team repository](https://github.com/sesank09/sunpocket)
