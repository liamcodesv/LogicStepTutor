import { sampleChallenges } from "../data/sampleChallenges";
import type { Challenge } from "./types";

const challengeIndex: Record<string, Challenge> = {};

for (const challenge of sampleChallenges) {
  challengeIndex[challenge.id] = challenge;
}

export function listChallenges(): Challenge[] {
  return sampleChallenges.slice();
}

export function getChallengeById(id: string): Challenge | null {
  return challengeIndex[id] ?? null;
}
