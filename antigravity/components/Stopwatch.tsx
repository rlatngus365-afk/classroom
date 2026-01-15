
import React, { useState, useEffect, useRef } from 'react';

interface StopwatchProps {
  onHome: () => void;
}

const Stopwatch: React.FC<StopwatchProps> = ({ onHome }) => {
  const [minutes, setMinutes] = useState(1);
  const [timeLeft, setTimeLeft] = useState(60); // in seconds
  const [isActive, setIsActive] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      playAlarm();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const playAlarm = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    }
    audioRef.current.play().catch(e => console.error("Audio playback blocked", e));
  };

  const handleStart = () => {
    if (timeLeft === 0) setTimeLeft(minutes * 60);
    setIsActive(true);
  };

  const handlePause = () => setIsActive(false);
  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(minutes * 60);
  };

  const updateMinutes = (m: number) => {
    setMinutes(m);
    setTimeLeft(m * 60);
    setIsActive(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Percentage for progress circle
  const progress = (timeLeft / (minutes * 60)) * 100;

  return (
    <div className="max-w-2xl mx-auto p-6 animate-fadeIn">
      <div className="bg-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-extrabold text-orange-600">
            <i className="fa-solid fa-stopwatch mr-2"></i> 스탑워치
          </h2>
          <button onClick={onHome} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors font-semibold text-slate-600">
            <i className="fa-solid fa-house mr-2"></i>홈으로
          </button>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative w-72 h-72 mb-12">
            <svg className="w-full h-full transform -rotate-90">
              <circle 
                cx="144" cy="144" r="130" 
                className="stroke-slate-100 fill-none" 
                strokeWidth="12"
              />
              <circle 
                cx="144" cy="144" r="130" 
                className="stroke-orange-500 fill-none transition-all duration-1000 ease-linear" 
                strokeWidth="12"
                strokeDasharray="816.8"
                strokeDashoffset={816.8 - (816.8 * progress) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-6xl font-black text-slate-800 tracking-tighter tabular-nums">
                {formatTime(timeLeft)}
              </span>
              <span className="text-slate-400 font-bold mt-2">REMAINING</span>
            </div>
          </div>

          <div className="w-full space-y-8">
            <div className="flex flex-wrap justify-center gap-3">
              {[1, 5, 10, 20, 30, 60].map(m => (
                <button 
                  key={m}
                  onClick={() => updateMinutes(m)}
                  className={`px-4 py-2 rounded-xl font-bold transition-all ${minutes === m ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                >
                  {m}분
                </button>
              ))}
            </div>

            <input 
              type="range" 
              min="1" max="60" 
              value={minutes}
              onChange={(e) => updateMinutes(parseInt(e.target.value))}
              className="w-full h-3 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />

            <div className="flex gap-4">
              {!isActive ? (
                <button 
                  onClick={handleStart}
                  className="flex-1 py-5 bg-orange-500 text-white rounded-2xl font-black text-2xl hover:bg-orange-600 transition-all shadow-xl hover:shadow-orange-200"
                >
                  <i className="fa-solid fa-play mr-3"></i> 시작
                </button>
              ) : (
                <button 
                  onClick={handlePause}
                  className="flex-1 py-5 bg-amber-500 text-white rounded-2xl font-black text-2xl hover:bg-amber-600 transition-all shadow-xl"
                >
                  <i className="fa-solid fa-pause mr-3"></i> 일시정지
                </button>
              )}
              <button 
                onClick={handleReset}
                className="px-8 py-5 bg-slate-100 text-slate-500 rounded-2xl font-black text-2xl hover:bg-slate-200 transition-all"
              >
                <i className="fa-solid fa-rotate-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stopwatch;
