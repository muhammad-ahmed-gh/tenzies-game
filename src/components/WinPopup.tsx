import { useState } from "react";

type Props = {
  numMoves: number;
};

export default function WinPopup(props: Props) {
  const [shown, setShown] = useState(true);

  return shown ? (
    <div className="fixed top-0 bottom-0 right-0 left-0 bg-[#0000002b] flex justify-center items-center">
      <div className="bg-white w-[min(400px,90%)] min-h-[200px] rounded-[10px] flex flex-col justify-between items-center p-[30px] animate-popup ">
        <h2 className="text-[29px] font-bold text-[#222] ">Winner</h2>
        <p className="text-[#555] ">You needed {props.numMoves} moves!</p>
        <button
          className="bg-[#4028fd] text-white border-none p-[7px_25px] rounded-[5px] cursor-pointer shadow-[2px_3px_5px_#0000004b] transition-[background-color_transform] duration-100 hover:bg-[#3620e1] active:transform-[scale(0.95)] active:bg-[#2c1ab9] select-none "
          onClick={() => setShown(false)}
        >
          OK
        </button>
      </div>
    </div>
  ) : null;
}
