import type { DiceConfig, DieValue } from "../diceConfig";
import Die from "./Die";
import type { StateSetter } from "../types/mainTypes";

type Props = {
  diceData: DiceConfig;
  setDiceData: StateSetter<DiceConfig>;
  setChosenValue: StateSetter<DieValue | 0>;
  chosenValue: DieValue | 0;
  setScore: StateSetter<number>;
};

export default function Dice(props: Props) {
  return (
    <div className="grid grid-cols-[repeat(5,auto)] justify-items-center gap-y-[20px] px-[20px]">
      {props.diceData.map((dieData) => (
        <Die
          key={dieData.id}
          id={dieData.id}
          value={dieData.value}
          status={dieData.status}
          diceData={props.diceData}
          setDiceData={props.setDiceData}
          chosenValue={props.chosenValue}
          setChosenValue={props.setChosenValue}
          setScore={props.setScore}
        />
      ))}
    </div>
  );
}
