
import React, { useState, useEffect, useRef } from 'react';
import { getCaptainQResponse } from '../services/geminiService';
import { MissionDetail } from '../constants';

interface Props {
  onComplete: (reflections: { see: string, think: string, wonder: string }, score: number, messageCount: number) => void;
  strategy: string;
  mission: MissionDetail;
}

const PerformancePhase: React.FC<Props> = ({ onComplete, strategy, mission }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'canvas' | 'draw' | 'challenge'>('chat');
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: `대원, 탐험을 시작할 준비가 됐니? 오늘의 탐험지는 [${mission.name}]이야! 내용을 확인하고 궁금한 점을 물어볼래? 🛰️` }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [reflections, setReflections] = useState({ see: '', think: '', wonder: '' });
  const [quizAnswers, setQuizAnswers] = useState<number[]>(new Array(mission.quiz.length).fill(-1));
  const chatEndRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (activeTab === 'draw' && canvasRef.current) {
      const canvas = canvasRef.current;
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 3;
      }
    }
  }, [activeTab]);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    draw(e);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
    if (e.cancelable) e.preventDefault();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx?.beginPath();
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMsg = inputText;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputText('');
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const response = await getCaptainQResponse(userMsg, history, mission.name);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  const calculateScore = () => {
    let correct = 0;
    quizAnswers.forEach((ans, idx) => {
      if (ans === mission.quiz[idx].answer) correct++;
    });
    return Math.round((correct / mission.quiz.length) * 100);
  };

  const isChallengeReady = quizAnswers.every(a => a !== -1);

  const tabs = [
    { id: 'chat', label: '대화', icon: 'fa-comments' },
    { id: 'canvas', label: '노트', icon: 'fa-sticky-note' },
    { id: 'draw', label: '스케치', icon: 'fa-palette' },
    { id: 'challenge', label: '퀴즈', icon: 'fa-trophy' },
  ];

  return (
    <div className="w-full flex flex-col lg:flex-row gap-4 h-[calc(100vh-140px)] max-h-[900px]">
      {/* Navigation: Sidebar (Large) / Top bar (Tablet/Mobile) */}
      <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 lg:w-48 shrink-0 no-scrollbar">
        <div className="hidden lg:block p-4 bg-slate-800/80 rounded-2xl border border-cyan-500/20 mb-2">
          <div className="text-cyan-400 text-[10px] uppercase font-bold mb-1">Active Tool</div>
          <div className="flex items-center gap-2 text-white">
            <i className={`fas ${strategy === 'telescope' ? 'fa-search-plus' : strategy === 'radar' ? 'fa-satellite-dish' : 'fa-map-marked-alt'}`}></i>
            <span className="font-bold text-xs truncate">{strategy === 'telescope' ? '요약 망원경' : strategy === 'radar' ? '질문 레이더' : '마인드맵 지도'}</span>
          </div>
        </div>

        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-3 lg:p-4 rounded-xl lg:rounded-2xl font-bold transition-all flex items-center gap-2 lg:gap-3 shrink-0 ${
              activeTab === tab.id 
              ? 'bg-cyan-500 text-white shadow-lg' 
              : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800'
            }`}
          >
            <i className={`fas ${tab.icon} text-sm lg:text-base`}></i>
            <span className="text-sm lg:text-base">{tab.label}</span>
          </button>
        ))}
        
        <button 
          onClick={() => onComplete(reflections, calculateScore(), messages.length)} 
          disabled={!isChallengeReady}
          className={`lg:mt-auto px-4 py-3 lg:p-5 rounded-xl lg:rounded-2xl font-bold shadow-lg transition-all flex items-center lg:flex-col gap-2 shrink-0 ${
            isChallengeReady ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-500 cursor-not-allowed'
          }`}
        >
          <i className="fas fa-check-circle text-sm lg:text-2xl"></i>
          <span className="text-sm lg:text-base">완료</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col md:flex-row gap-3 glass-morphism rounded-3xl overflow-hidden border border-white/10 p-2 lg:p-4 min-h-0">
        
        {/* Mission Briefing (Shown on larger screens or specifically selected tabs) */}
        <div className={`md:w-1/3 lg:w-1/4 bg-slate-900/50 rounded-2xl border border-slate-800 flex flex-col shrink-0 overflow-hidden ${activeTab === 'chat' ? 'hidden md:flex' : 'flex h-32 md:h-full'}`}>
          <div className="p-2 lg:p-3 bg-slate-800 flex items-center justify-between shrink-0">
            <span className="text-[10px] lg:text-xs font-bold text-cyan-400">MISSION BRIEFING</span>
          </div>
          <div className="p-3 lg:p-4 bg-slate-900/80 border-b border-slate-800 text-xs lg:text-sm text-slate-300 leading-tight lg:leading-relaxed overflow-y-auto">
            {mission.content}
          </div>
          <img src={`https://source.unsplash.com/featured/?${mission.imagePrompt}`} alt="Mission" className="hidden lg:block flex-grow object-cover opacity-60" />
        </div>

        {/* Dynamic Interaction Area */}
        <div className="flex-grow bg-slate-900/40 rounded-2xl border border-slate-800 flex flex-col overflow-hidden relative min-h-0">
          {activeTab === 'chat' && (
            <div className="flex flex-col h-full overflow-hidden">
              <div className="flex-grow p-3 lg:p-4 overflow-y-auto space-y-3 lg:space-y-4 no-scrollbar">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[90%] lg:max-w-[85%] p-3 lg:p-4 rounded-2xl text-sm lg:text-base ${m.role === 'user' ? 'bg-cyan-600 text-white rounded-tr-none shadow-md' : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700 shadow-xl'}`}>
                      {m.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-800 p-2 lg:p-3 rounded-2xl rounded-tl-none text-cyan-400 text-xs lg:text-sm flex items-center gap-2">
                      <i className="fas fa-circle-notch animate-spin"></i> 분석 중...
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              <div className="p-2 lg:p-3 bg-slate-900/80 border-t border-white/5 flex gap-2 shrink-0">
                <input 
                  type="text" 
                  value={inputText} 
                  onChange={(e) => setInputText(e.target.value)} 
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()} 
                  placeholder="질문해 보세요!" 
                  className="flex-grow bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 lg:py-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 text-sm" 
                />
                <button 
                  onClick={handleSendMessage} 
                  disabled={isLoading}
                  className="bg-cyan-500 px-4 lg:px-5 rounded-xl hover:bg-cyan-600 transition-colors disabled:bg-slate-700"
                >
                  <i className="fas fa-paper-plane text-white"></i>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'canvas' && (
            <div className="p-4 lg:p-6 h-full overflow-y-auto space-y-4 no-scrollbar">
              <h3 className="text-lg lg:text-xl font-bold text-purple-400">사고력 노트</h3>
              <div className="space-y-4">
                {[
                  { id: 'see', label: '🔭 관찰하기', sub: '무엇을 보았나요?' },
                  { id: 'think', label: '🤔 생각하기', sub: '어떤 생각이 드나요?' },
                  { id: 'wonder', label: '💡 질문하기', sub: '궁금한 점은?' }
                ].map((item) => (
                  <div key={item.id}>
                    <label className="block text-[10px] lg:text-xs font-bold text-slate-500 uppercase mb-1">{item.label}</label>
                    <textarea 
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-3 text-white focus:ring-1 focus:ring-purple-500 outline-none h-20 md:h-24 lg:h-28 text-sm resize-none" 
                      placeholder={item.sub}
                      value={(reflections as any)[item.id]}
                      onChange={(e) => setReflections({...reflections, [item.id]: e.target.value})}
                    ></textarea>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'draw' && (
            <div className="h-full flex flex-col p-2 lg:p-4 overflow-hidden">
              <div className="flex justify-between items-center mb-2 shrink-0">
                <h3 className="text-base lg:text-lg font-bold text-blue-400">마인드 드로잉</h3>
                <button onClick={() => {
                  const ctx = canvasRef.current?.getContext('2d');
                  ctx?.clearRect(0, 0, canvasRef.current?.width || 0, canvasRef.current?.height || 0);
                }} className="text-[10px] lg:text-xs text-slate-500 px-2 py-1 bg-slate-800 rounded-lg hover:text-white">지우기</button>
              </div>
              <div className="flex-grow bg-white/5 rounded-2xl relative overflow-hidden border border-dashed border-white/10">
                <canvas 
                  ref={canvasRef} 
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseOut={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="absolute inset-0 w-full h-full touch-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'challenge' && (
            <div className="p-4 lg:p-6 h-full overflow-y-auto space-y-6 no-scrollbar">
              <div className="text-center">
                <h3 className="text-xl lg:text-2xl font-bold text-orange-400 mb-1">챌린지 퀴즈</h3>
              </div>
              <div className="space-y-6">
                {mission.quiz.map((q, idx) => (
                  <div key={idx} className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700 shadow-md">
                    <p className="text-white font-bold mb-3 text-sm lg:text-base">{idx + 1}. {q.question}</p>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          onClick={() => {
                            const newAnswers = [...quizAnswers];
                            newAnswers[idx] = optIdx;
                            setQuizAnswers(newAnswers);
                          }}
                          className={`p-3 rounded-xl text-left text-xs lg:text-sm transition-all border ${
                            quizAnswers[idx] === optIdx 
                            ? 'bg-orange-500 border-orange-400 text-white shadow-lg scale-[1.02]' 
                            : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PerformancePhase;
