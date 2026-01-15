
import React, { useState } from 'react';
import QRGenerator from './components/QRGenerator';
import RandomPicker from './components/RandomPicker';
import Stopwatch from './components/Stopwatch';
import DiceRoller from './components/DiceRoller';

type Tool = 'home' | 'qr' | 'random' | 'timer' | 'dice';

const App: React.FC = () => {
  const [currentTool, setCurrentTool] = useState<Tool>('home');

  const renderTool = () => {
    switch (currentTool) {
      case 'qr':
        return <QRGenerator onHome={() => setCurrentTool('home')} />;
      case 'random':
        return <RandomPicker onHome={() => setCurrentTool('home')} />;
      case 'timer':
        return <Stopwatch onHome={() => setCurrentTool('home')} />;
      case 'dice':
        return <DiceRoller onHome={() => setCurrentTool('home')} />;
      default:
        return (
          <div className="max-w-4xl mx-auto p-6 animate-fadeIn">
            <header className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-extrabold text-blue-600 mb-4">
                <i className="fa-solid fa-chalkboard-user mr-3"></i>
                스마트 교실 도구함
              </h1>
              <p className="text-slate-500 text-lg">선생님의 수업을 더욱 쉽고 즐겁게 만들어주는 도구 모음</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ToolCard 
                title="QR 생성기" 
                desc="URL을 입력하여 즉시 QR 코드를 만듭니다." 
                icon="fa-qrcode" 
                color="bg-indigo-500" 
                onClick={() => setCurrentTool('qr')} 
              />
              <ToolCard 
                title="랜덤 뽑기" 
                desc="명단을 붙여넣고 공정하게 학생을 선정합니다." 
                icon="fa-users-viewfinder" 
                color="bg-emerald-500" 
                onClick={() => setCurrentTool('random')} 
              />
              <ToolCard 
                title="스탑워치" 
                desc="분/초 단위의 카운트다운 타이머입니다." 
                icon="fa-stopwatch" 
                color="bg-orange-500" 
                onClick={() => setCurrentTool('timer')} 
              />
              <ToolCard 
                title="주사위" 
                desc="입체적인 주사위로 확률 게임을 진행하세요." 
                icon="fa-dice" 
                color="bg-rose-500" 
                onClick={() => setCurrentTool('dice')} 
              />
            </div>

            <footer className="mt-20 text-center text-slate-400 text-sm">
              &copy; 2024 Smart Classroom Toolkit. All rights reserved.
            </footer>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen py-8 bg-gradient-to-br from-slate-50 to-blue-50">
      {renderTool()}
    </div>
  );
};

interface ToolCardProps {
  title: string;
  desc: string;
  icon: string;
  color: string;
  onClick: () => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ title, desc, icon, color, onClick }) => (
  <button 
    onClick={onClick}
    className="group relative overflow-hidden bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-blue-200 text-left"
  >
    <div className={`${color} w-16 h-16 rounded-2xl flex items-center justify-center text-white text-3xl mb-6 transition-transform group-hover:scale-110`}>
      <i className={`fa-solid ${icon}`}></i>
    </div>
    <h3 className="text-2xl font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-500">{desc}</p>
    <div className="absolute right-8 bottom-8 text-slate-200 group-hover:text-blue-100 transition-colors">
      <i className={`fa-solid ${icon} text-6xl`}></i>
    </div>
  </button>
);

export default App;
