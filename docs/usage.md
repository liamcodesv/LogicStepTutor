# Usage Notes

Logic Step Tutor stays focused on local reasoning practice. Treat this as a sketch for a future service that might stream hints internally.

## Day One Routine
1. `npm install` to pull the runtime and tooling dependencies.
2. Run `npm start` to pick a challenge interactively and read each narrated step.
3. If there is a contradiction, copy the relevant `step` and edit it with your own note in `data/sampleChallenges.ts`.

## Extending the challenge base
- Add new `Challenge` objects to `data/sampleChallenges.ts` using the defined structure in `src/types.ts`.
- Ensure every step lists its parent dependencies so the narration highlights what it builds on.
- Document inference rules in the `inferenceRules` array so future helpers can point to them.

## Next ideas
- Add a `--export-summary` flag that turns the narration into a Markdown proof written to disk.
- Build a simple React view that follows the CLI flow but uses inline checkboxes.
- Track practice streaks by logging completed challenges into `logs/` (ignored by Git) and summarizing later.
