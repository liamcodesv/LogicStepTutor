export type Premise = {
  label: string;
  text: string;
};

export type InferenceRule = {
  name: string;
  description: string;
};

export type Step = {
  id: string;
  description: string;
  derivedFrom: string[];
  rule: string;
};

export type Challenge = {
  id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  premises: Premise[];
  conclusion: string;
  inferenceRules: InferenceRule[];
  steps: Step[];
};
