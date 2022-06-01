# Logic Step Tutor

Logic Step Tutor is a solo tooling project that walks through formal reasoning puzzles by revealing and checking each step.

It is primarily a TypeScript CLI that stays lightweight but could be extended with a GUI or hosted service later.

## Motivation
I want something that models how I debug complicated logic problems: break them down into manageable steps, see the intermediate conclusions, and flag contradictions early.

## Goals
- Offer a CLI to request a reasoning challenge and receive step-by-step guidance.
- Allow custom challenge definitions that can include premises, inference rules, and desired conclusions.
- Keep narrative notes per challenge so I can rehearse explanations for proofs or debugging sessions.
- Eventually chain this into daily practice without needing a heavy web stack yet.

## Structure
- `src/` will house the TypeScript logic (challenge loader, step generator, validation pipeline).
- `data/` will store challenge samples and inference patterns.
- `docs/` will collect usage notes and brain-dump ideas as the project evolves.

## Next Steps
1. Create a CLI scaffold.
2. Define data models for challenges and steps.
3. Build a generator that picks a target and walks the reasoning chain.
