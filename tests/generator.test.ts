import { sampleChallenges } from "../data/sampleChallenges";
import { narrateSteps, findStepById, pickSummaryStep } from "../src/stepGenerator";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

const testChallenge = sampleChallenges[0];
const narration = narrateSteps(testChallenge);

assert(
  narration.length === testChallenge.steps.length,
  "Narration should have one block per defined step"
);

const lastStep = pickSummaryStep(testChallenge);
assert(
  lastStep.id === testChallenge.steps[testChallenge.steps.length - 1].id,
  "Summary step should match the final step"
);

const knownStep = findStepById(testChallenge, "s2");
assert(knownStep !== null, "Step s2 should exist within the challenge"
);
