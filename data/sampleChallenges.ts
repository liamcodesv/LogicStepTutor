import type { Challenge } from "../src/types";

export const sampleChallenges: Challenge[] = [
  {
    id: "set-logic-1",
    title: "Set Intersection Deduction",
    difficulty: "easy",
    premises: [
      { label: "P1", text: "Every tree in plot Alpha is either oak or birch." },
      { label: "P2", text: "No birch is taller than 30 feet." },
      { label: "P3", text: "Plot Alpha has a tree taller than 30 feet." }
    ],
    conclusion: "There must be an oak taller than 30 feet in plot Alpha.",
    inferenceRules: [
      {
        name: "Set Exclusion",
        description: "If all items belong to either A or B and none of B satisfy X, then any X item must be from A."
      },
      {
        name: "Direct Contradiction",
        description: "When a premise contradicts a target, rely on excluded categories."
      }
    ],
    steps: [
      {
        id: "s1",
        description: "From P1 we know tall trees live in {oak, birch}.",
        derivedFrom: ["P1"],
        rule: "Set Exclusion"
      },
      {
        id: "s2",
        description: "P2 removes birch taller than 30 ft, so tall trees must be oak.",
        derivedFrom: ["P2", "s1"],
        rule: "Set Exclusion"
      },
      {
        id: "s3",
        description: "P3 confirms a tree exceeds 30 ft, hence that tree must be oak to avoid contradiction.",
        derivedFrom: ["P3", "s2"],
        rule: "Direct Contradiction"
      }
    ]
  },
  {
    id: "reasoning-101",
    title: "Intent Matching",
    difficulty: "medium",
    premises: [
      { label: "P1", text: "Every message flagged as urgent is tagged red." },
      { label: "P2", text: "Messages tagged red always come with a deadline." },
      { label: "P3", text: "Message X has no deadline attached." }
    ],
    conclusion: "Message X is not flagged as urgent.",
    inferenceRules: [
      {
        name: "Modus Tollens",
        description: "If A implies B, then not B implies not A."
      }
    ],
    steps: [
      {
        id: "s1",
        description: "Parse premise: urgent -> red and red -> deadline, so urgent -> deadline.",
        derivedFrom: ["P1", "P2"],
        rule: "Modus Tollens"
      },
      {
        id: "s2",
        description: "P3 says message X lacks a deadline, therefore it cannot be urgent.",
        derivedFrom: ["P3", "s1"],
        rule: "Modus Tollens"
      }
    ]
  }
];
