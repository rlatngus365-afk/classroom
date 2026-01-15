
import React, { useState } from 'react';

interface RandomPickerProps {
  onHome: () => void;
}

const RandomPicker: React.FC<RandomPickerProps> = ({ onHome }) => {
  const [inputText, setInputText] = useState('');
  const [items, setItems] = useState<string[]>([]);
  const [remaining, setRemaining] = useState<string[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [currentPick, setCurrentPick] = useState<string | null>(null);
  const [isPicking, setIsPicking] = useState(false);

  const handleStart = () => {
    const list = inputText.split(/\r?\n/).map(s => s.trim()).filter(s => s !== '');
    if (list.length === 0) return;
    setItems(list);
    setRemaining(list);
    setPicked([]);
    setCurrentPick(null);
  };

  const handlePick = () => {
    if (remaining.length === 0) {
      alert("모두 뽑았습니다! 명단을 초기화하거나 다시 시작하세요.");
      return;
    }

    setIsPicking(true);
    let counter = 0;
    const interval = setInterval(() => {
      const tempIndex = Math.floor(Math.random() * remaining.length);
      setCurrentPick(remaining[tempIndex]);
      counter++;
      if (counter > 20) {
        clearInterval(interval);
        const finalIndex = Math.floor(Math.random() * remaining.length);
        const selected = remaining[finalIndex];
        setCurrentPick(selected);
        setPicked([selected, ...picked]);
        setRemaining(remaining.filter((_, i) => i !== finalIndex));
        setIsPicking(false);
      }
    }, 50);
  };

  const handleReset = () => {
    setRemaining(items);
    setPicked([]);
    setCurrentPick(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 animate-fadeIn">
      <div className="bg-white p-8 rounded-3xl shadow-2xl mb-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-extrabold text-emerald-600">
            <i className="fa-solid fa-users-viewfinder mr-2"></i> 랜덤 뽑기
          </h2>
          <button onClick={onHome} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors font-semibold text-slate-600">
            <i className="fa-solid fa-house mr-2"></i>홈으로
          </button>
        </div>

        {items.length === 0 ? (
          <div className="space-y-4">
            <p className="text-slate-500 font-medium">엑셀 명단을 복사해서 아래에 붙여넣으세요 (한 줄에 한 명)</p>
            <textarea 
              className="w-full h-64 p-6 bg-slate-50 border-2 border-slate-100 rounded-3xl focus:border-emerald-500 focus:outline-none transition-all text-lg leading-relaxed"
              placeholder="예시:&#10;홍길동&#10;김철수&#10;이영희"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button 
              onClick={handleStart}
              className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold text-xl hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200"
            >
              시작하기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="p-8 bg-slate-50 rounded-3xl flex flex-col items-center justify-center min-h-[300px] border-2 border-emerald-100 relative overflow-hidden">
                <div className="absolute top-4 left-4 text-xs font-bold text-emerald-300 uppercase tracking-widest">Selected</div>
                {currentPick ? (
                  <div className={`text-6xl font-black text-emerald-600 ${isPicking ? 'animate-pulse' : 'animate-bounce'}`}>
                    {currentPick}
                  </div>
                ) : (
                  <div className="text-slate-300 text-lg italic">버튼을 눌러 뽑아주세요</div>
                )}
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={handlePick}
                  disabled={isPicking || remaining.length === 0}
                  className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-bold text-xl hover:bg-emerald-700 disabled:bg-slate-300 transition-all shadow-lg"
                >
                  <i className="fa-solid fa-hand-pointer mr-2"></i> 뽑기!
                </button>
                <button 
                  onClick={handleReset}
                  className="px-6 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                >
                  초기화
                </button>
              </div>
              
              <div className="text-center font-bold text-slate-400">
                남은 인원: <span className="text-emerald-500">{remaining.length}</span> / 전체: {items.length}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-slate-700">방금 뽑힌 명단</h3>
                <button onClick={() => setItems([])} className="text-xs text-rose-500 font-bold hover:underline">명단 수정하기</button>
              </div>
              <div className="h-80 overflow-y-auto bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                {picked.map((name, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border border-emerald-50 flex justify-between items-center animate-slideIn">
                    <span className="font-bold text-slate-700">{name}</span>
                    <span className="text-xs text-slate-400 font-mono">#{picked.length - idx}</span>
                  </div>
                ))}
                {picked.length === 0 && <p className="text-slate-300 text-center py-20 italic">아직 뽑힌 명단이 없습니다</p>}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RandomPicker;
