
import React, { useState, useEffect } from 'react';
import { AppPhase, LearningSession, Badge, GardenPlant } from './types';
import { MISSION_SUBJECTS, INITIAL_BADGES } from './constants';
import ForethoughtPhase from './components/ForethoughtPhase';
import PerformancePhase from './components/PerformancePhase';
import ReflectionPhase from './components/ReflectionPhase';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [phase, setPhase] = useState<AppPhase>(AppPhase.LOBBY);
  const [session, setSession] = useState<LearningSession>({
    subject: '',
    predictedScore: 50,
    strategy: '',
    actualScore: null,
    questions: [],
    reflections: { see: '', think: '', wonder: '' },
    timestamp: Date.now()
  });
  const [badges, setBadges] = useState<Badge[]>(INITIAL_BADGES);
  const [garden, setGarden] = useState<GardenPlant[]>([]);

  const selectedMission = MISSION_SUBJECTS.find(s => s.id === session.subject);

  // Safety: If phase is not lobby but no mission is selected, go back to lobby
  useEffect(() => {
    if (phase !== AppPhase.LOBBY && phase !== AppPhase.DASHBOARD && !session.subject) {
      setPhase(AppPhase.LOBBY);
    }
  }, [phase, session.subject]);

  // Space background stars
  const stars = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 2 + 1}px`,
    duration: `${2 + Math.random() * 4}s`
  }));

  const startMission = (subjectId: string) => {
    setSession({ 
      subject: subjectId, 
      predictedScore: 50,
      strategy: '',
      actualScore: null,
      questions: [],
      reflections: { see: '', think: '', wonder: '' },
      timestamp: Date.now() 
    });
    setPhase(AppPhase.FORETHOUGHT);
  };

  const handleForethoughtComplete = (predicted: number, strategy: string) => {
    setSession(prev => ({ ...prev, predictedScore: predicted, strategy: strategy }));
    setPhase(AppPhase.PERFORMANCE);
  };

  const checkBadges = (messageCount: number) => {
    setBadges(prev => prev.map(b => {
      if (b.id === 'question' && messageCount >= 10) return { ...b, unlocked: true };
      return b;
    }));
  };

  const handlePerformanceComplete = (reflections: { see: string, think: string, wonder: string }, score: number, messageCount: number) => {
    setSession(prev => ({ ...prev, reflections, actualScore: score }));
    checkBadges(messageCount);
    setPhase(AppPhase.REFLECTION);
  };

  const finishReflection = () => {
    const newPlant: GardenPlant = {
      id: Math.random().toString(36).substr(2, 9),
      name: selectedMission?.name || '학습의 씨앗',
      health: 100,
      lastWatered: Date.now()
    };
    setGarden(prev => [...prev, newPlant]);
    setPhase(AppPhase.LOBBY);
  };

  return (
    <div className="min-h-screen space-gradient relative overflow-hidden flex flex-col p-4 lg:p-8">
      {stars.map(star => (
        <div key={star.id} className="star" style={{ top: star.top, left: star.left, width: star.size, height: star.size, '--duration': star.duration } as any} />
      ))}

      <header className="relative z-50 flex justify-between items-center mb-4 lg:mb-6 shrink-0">
        <div className="flex items-center gap-2 md:gap-3 cursor-pointer" onClick={() => setPhase(AppPhase.LOBBY)}>
          <div className="w-10 h-10 md:w-12 md:h-12 bg-cyan-500 rounded-full flex items-center justify-center neon-border">
            <i className="fas fa-rocket text-white text-sm md:text-base"></i>
          </div>
          <h1 className="text-xl md:text-3xl font-bold tracking-wider text-cyan-300 uppercase">MindCaptain</h1>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setPhase(AppPhase.DASHBOARD)} 
            className="p-2 md:p-3 glass-morphism rounded-xl hover:bg-white/10 transition-colors"
            aria-label="대시보드 보기"
          >
            <i className="fas fa-chart-line text-cyan-400"></i>
          </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center relative z-10 w-full max-w-7xl mx-auto overflow-hidden">
        {phase === AppPhase.LOBBY && (
          <div className="w-full h-full overflow-y-auto no-scrollbar py-4">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center justify-center mb-8 md:mb-12">
              <div className="text-center md:text-left flex-1">
                <img src="https://api.dicebear.com/7.x/bottts/svg?seed=captainq" alt="Captain Q" className="w-24 h-24 md:w-32 md:h-32 mx-auto md:mx-0 rounded-full neon-border border-4 border-cyan-400 mb-4 bg-slate-800" />
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">반가워, 대원!</h2>
                <p className="text-lg md:text-xl text-cyan-200">"오늘 어떤 행성을 탐험할까?"</p>
              </div>
              
              <div className="flex-1 glass-morphism p-4 md:p-6 rounded-3xl border border-green-500/30 w-full max-w-md">
                <h3 className="text-green-400 font-bold mb-3 flex items-center gap-2 text-sm md:text-base">
                  <i className="fas fa-seedling"></i> 나의 기억 정원
                </h3>
                <div className="flex flex-wrap gap-3 justify-center">
                  {garden.length === 0 ? (
                    <p className="text-slate-500 text-xs md:text-sm">아직 심은 씨앗이 없어요.</p>
                  ) : (
                    garden.map(plant => (
                      <div key={plant.id} className="flex flex-col items-center gap-1 group">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500">
                          <i className="fas fa-flower text-green-400 text-sm"></i>
                        </div>
                        <span className="text-[10px] text-slate-400 truncate w-12 text-center">{plant.name}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
              {MISSION_SUBJECTS.map((subject) => (
                <button 
                  key={subject.id} 
                  onClick={() => startMission(subject.id)} 
                  className={`p-6 md:p-8 rounded-3xl ${subject.color} hover:brightness-110 transition-all flex flex-col items-center gap-2 md:gap-4 shadow-2xl active:scale-95`}
                >
                  <i className={`fas ${subject.icon} text-3xl md:text-4xl text-white`}></i>
                  <span className="text-lg md:text-xl font-bold text-white">{subject.name}</span>
                  <p className="text-white/70 text-xs md:text-sm text-center line-clamp-2">{subject.description}</p>
                </button>
              ))}
            </div>

            <div className="flex justify-center gap-3 md:gap-4 pb-8">
              {badges.map(badge => (
                <div key={badge.id} className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center border-2 transition-all ${badge.unlocked ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.4)]' : 'bg-slate-800/50 border-slate-700 text-slate-600 grayscale'}`} title={badge.description}>
                  <i className={`fas ${badge.icon} text-lg md:text-2xl`}></i>
                </div>
              ))}
            </div>
          </div>
        )}

        {phase === AppPhase.FORETHOUGHT && <ForethoughtPhase onComplete={handleForethoughtComplete} subjectName={selectedMission?.name || '미션'} />}
        {phase === AppPhase.PERFORMANCE && selectedMission && <PerformancePhase onComplete={handlePerformanceComplete} strategy={session.strategy} mission={selectedMission} />}
        {phase === AppPhase.REFLECTION && <ReflectionPhase session={session} onFinish={finishReflection} />}
        {phase === AppPhase.DASHBOARD && <Dashboard onBack={() => setPhase(AppPhase.LOBBY)} />}
      </main>
    </div>
  );
};

export default App;
