# SunPocket • Draft submission

On a cold winter morning, the nearest bench may spend the whole visit in shade. SunPocket chooses a bench, departure time and route for a requested stretch of sun. In our simulated Delhi courtyard, a one-minute walk gives zero clear minutes on arrival. A two-minute walk to Neem bench gives thirty.

We compute the position of the sun minute by minute, test building shadows at both ends of each height range, and exclude uncertain minutes. Dijkstra's algorithm finds the shortest allowed walk. With Avoid steps selected, routes with stairs or unverified access are excluded. Closing Neem bench path changes the recommendation to Library at 09:08. Blocking the entrance leaves no valid plan.

The interface uses React, TypeScript, SVG and three.js. AWS SAM built the Python Lambda package. AWS Lambda Powertools emits request metrics from our local run. GitHub Pages runs a separate Pyodide build in the browser. We have not deployed the AWS infrastructure. The courtyard is simulated, and weather and real-world accessibility have not been verified.

ChatGPT supported ideation and review. Claude Code generated the initial implementation, infrastructure, tests and documentation. ChatGPT with Codex implemented the later fixes, local demo packaging, testing and captioned walkthrough. The planner itself uses geometry and graph search. See the [contribution log](contribution-log.md) for credits.

## Before submitting

- Check the [event page](https://www.wemakedevs.org/aws/winter) and [rules](https://www.wemakedevs.org/aws/winter/rules). Each participant should confirm registration, check-in, student verification, team membership and all eligibility conditions.
- Confirm each person's actual contribution, include it in the writeup and credit all tools and libraries. Add any tools the team used outside this review.
- Verify the final [public repository](https://github.com/sesank09/sunpocket) and [guest demo](https://sesank09.github.io/sunpocket/) match the version shown, or clearly distinguish the local build. These links were not updated by this repair.
- Upload a reviewed demo under three minutes to YouTube as public or unlisted. Add the final video link, test links signed out and have the team lead submit once.
