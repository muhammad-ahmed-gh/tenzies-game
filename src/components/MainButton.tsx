import type { DiceConfig } from "../diceConfig";
import type { StateSetter } from "../types/mainTypes";
import { getRandomDieValue } from "../utils";

type Props = {
  setDiceData: StateSetter<DiceConfig>;
  setNumMoves: StateSetter<number>
  winning: boolean;
  initGame: () => void;
};

export default function MainButton(props: Props) {
  const handleClick = function () {

    if(props.winning) {
      props.initGame();
    } else {
      props.setNumMoves(prev => prev + 1);

      props.setDiceData((prevDiceData) =>
        prevDiceData.map((prevDieData) => ({
          ...prevDieData,
          value:
            prevDieData.status === "clicked"
              ? prevDieData.value
              : getRandomDieValue(),
        })),
      );
    }

  };

  return (
    <button
      type="button"
      className="bg-[#4028fd] text-white border-none p-[7px_25px] rounded-[5px] mt-[40px] cursor-pointer shadow-[2px_3px_5px_#0000004b] transition-[background-color_transform] duration-100 hover:bg-[#3620e1] active:transform-[scale(0.95)] active:bg-[#2c1ab9] select-none "
      onClick={handleClick}
    >
      {props.winning ? "New Game" : "Roll"}
    </button>
  );
}
