import { useState } from "react";
import MainButton from "./components/MainButton";
import Dice from "./components/Dice";
import { diceConfig, type DieValue } from "./diceConfig";
import { getRandomDieValue } from "./utils";
import WinPopup from "./components/WinPopup";

function App() {
  const [diceData, setDiceData] = useState(
    diceConfig.map((dieData) => ({
      ...dieData,
      value: getRandomDieValue(),
    })),
  );
  const [chosenValue, setChosenValue] = useState<DieValue | 0>(0);
  const [score, setScore] = useState(0);
  const [numMoves, setNumMoves] = useState(1);
  const winning = score === 10;

  const initGame = function () {
    setDiceData(
      diceConfig.map((dieData) => ({
        ...dieData,
        value: getRandomDieValue(),
      })),
    );
    setNumMoves(1);
    setScore(0);
    setChosenValue(0);
  };

  return (
    <>
      <main className="bg-[#f3f0f3] w-[max(360px,70%)] p-[30px] mx-auto text-center rounded-[5px]">
        <h1 className="font-bold text-[30px] mb-[15px] text-[#222] ">
          Tenzies
        </h1>
        <p className="mb-[15px] text-[15px] text-[#555] ">
          Roll until all dice are the same. Click each die to freeze it and its
          current value between rolls.
        </p>

        <Dice
          diceData={diceData}
          setDiceData={setDiceData}
          setChosenValue={setChosenValue}
          chosenValue={chosenValue}
          setScore={setScore}
        />

        <MainButton
          setDiceData={setDiceData}
          winning={winning}
          setNumMoves={setNumMoves}
          initGame={initGame}
        />
        {winning && <WinPopup numMoves={numMoves} />}
      </main>
    </>
  );
}

export default App;
