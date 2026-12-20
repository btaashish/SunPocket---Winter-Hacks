# SunPocket recording guide

Use the Python launcher for this sequence. The terminal should show the SAM package and AWS Lambda Powertools version. Leave the terminal visible for the last part. On a small screen, open Edit visit to see the inputs.

| Time | Show | Suggested narration |
| --- | --- | --- |
| 0–12 s | Reset demo, then the comparison | On a winter morning, the nearest bench gets zero minutes of sun during our visit. What if one more minute of walking could give us half an hour? |
| 12–25 s | Form, answer, pink route | This is a simulated Delhi courtyard. We can leave at nine and need to finish sitting by eleven. The return walk is separate. The recorded step-free route gets us to Neem at 09:02, with sun until 09:32. |
| 25–40 s | Turn on 3D, return to Plan, move the time slider | Building heights are estimates. We test both ends of each range every minute. We exclude minutes when a building might block the sun. |
| 40–55 s | Jump to arrival and close Neem bench path | The route is blocked. Now we leave at 09:06 for Library. The route and map clock both update to the new arrival at 09:08. |
| 55–70 s | Close Gate walk, then Reset demo | If we cannot get through the gate, the route disappears. Reset returns us to the original plan. |
| 70–90 s | Show the terminal and docs/evidence/local-build.txt | AWS SAM built this Lambda package. We run the handler locally. AWS Lambda Powertools records the plan result, processing time and cache hits. We have not deployed to AWS. |
| 90–100 s | Show the final build and repository | SunPocket estimates building shadows. Weather and actual path conditions can change. Find the sun before it moves. |

When recording browser-only mode, say that Pyodide runs the planner in the browser. Use actual local logs or build evidence for the AWS segment. The included silent walkthrough uses captions and local log excerpts. Review the final links while signed out.
