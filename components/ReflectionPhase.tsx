
import React, { useState } from 'react';
import { LearningSession } from '../types';

interface Props {
  session: LearningSession;
  onFinish: () => void;
}

const ReflectionPhase: React.FC<Props> = ({ session, onFinish }) => {
  const [isWatered, setIsWatered] = useState(false);
  const isSurprised = (session.actualScore || 0) > session.predictedScore;
  const accuracy = 100 - Math.abs((session.actualScore || 0) - session.predictedScore);

  return (
    <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-stretch overflow-y-auto max-h-[85vh] p-2">
      {/* Mirror Room */}
      <div className="glass-morphism rounded-3xl p-6 md:p-8 border border-cyan-500/30 flex flex-col items-center">
        <h2 className="text-xl md:text-2xl font-bold text-cyan-300 mb-4 md:mb-6 flex items-center gap-2">
          <i className="fas fa-magic text-sm md:text-base"></i> 미러 룸
        </h2>
        
        <div className="relative w-full h-32 md:h-48 flex items-end justify-center gap-4 md:gap-8 mb-6 md:mb-8 px-4 md:px-8">
          <div className="flex flex-col items-center flex-1">
            <div className="w-full bg-slate-700/50 rounded-t-xl overflow-hidden relative" style={{ height: '100%' }}>
              <div className="absolute bottom-0 w-full bg-slate-600 transition-all duration-1000" style={{ height: `${session.predictedScore}%` }}></div>
            </div>
            <span className="text-[8px] md:text-[10px] text-slate-400 mt-2 uppercase font-bold text-center">Prediction</span>
            <span className="text-lg md:text-xl font-bold text-slate-300">{session.predictedScore}%</span>
          </div>
          
          <div className="flex flex-col items-center flex-1">
            <div className="w-full bg-cyan-500/10 rounded-t-xl overflow-hidden relative" style={{ height: '100%' }}>
              <div className="absolute bottom-0 w-full bg-cyan-500 transition-all duration-1000" style={{ height: `${session.actualScore || 0}%` }}></div>
            </div>
            <span className="text-[8px] md:text-[10px] text-cyan-400 mt-2 uppercase font-bold text-center">Actual</span>
            <span className="text-lg md:text-xl font-bold text-white">{session.actualScore}%</span>
          </div>
        </div>

        <div className="p-4 bg-slate-800/80 rounded-2xl text-center w-full border border-white/5">
          <p className="text-xs md:text-base text-slate-200 leading-relaxed italic">
            {isSurprised 
              ? "\"우와! 실력이 대단해!\" 🚀" 
              : "\"전략을 다시 점검해보자!\" 🛰️"}
          </p>
        </div>
      </div>

      {/* Memory Garden Seed */}
      <div className="glass-morphism rounded-3xl p-6 md:p-8 border border-green-500/30 flex flex-col items-center">
        <h2 className="text-xl md:text-2xl font-bold text-green-400 mb-4 md:mb-6 flex items-center gap-2">
          <i className="fas fa-tint text-sm md:text-base"></i> 지식 가꾸기
        </h2>
        <div className="flex-grow flex flex-col items-center justify-center w-full">
          <div className="relative mb-4 md:mb-8 cursor-pointer" onClick={() => setIsWatered(true)}>
            <div className={`w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${isWatered ? 'border-blue-400 bg-blue-500/20' : 'border-green-500 bg-green-500/10'}`}>
              <i className={`fas ${isWatered ? 'fa-spa text-blue-400' : 'fa-seedling text-green-400'} text-4xl md:text-5xl`}></i>
            </div>
          </div>
          <p className="text-center text-slate-300 mb-4 md:mb-6 text-xs md:text-sm">
            {isWatered 
              ? "지식에 수분을 공급했어! 🌸" 
              : "클릭해서 물을 줘볼까? 🚿"}
          </p>
          
          <div className="w-full space-y-2 bg-slate-900/50 p-3 rounded-xl border border-white/5">
            <div className="flex justify-between text-[10px] md:text-xs">
              <span className="text-slate-400">메타인지 일치율</span>
              <span className="text-cyan-400 font-bold">{accuracy.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-600 to-cyan-400 h-full rounded-full transition-all duration-1000" style={{ width: `${accuracy}%` }}></div>
            </div>
          </div>
        </div>

        <button
          onClick={onFinish}
          disabled={!isWatered}
          className={`mt-6 md:mt-8 w-full py-4 rounded-2xl font-bold text-lg md:text-xl shadow-lg transition-all flex items-center justify-center gap-2 ${isWatered ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
        >
          로비로 돌아가기
        </button>
      </div>
    </div>
  );
};

export default ReflectionPhase;
