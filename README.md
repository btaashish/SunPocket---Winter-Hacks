# ☀️ SunPocket

**Find the sun before it moves.**

An accessibility-aware winter sunlight and outdoor visit planner built for **WeMakeDevs Winter Hacks 2026**.

[![Live Demo](https://img.shields.io/badge/Live-Demo-success)](https://btaashish.github.io/SunPocket---Winter-Hacks/)
![Python](https://img.shields.io/badge/Python-3.14-blue)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-blue)
![AWS](https://img.shields.io/badge/AWS-Serverless-orange)
![License](https://img.shields.io/badge/License-MIT-green)

### [🚀 Live Demo](https://btaashish.github.io/SunPocket---Winter-Hacks/)

## About

SunPocket helps users find sunny outdoor seating during winter by combining solar geometry, building shadow analysis and accessibility-aware route optimization.

It recommends where to sit, when to leave and how to get there based on sunlight availability, walking time, visit duration and accessibility preferences.

## Features

- Minute-by-minute sunlight and shadow prediction
- Accessibility-aware route optimization
- Interactive 2D maps and 3D visualization
- Sunlight-based seating recommendations
- Dynamic replanning for blocked routes
- Building-height uncertainty analysis
- Deadline-aware visit scheduling
- Alternative recommendations and explanations
- Browser-based Python execution
- AWS-ready serverless infrastructure

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Python |
| Visualization | Three.js, React Three Fiber, SVG |
| Algorithms | Solar Geometry, Dijkstra's Algorithm |
| Browser Runtime | Pyodide, WebAssembly |
| Cloud | AWS Lambda, API Gateway, DynamoDB |
| Monitoring | CloudWatch, AWS Lambda Powertools |
| Infrastructure | AWS SAM, CloudFormation |
| Testing | pytest, Vitest, Ruff |
| Deployment | GitHub Actions, GitHub Pages |

## Architecture

```mermaid
flowchart TD
    A[User Input] --> B[Planning Engine]
    B --> C[Solar Position and Shadow Analysis]
    B --> D[Accessibility Route Optimization]
    C --> E[Recommendation Engine]
    D --> E
    E --> F[Visit Plan]
    F --> G[Interactive Map and 3D Visualization]
```

## AWS Integration

SunPocket includes a serverless infrastructure implementation with:

- AWS Lambda for planning engine execution
- Amazon API Gateway for HTTP endpoints
- Amazon DynamoDB for site data and caching
- Amazon CloudWatch for monitoring
- AWS Lambda Powertools for application metrics
- AWS SAM for infrastructure deployment

The AWS infrastructure has been validated and built locally.
Live AWS deployment is pending.

The current public demo runs directly in the browser using Pyodide.

## Getting Started

### Prerequisites

- Python 3.13+
- Node.js 22+
- Git

### Installation

```bash
git clone https://github.com/btaashish/SunPocket---Winter-Hacks.git
cd SunPocket---Winter-Hacks
```

### Start Backend

```bash
python -m pip install -r requirements-dev.txt
python backend/local_server.py
```

### Start Frontend

Open another terminal:

```bash
cd frontend
npm ci
npm run dev
```

Visit http://localhost:5173.

## Testing

```bash
python -m pytest
```

```bash
cd frontend
npm test
npm run build
```

### Documented Validation Results

| Test | Result |
|---|---|
| Backend Tests | 110 Passed |
| Frontend Tests | 10 Passed |
| Production Build | Passed |
| AWS SAM Validation | Passed |
| Lambda Package Build | Passed |
| Solar Reference Comparison | 240 Sample Positions |

## Project Structure

```text
SunPocket/
├── backend/
├── frontend/
├── data/
├── infra/
├── scripts/
├── docs/
├── .github/
├── START_HERE.md
└── README.md
```

## Deployment

The browser-based application is hosted on GitHub Pages
with automated deployment through GitHub Actions.

**Live URL:** https://btaashish.github.io/SunPocket---Winter-Hacks/

## Documentation

- [Getting Started](START_HERE.md)
- [Architecture](docs/architecture.md)
- [Validation](docs/validation.md)
- [AWS Deployment](infra/deployment.md)
- [Project Scope](docs/claims.md)

## Limitations

The demonstration uses a simulated courtyard.
Predictions represent geometric sunlight visibility,
not weather conditions or thermal comfort.
Accessibility information requires real-world verification.
The visit deadline excludes the return journey.

## Team

- **B. Thambi Aashish** — Team Lead
- **Sesank Reddy Yennam** — Team Member

Built for **WeMakeDevs Winter Hacks 2026**.

## License & Credits

Licensed under the MIT License.

Development acknowledgements and third-party credits
are available in the [contribution log](docs/contribution-log.md).

---

**SunPocket — Find the sun before it moves.**
