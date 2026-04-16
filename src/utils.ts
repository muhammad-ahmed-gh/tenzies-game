import type { DieValue } from "./diceConfig";

export function getRandomDieValue(): DieValue {
  return (Math.floor(Math.random() * 6) + 1) as DieValue;
}