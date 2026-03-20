
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT, MODEL_NAME, ESSAY_LENGTH_PRESETS, MODELING_STAGES } from "../constants";
import { EssayGenerationResult, EssayLengthType, ModelingStageType } from "../types";

export const generateEssayWithClinic = async (
  inputText: string, 
  lengthType: EssayLengthType, 
  stageTypes: ModelingStageType[],
  customRange?: string,
  difficulty: number = 5
): Promise<EssayGenerationResult> => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API 키가 설정되지 않았습니다. 환경 변수를 확인해주세요.");
  }
  const ai = new GoogleGenAI({ apiKey });
  
  let label = "";
  let range = "";

  if (lengthType === 'CUSTOM' && customRange) {
    label = "사용자 지정 형식";
    range = customRange;
  } else {
    const lengthInfo = ESSAY_LENGTH_PRESETS[lengthType as keyof typeof ESSAY_LENGTH_PRESETS];
    label = lengthInfo.label;
    range = lengthInfo.range;
  }

  const selectedStagesInfo = stageTypes.map(type => MODELING_STAGES[type]);
  const stagesPrompt = selectedStagesInfo.map(s => `- ${s.title}: ${s.description} (${s.question})`).join("\n");
  
  const difficultyPrompt = `
수필의 난이도 (Difficulty Level): ${difficulty} / 10
- 1~3: 아주 쉽고 직관적인 일상어 위주의 문체
- 4~7: 대중적이고 세련된 일반적인 에세이 문체
- 8~10: 고도의 철학적, 문학적 어휘와 복잡한 사유를 담은 전문가 수준의 문체
이 난이도 설정을 반드시 반영하여 어휘의 수준과 문장의 깊이를 조절하십시오.
`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `
원문: ${inputText}

요청 사항:
1. 분량 형식: ${label} (${range})
2. 중첩 모델링 스테이지:
${stagesPrompt}
3. ${difficultyPrompt}

작업 내용:
선택된 스테이지들이 서로 독립적으로 존재하지 않고, '하나의 일관된 문체적 합력'을 이루도록 화학적 결합을 시도하십시오. 1차 구조 재건 후, 거장들의 기법을 녹여내어 가장 완벽한 최종본을 도출하십시오.

**중요 지침:**
- 'Precision Polishing' 섹션에는 반드시 **정확히 18인의 거장**이 각각의 문장 교정안을 제시해야 합니다.
- 모든 거장의 이름 표기는 반드시 **'영어 이름(한글 이름)'** 형식이어야 합니다. (예: Friedrich Nietzsche(프리드리히 니체))
- **[핵심] 'finalPolishedEssay'는 'structuredEssay'와 똑같으면 안 됩니다. 반드시 18인의 거장이 교정한 문장들(refined)을 'structuredEssay'에 모두 덮어쓰고 매끄럽게 다듬어, 확연히 달라진 2차 최종 원고를 제시하십시오.**
      `,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        temperature: 0.9,
        thinkingConfig: { thinkingBudget: 12000 }
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("AI로부터 응답을 받지 못했습니다.");
    }
    
    try {
      return JSON.parse(text.trim()) as EssayGenerationResult;
    } catch (parseError) {
      console.error("JSON Parsing Error:", text);
      throw new Error("AI 응답 파싱 실패. 다시 시도하십시오.");
    }
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "에러가 발생했습니다.");
  }
};
