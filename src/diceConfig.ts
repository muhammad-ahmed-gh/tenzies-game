export type DieValue = 1 | 2 | 3 | 4 | 5 | 6;

export type DieStatus = "normal" | "clicked";

export type DiceConfig = {
  id: number;
  status: DieStatus;
  value: DieValue;
}[];

export const diceConfig: DiceConfig = [
  { id: 1, status: "normal", value: 1 },
  { id: 2, status: "normal", value: 1 },
  { id: 3, status: "normal", value: 1 },
  { id: 4, status: "normal", value: 1 },
  { id: 5, status: "normal", value: 1 },
  { id: 6, status: "normal", value: 1 },
  { id: 7, status: "normal", value: 1 },
  { id: 8, status: "normal", value: 1 },
  { id: 9, status: "normal", value: 1 },
  { id: 10, status: "normal", value: 1 },
];
