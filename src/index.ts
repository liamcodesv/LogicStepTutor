import inquirer from "inquirer";
import chalk from "chalk";

import { listChallenges, getChallengeById } from "./challengeRepository";
import { narrateSteps } from "./stepGenerator";

async function askForChallenge() {
  const challenges = listChallenges();
  if (!challenges.length) {
    console.log(chalk.red("No challenges loaded."));
    return null;
  }

  const { selectedId } = await inquirer.prompt({
    type: "list",
    name: "selectedId",
    message: "Select a reasoning challenge",
    choices: challenges.map((challenge) => ({
      name: `${challenge.title} [${challenge.difficulty}]`,
      value: challenge.id
    }))
  });

  return getChallengeById(selectedId);
}

async function main() {
  console.log(chalk.cyan.bold("Logic Step Tutor"));
  console.log("Load a challenge below and walk through each deduction.");

  const challenge = await askForChallenge();
  if (!challenge) {
    return;
  }

  const narration = narrateSteps(challenge);
  narration.forEach((frame) => {
    console.log(chalk.yellow(`\nStep ${frame.index}: ${frame.step.description}`));
    console.log(chalk.gray(frame.note));
  });

  console.log(chalk.green(`\nConclusion: ${challenge.conclusion}`));
}

main().catch((error) => {
  console.error(chalk.red("Failed to run tutor:"), error);
});
