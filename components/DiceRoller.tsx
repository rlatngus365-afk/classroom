
import React, { useState } from 'react';

interface DiceRollerProps {
  onHome: () => void;
}

const DiceRoller: React.FC<DiceRollerProps> = ({ onHome }) => {
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);

  const rollDice = () => {
    if (isRolling) return;
    setIsRolling(true);
    
    // Aesthetic animation duration
    setTimeout(() => {
      const newValue = Math.floor(Math.random() * 6) + 1;
      setDiceValue(newValue);
      setIsRolling(false);
    }, 800);
  };

  const getDiceFace = (val: number) => {
    switch (val) {
      case 1: return <i className="fa-solid fa-dice-one"></i>;
      case 2: return <i className="fa-solid fa-dice-two"></i>;
      case 3: return <i className="fa-solid fa-dice-three"></i>;
      case 4: return <i className="fa-solid fa-dice-four"></i>;
      case 5: return <i className="fa-solid fa-dice-five"></i>;
      case 6: return <i className="fa-solid fa-dice-six"></i>;
      default: return <i className="fa-solid fa-dice-one"></i>;
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 animate-fadeIn">
      <div className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center">
        <div className="w-full flex justify-between items-center mb-12">
          <h2 className="text-3xl font-extrabold text-rose-600">
            <i className="fa-solid fa-dice mr-2"></i> 주사위 뽑기
          </h2>
          <button onClick={onHome} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors font-semibold text-slate-600">
            <i className="fa-solid fa-house mr-2"></i>홈으로
          </button>
        </div>

        <div className="py-20 flex flex-col items-center">
          <div 
            onClick={rollDice}
            className={`
              text-[180px] cursor-pointer transition-all duration-500
              ${isRolling ? 'rotate-[360deg] scale-75 blur-[2px]' : 'hover:scale-110 active:scale-90'}
              ${diceValue === 1 ? 'text-rose-600' : 'text-slate-800'}
            `}
          >
            {getDiceFace(diceValue)}
          </div>

          <p className="mt-8 text-slate-400 font-bold tracking-widest uppercase">
            {isRolling ? 'Rolling...' : '주사위를 클릭하여 굴리세요'}
          </p>

          <button 
            onClick={rollDice}
            disabled={isRolling}
            className="mt-12 px-12 py-5 bg-rose-600 text-white rounded-3xl font-black text-2xl hover:bg-rose-700 disabled:bg-slate-300 transition-all shadow-xl hover:shadow-rose-200"
          >
            굴리기
          </button>
        </div>

        <div className="w-full mt-12 p-6 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-100 text-center">
          <p className="text-slate-500 text-sm">주사위 결과는 1부터 6까지 무작위로 생성됩니다.</p>
        </div>
      </div>
    </div>
  );
};

export default DiceRoller;
