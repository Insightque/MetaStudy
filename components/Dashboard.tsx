
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const mockData = [
  { day: '월', accuracy: 65, score: 70 },
  { day: '화', accuracy: 72, score: 75 },
  { day: '수', accuracy: 85, score: 82 },
  { day: '목', accuracy: 80, score: 88 },
  { day: '금', accuracy: 92, score: 90 },
];

interface Props {
  history?: any[];
  onBack: () => void;
}

const Dashboard: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="max-w-5xl w-full bg-slate-900 rounded-3xl p-6 md:p-8 border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh] no-scrollbar">
      <div className="flex justify-between items-center mb-8 md:mb-10">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white">학습 성장 리포트</h2>
          <p className="text-xs md:text-sm text-slate-400">민수 대원의 최근 항해 기록</p>
        </div>
        <button 
          onClick={onBack}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-white transition-colors text-sm"
        >
          닫기
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
        <div className="bg-slate-800/50 p-4 md:p-6 rounded-2xl border border-white/5">
          <h3 className="text-lg md:text-xl font-bold text-cyan-400 mb-6">메타인지 정확도 추이</h3>
          <div className="h-48 md:h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#22d3ee' }}
                />
                <Line type="monotone" dataKey="accuracy" stroke="#22d3ee" strokeWidth={3} dot={{ fill: '#22d3ee', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800/50 p-4 md:p-6 rounded-2xl border border-white/5">
          <h3 className="text-lg md:text-xl font-bold text-purple-400 mb-6">성취도 vs 자신감</h3>
          <div className="h-48 md:h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#a855f7' }}
                />
                <Bar dataKey="score" fill="#a855f7" radius={[6, 6, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-blue-500/10 border border-blue-500/20 p-4 md:p-6 rounded-2xl flex flex-col sm:flex-row gap-4 items-start">
        <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400 shrink-0">
          <i className="fas fa-brain text-xl md:text-2xl"></i>
        </div>
        <div>
          <h4 className="text-base md:text-lg font-bold text-blue-200 mb-1">AI 캡틴 큐의 분석</h4>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            "민수 대원은 최근 자신의 학습 난이도를 아주 정확하게 예측하고 있어요 (Calibration Accuracy 향상). 
            특히 '질문 레이더' 전략을 사용할 때 성취도가 가장 높습니다. 
            다만, 사회 과목에서는 자신감이 조금 낮은 경향이 있으니 격려가 필요해요!"
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
