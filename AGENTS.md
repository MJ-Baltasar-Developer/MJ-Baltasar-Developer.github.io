# MJ Baltasar: Portfolio Site (GitHub Pages)

## What this is
A personal portfolio website for MJ Baltasar, hosted on GitHub Pages. It sits alongside the GitHub profile README (in ~/github-profile) and shares its look.

## Audience and goal
- The readers are hiring managers.
- It must not look vibecoded. Every claim must be something MJ can explain in an interview and that can be checked against MJ's public repos.
- Be honest about AI use. Don't hide it, and don't overclaim.

## Decisions already made (don't ask again)
- Name on the site: Manuel James Baltasar. Role: "Software developer" (changed 2026-12-27).
- Style (changed by MJ on 2026-12-27, replaces the TV "Broadcast" look on this site): professional but still creative. Projects come first. Keep MJ's two photos, an animated background per project, and the tech stack with real logos. The GitHub profile README still has the TV look. Original artwork only: no Marvel or other studio IP.
- Content: don't mention any payments, Bitcoin or Lightning work, and don't show a university email.
- Wording: from MJ's own answers, tightened only. Ask MJ for new copy; don't invent achievements.
- Motion: the site should feel alive. 3D is a bonus a visitor opens, never a gate before the work, and it loads only on click. Backgrounds are 2D canvas, run only while on screen, stop with the "Pause motion" button, and start still for visitors who prefer reduced motion.

## How we work
- The agent writes all the code. MJ wants to watch it being done first, so explain each step briefly as you go.
- Design before code: agree on the layout and the 3D ideas with MJ (show mockups), write a short spec and plan in docs/, then build task by task.
- After each task: run it, check it in a browser on desktop and phone widths, and show MJ a screenshot.
- Nothing goes public (repo creation, push, enabling Pages) without asking MJ first. Sync with the remote before every push.
- Keep docs/progress.md updated: what's done, what's next, and one dated log line per session, so work can move between tools.

## Workers
The main agent is the orchestrator. It plans, writes a brief for each job, hands the job to the right worker, and checks the result. It doesn't do bulk work itself when a worker can.

| Worker | Model (effort) | Job |
|---|---|---|
| builder | Hydrogen (Medium) | Plain-code tasks: scaffold, content pages, wiring, small exact changes |
| engineer | Hydrogen (High) | The hard and visual work: layout, the retro look, all the 3D animation |
| reviewer | Hydrogen (High), read-only | Reviews every task's diff against its brief before the next task starts. Never edits files. |
| beta-tester | Neon (Medium) | Eye-checks screenshots (desktop and phone) after each visual task. At the end, a final pass as a hiring manager. |
| scout | Hydrogen (Low) | Finds files and answers questions about the code. Read-only. |

- Brief format: `Goal:` one sentence. `Files to read:` paths. `Done when:` a command to run or something to see, and what it must show.
- Before accepting a worker's output, run its "Done when" check yourself. If it fails, send it back with the failure. If the builder fails the same check twice, give the job to the engineer.
- If a subagent can't be given its own model, tell MJ which model to switch to before that step. If it can't be made read-only, tell the worker in its brief not to edit files.

## Status
See docs/progress.md.
