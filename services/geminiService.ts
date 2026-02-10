
import { GoogleGenAI } from "@google/genai";

export const getCaptainQResponse = async (
  userMessage: string, 
  history: { role: 'user' | 'model', parts: { text: string }[] }[],
  subjectName: string
) => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    console.warn("API Key is missing in environment variables");
    return "미안해, 대원! 본부와의 통신 장비에 문제가 생겼어. 잠시 후에 다시 시도해줘! 🛰️";
  }

  // Create instance right before making the call as per guidelines
  const ai = new GoogleGenAI({ apiKey });
  const modelName = 'gemini-3-flash-preview';

  const systemInstruction = `
    당신은 초등학교 5~6학년 아이들을 위한 친절한 학습 튜터 로봇 '캡틴 큐'입니다.
    현재 아이는 '${subjectName}'이라는 주제를 학습하고 있습니다.
    
    - 절대 정답을 바로 알려주지 마세요.
    - 소크라테스식 문답법을 사용하여 아이가 스스로 답을 찾도록 유도하세요.
    - 'Chain of Thought' 기법을 사용하여 논리적으로 사고하게 하세요.
    - 말투는 친절하고 격려하는 말투여야 합니다 (존댓말 사용).
    - 이모지를 적절히 섞어서 아이들이 재미있어하게 만드세요.
    - 답변은 3줄 이내로 짧고 명확하게 끊어서 제공하세요 (인지 부하 방지).
    - 학습 주제 외의 질문을 하면 "지금은 미션에 집중하자!"라며 부드럽게 복귀시키세요.
    - 아이가 질문을 3개 이상 던졌거나 대화가 충분히 진행되었다면 "이제 챌린지 퀴즈를 풀 준비가 된 것 같아!"라고 격려하세요.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 300,
      },
    });

    return response.text || "캡틴 큐가 잠깐 생각에 잠겼나 봐요. 다시 한 번 말해줄래? 🤔";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    if (error?.message?.includes('API key')) {
      return "통신 보안 키가 잘못된 것 같아. 관리자에게 확인을 요청해줘! 🔐";
    }
    return "우주 폭풍 때문에 통신이 불안정해! 잠시 후에 다시 시도해보자. 🌪️";
  }
};
