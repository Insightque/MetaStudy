
import React from 'react';
import { Badge } from './types';

export interface MissionDetail {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  content: string;
  imagePrompt: string;
  quiz: {
    question: string;
    options: string[];
    answer: number;
  }[];
}

export const MISSION_SUBJECTS: MissionDetail[] = [
  { 
    id: 'math', 
    name: '분수의 덧셈과 뺄셈', 
    icon: 'fa-calculator', 
    color: 'bg-blue-500',
    description: '피자 조각을 나누듯 분수를 더하고 빼보자!',
    content: '분모가 같은 분수의 덧셈은 분자끼리만 더하면 돼요. 하지만 분모가 다르면 어떻게 해야 할까요?',
    imagePrompt: 'fractions-pizza-slices',
    quiz: [
      { question: '1/4 + 2/4는 얼마일까요?', options: ['1/4', '3/4', '3/8', '2/4'], answer: 1 },
      { question: '분모가 다른 분수를 계산할 때 가장 먼저 할 일은?', options: ['분자 더하기', '그냥 두기', '통분하기', '곱하기'], answer: 2 }
    ]
  },
  { 
    id: 'science', 
    name: '태양계의 구성', 
    icon: 'fa-sun', 
    color: 'bg-orange-500',
    description: '우리 태양계에는 어떤 행성들이 살고 있을까?',
    content: '태양은 우리 태양계의 중심이며, 8개의 행성이 그 주위를 돌고 있어요. 수금화목토천해!',
    imagePrompt: 'solar-system-planets',
    quiz: [
      { question: '태양에서 가장 가까운 행성은?', options: ['금성', '지구', '수성', '화성'], answer: 2 },
      { question: '고리가 가장 아름다운 가스 행성은?', options: ['목성', '토성', '천왕성', '해왕성'], answer: 1 }
    ]
  },
  { 
    id: 'social', 
    name: '우리나라의 경제 성장', 
    icon: 'fa-earth-asia', 
    color: 'bg-green-500',
    description: '과거와 현재, 우리나라는 어떻게 부자가 되었을까?',
    content: '수출과 산업 발전은 우리나라 경제 성장의 핵심이었어요. 시장과 기업의 역할이 중요하죠.',
    imagePrompt: 'korea-economic-growth-city',
    quiz: [
      { question: '우리나라가 다른 나라에 물건을 파는 것을 무엇이라 하나요?', options: ['수입', '수출', '시장', '교환'], answer: 1 },
      { question: '경제 활동의 두 주체는 누구인가요?', options: ['강아지와 고양이', '선생님과 학생', '가계와 기업', '경찰과 소방관'], answer: 2 }
    ]
  }
];

export const STRATEGIES = [
  { id: 'telescope', name: '요약 망원경', icon: 'fa-search-plus', description: '핵심만 쏙쏙 찾아내기!' },
  { id: 'radar', name: '질문 레이더', icon: 'fa-satellite-dish', description: '모르는 걸 끝까지 추적하기!' },
  { id: 'map', name: '마인드맵 지도', icon: 'fa-map-marked-alt', description: '연결 고리를 그려보기!' }
];

export const INITIAL_BADGES: Badge[] = [
  { id: 'grit', name: '끈기 대장', description: '3번 틀려도 다시 도전했어요!', icon: 'fa-fire', unlocked: false },
  { id: 'question', name: '질문 왕', description: 'AI와 10턴 이상 대화했어요!', icon: 'fa-crown', unlocked: false },
  { id: 'gardener', name: '복습 요정', description: '시들기 직전의 꽃을 살려냈어요!', icon: 'fa-leaf', unlocked: false }
];
