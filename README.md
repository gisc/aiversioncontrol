# The GitHub treasure hunt

A beginner field guide based on a workflow from the linked source video: search for useful repositories, run a read-only radar, test on small documents, turn proven work into a skill, and save and share it with Git and GitHub. All simulations are invented. No sign-in, tool installation, AI service or live GitHub access is needed to run the exercises. Progress is stored in the learner’s browser.

The guide includes real repository links, a one-page workshop test PDF, a use-your-own-document workflow, private document and skills repository layouts, a sample radar brief and a draft `SKILL.md`. Choose Codex, Claude, Gemini or no AI. Any real search, test, installation or scheduled run happens separately and is controlled by the learner.

## Routes, branches and checkpoints

- **Three routes** through the seven stops: Full trail, Tool tester and Git keeper. Every stop stays open whichever route is chosen.
- **A checkpoint at each stop.** Two questions with feedback on every answer. A miss opens a detour with a second explanation and a new question. Learners who know a stop can test out.
- **A Git-style log.** Finished exercises count as uncommitted work. Passing a checkpoint commits them. Learners can branch from any checkpoint, switch branches and copy their log.
- **Three side branches:** resolve a merge conflict in a practice terminal, respond to a leaked token, and review a downloaded skill.
- **A final hunt:** a branching story with three endings.

Questions, routes and the story are in `src/checkpoints.ts`. The log model is in `src/journey.ts`, the original exercises in `src/labs.tsx` and the side branches in `src/quests.tsx`.

## Run or edit

Open `index.html` in a browser, or serve the repository root with `python3 -m http.server`. To rebuild the checked-in `app.js` and `app.css`, run `npm ci` and `npm run build`. GitHub Pages can deploy `main` from the repository root without a separate build. The guide uses no API keys or account connections.
