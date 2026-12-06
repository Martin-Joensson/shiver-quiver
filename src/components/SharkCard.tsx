import React from "react";

export const SharkCard = () => {
  const sharkInfo = {
    name: "Shark Name",
    unitType: "Unit Type",
    scrap: 25,
    supply: 6,
    health: 16,
    actionPoints: 2,
    speed: 0,
    armor: 0,
    melee: 2,
    ranged: 3,
    fins: 2,
    hardpoints: 0,
  };

  return (
    <div className="flex flex-col m-10 min-h-20 w-9/10 min-w-20">
      <div className="relative flex flex-col px-8 text-left bg-amber-300 rounded-2xl ">
        <div className="absolute -top-4 -left-4 bg-blue-400 text-white font-bold font-bagel rounded-xl rotate-45 border-2 border-black h-10 aspect-square flex justify-center items-center">
          <p className="-rotate-45">25</p>
        </div>
        <div className="absolute -top-4 -right-4 bg-blue-400 text-white font-bold font-bagel rounded-xl rotate-45 border-2 border-black h-14 aspect-square flex justify-center items-center">
          <p className="-rotate-45">35</p>
        </div>
        <div className="w-9/10 mx-auto flex items-center justify-between">
          <p>{sharkInfo.name}</p>
          <p className="text-sm">Unit Type</p>
        </div>
        <p>Stat row</p>
        <p>Conditions Row</p>

        {/* <div>Weapons and Equipment drawer */}
      </div>
      <div className="bg-neutral-200 w-19/20 rounded-b-2xl min-h-20 m-auto">
        <div className="weapons">Weapons and Equipment</div>
      </div>
    </div>
  );
};
