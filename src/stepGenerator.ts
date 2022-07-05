import type { Challenge, Step } from "./types";

export type NarrationBlock = {
  index: number;
  step: Step;
  note: string;
};

export function narrateSteps(challenge: Challenge): NarrationBlock[] {
  return challenge.steps.map((step, idx) => ({
    index: idx + 1,
    step,
    note: summarizeStep(step)
  }));
}

function summarizeStep(step: Step): string {
  const dependencyList = step.derivedFrom.length ? step.derivedFrom.join(", ") : "premises";
  return `Step ${step.id} derives ${step.description} using ${step.rule}, guided by ${dependencyList}.`;
}

export function pickSummaryStep(challenge: Challenge): Step {
  return challenge.steps[challenge.steps.length - 1];
}

export function findStepById(challenge: Challenge, id: string): Step | null {
  return challenge.steps.find((step) => step.id === id) ?? null;
}
