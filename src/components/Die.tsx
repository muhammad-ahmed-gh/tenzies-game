import clsx from "clsx";
import type { StateSetter } from "../types/mainTypes";
import type { DiceConfig, DieStatus, DieValue } from "../diceConfig";

type Props = {
  id: number;
  value: DieValue;
  status: DieStatus;
  diceData: DiceConfig;
  setDiceData: StateSetter<DiceConfig>;
  chosenValue: DieValue | 0;
  setChosenValue: StateSetter<DieValue | 0>;
  setScore: StateSetter<number>;
};

export default function Die(props: Props) {
  const handleClick = function () {
    if (props.chosenValue === 0) {
      props.setChosenValue(props.value);
    }

    const isClickable =
      props.chosenValue === 0 ||
      (props.value === props.chosenValue && props.status !== "clicked");

    if (isClickable) {
      props.setScore((prevScore) => prevScore + 1);

      props.setDiceData((prevDiceData) => {
        return prevDiceData.map((prevDieData) => {
          if (prevDieData.id === props.id)
            return { ...prevDieData, status: "clicked" };
          return { ...prevDieData };
        });
      });
    }
  };

  return (
    <div
      className={clsx(
        "w-[50px] h-[50px] rounded-[10px] flex justify-center items-center cursor-pointer font-bold text-[25px] shadow-[1px_3px_3px_#0000003b] transition-colors duration-300 ",
        props.status === "normal"
          ? "bg-white hover:bg-[#f5f5f5]"
          : "bg-[#57db8c] hover:bg-[#42b771]",
      )}
      onClick={handleClick}
    >
      {props.value}
    </div>
  );
}
