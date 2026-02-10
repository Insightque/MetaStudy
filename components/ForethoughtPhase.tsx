
import React, { useState } from 'react';
import { STRATEGIES } from '../constants';

interface Props {
  onComplete: (predicted: number, strategy: string) => void;
  subjectName: string;
}

const ForethoughtPhase: React.FC<Props> = ({ onComplete, subjectName }) => {
  const [predicted, setPredicted] = useState(50);
  const [selectedStrategy, setSelectedStrategy] = useState('');

  return (
    <div className="w-full max-w-2xl bg-slate-900/60 p-5 md:p-8 rounded-3xl border border-cyan-500/30 backdrop-blur-md overflow-y-auto max-h-[85vh]">
      <div className="text-center mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-cyan-300 mb-1">미션 브리핑</h2>
        <p className="text-slate-400 text-sm md:text-base">항로를 계획해볼까?</p>
      </div>

      <div className="mb-8 md:mb-10">
        <label className="block text-lg md:text-xl mb-3 md:mb-4 text-white">
          <span className="text-cyan-400 font-bold">[{subjectName}]</span>은 얼마나 어려울까?
        </label>
        <div className="flex items-center gap-4 md:gap-6">
          <span className="text-xl md:text-2xl">😅</span>
          <input
            type="range"
            min="0"
            max="100"
            value={predicted}
            onChange={(e) => setPredicted(parseInt(e.target.value))}
            className="flex-grow h-4 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-xl md:text-2xl">😎</span>
        </div>
        <div className="text-center mt-3 font-bold text-cyan-400 text-lg">
          내 예상 자신감: {predicted}%
        </div>
      </div>

      <div className="mb-8 md:mb-10">
        <label className="block text-lg md:text-xl mb-3 md:mb-4 text-white">탐험에 챙겨갈 무기를 선택해줘!</label>
        <div className="grid grid-cols-1 gap-3">
          {STRATEGIES.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedStrategy(s.id)}
              className={`p-3 md:p-4 rounded-2xl border-2 transition-all flex items-center gap-3 md:gap-4 ${
                selectedStrategy === s.id
                  ? 'border-cyan-400 bg-cyan-400/20'
                  : 'border-white/10 bg-white/5'
              }`}
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                <i className={`fas ${s.icon} text-lg md:text-xl`}></i>
              </div>
              <div className="text-left">
                <div className="font-bold text-white text-sm md:text-base">{s.name}</div>
                <div className="text-xs text-slate-400 line-clamp-1">{s.description}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <button
        disabled={!selectedStrategy}
        onClick={() => onComplete(predicted, selectedStrategy)}
        className="w-full py-4 bg-cyan-500 hover:bg-cyan-600 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-2xl font-bold text-lg md:text-xl transition-all shadow-lg"
      >
        탐험 시작하기! <i className="fas fa-arrow-right ml-2"></i>
      </button>
    </div>
  );
};

export default ForethoughtPhase;
