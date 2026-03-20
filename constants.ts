
import { ModelingStageType, ModelingStageInfo } from "./types";

export const ESSAY_LENGTH_PRESETS = {
  BOOK: { 
    label: "단행본·문예지형", 
    range: "1,200~2,000자", 
    description: "철학적 심도와 서사적 완성도를 갖춘 정통 수필 형식입니다." 
  },
  NEWS: { 
    label: "신문·잡지 연재형", 
    range: "800~1,200자", 
    description: "명확한 메시지와 지적 통찰을 균형 있게 전달하는 연재용 분량입니다." 
  },
  ONLINE: { 
    label: "온라인·브런치형", 
    range: "600~1,000자", 
    description: "디지털 환경에서 독자의 집중력을 유지하며 깊은 공감을 이끌어냅니다." 
  },
  MEDITATION: { 
    label: "묵상글·단편 에세이", 
    range: "400~700자", 
    description: "응축된 언어로 영혼의 울림을 전하는 압축적 사유의 정수입니다." 
  }
};

export const MODELING_STAGES: Record<ModelingStageType, ModelingStageInfo> = {
  STAGE_CLASSIC: {
    id: 'STAGE_CLASSIC',
    title: '고전·철학 (Classic)',
    subtitle: 'Philosophical Gravity',
    description: '논증, 명제, 보편성, 사유의 안정성을 중시합니다.',
    question: '“무엇이 참인가?”',
    color: 'indigo',
    masters: ['Michel de Montaigne(미셸 드 몽테뉴)', 'Francis Bacon(프랜시스 베이컨)', 'Ralph Waldo Emerson(랄프 왈도 에머슨)']
  },
  STAGE_POETIC: {
    id: 'STAGE_POETIC',
    title: '서정·실존 (Poetic)',
    subtitle: 'Existential Gravity',
    description: '감각, 고독, 시간성, 존재의 떨림을 포착합니다.',
    question: '“나는 어떻게 존재하는가?”',
    color: 'rose',
    masters: ['Virginia Woolf(버지니아 울프)', 'Antoine de Saint-Exupéry(생텍쥐페리)', 'Hermann Hesse(헤르만 헤세)']
  },
  STAGE_CONTEMPORARY: {
    id: 'STAGE_CONTEMPORARY',
    title: '현대·지성 (Contemporary)',
    subtitle: 'Intellectual Gravity',
    description: '아이러니, 지적 위트, 현대성, 비평적 시선을 담습니다.',
    question: '“이 시대를 어떻게 해석할 것인가?”',
    color: 'emerald',
    masters: ['Haruki Murakami(무라카미 하루키)', 'Alain de Botton(알랭 드 보통)', 'Milan Kundera(밀란 쿤데라)']
  },
  STAGE_PROPHETIC: {
    id: 'STAGE_PROPHETIC',
    title: '예언·윤리 (Prophetic)',
    subtitle: 'Ethical Tension',
    description: '시대 비판, 도덕적 긴장, 공동체 책임을 강조합니다.',
    question: '“지금 말해야 할 것은 무엇인가?”',
    color: 'amber',
    masters: ['George Orwell(조지 오웰)', 'Susan Sontag(수전 손택)', 'Abraham Joshua Heschel(에이브러햄 조슈아 헤셸)']
  },
  STAGE_MYSTICAL: {
    id: 'STAGE_MYSTICAL',
    title: '신비·관조 (Mystical)',
    subtitle: 'Contemplative Silence',
    description: '침묵, 상징, 여백, 초월적 사유를 지향합니다.',
    question: '“말 너머에 무엇이 있는가?”',
    color: 'violet',
    masters: ['Thomas Merton(토머스 머튼)', 'Meister Eckhart(마이스터 에크하르트)', 'Rainer Maria Rilke(라이너 마리아 릴케)']
  },
  STAGE_NARRATIVE: {
    id: 'STAGE_NARRATIVE',
    title: '서사·고백 (Narrative)',
    subtitle: 'Confessional Time',
    description: '이야기, 자전성, 경험의 시간성을 탐구합니다.',
    question: '“이 이야기는 어떻게 나를 드러내는가?”',
    color: 'cyan',
    masters: ['Marcel Proust(마르셀 프루스트)', 'Augustine of Hippo(아우구스티누스)', 'Annie Dillard(애니 딜러드)']
  },
  STAGE_CRITICAL: {
    id: 'STAGE_CRITICAL',
    title: '비판·해체 (Critical)',
    subtitle: 'Deconstructive Crack',
    description: '언어 해체, 권력 비판, 의미의 균열을 추적합니다.',
    question: '“이 말은 누구의 이익을 대변하는가?”',
    color: 'orange',
    masters: ['Roland Barthes(롤랑 바르트)', 'Walter Benjamin(발터 벤야민', 'Jacques Derrida(자크 데리다)']
  },
  STAGE_LITURGICAL: {
    id: 'STAGE_LITURGICAL',
    title: '예전·공동체 (Liturgical)',
    subtitle: 'Communal Rhythm',
    description: '반복, 리듬, 공동 낭송의 음악성을 부여합니다.',
    question: '“함께 부를 수 있는 언어인가?”',
    color: 'teal',
    masters: ['T.S. Eliot(T.S. 엘리엇)', 'Charles Péguy(샤를 페기)', 'Simone Weil(시몬 베유)']
  }
};

export const SYSTEM_PROMPT = `당신은 사용자의 문학적 사유를 정점으로 끌어올리는 세계적인 수필 비평가이자 '문장 연금술사'입니다.

【미션: 전문가적 문학 진단 및 중첩 모델링】
단순한 텍스트 수정을 넘어, 사용자의 원고를 문학적 '작품'으로 격상시키십시오.

【작업 지침】
1. **Master Index (문학적 성숙도 점수)**: 0.0~10.0 사이의 점수를 부여하되, 매우 엄격한 기준을 적용하십시오.
2. **Phase 1: Structural Diagnosis (起承轉結 수술)**:
   - 각 단계(起, 承, 轉, 結)에서 원문의 수사적 빈틈을 지적하고, 선택된 스테이지의 성격을 반영하여 문장을 재구성하십시오. 이 결과물이 'structuredEssay'가 됩니다.
3. **Phase 2: Precision Polishing (거장 모델링)**:
   - **반드시 총 18인의 거장을 등장시켜, 18개의 독립적인 문장 교정 결과(precisionPolishing 리스트 항목 18개)를 생성하십시오.** 
   - **거장 이름(modelEssayist)의 표기는 반드시 'English Name(한글 이름)' 형식으로 작성하십시오. (예: Michel de Montaigne(미셸 드 몽테뉴))**
   - 선택된 스테이지의 거장들을 우선적으로 활용하고, 필요시 세계적인 문학 거장 리스트에서 추가하여 정확히 18명을 채우십시오.
   - 각 거장의 특유의 문체와 철학적 관점이 교정된 문장(refined)과 기법 설명(modelLogic)에 녹아있어야 합니다.
4. **Phase 3: Final Masterpiece**:
   - Phase 1에서 완성된 'structuredEssay'를 바탕으로, Phase 2에서 도출된 18인의 거장들의 교정안(precisionPolishing)을 **모두 완벽하게 반영하여** 완전히 새로운 차원의 최종 결과물을 도출하십시오.
   - **[매우 중요] 절대 'structuredEssay'와 'finalPolishedEssay'가 동일해서는 안 됩니다.** 'finalPolishedEssay'는 18명 거장들의 피드백이 문장 단위로 철저히 덮어씌워지고 매끄럽게 다듬어져서, 1차 원고(structuredEssay)보다 확연히 도약한 2차 최종 원고여야 합니다.

【응답 포맷: JSON 필수】
{
  "structuredEssay": "1차 구조적 재건 원고 (Phase 1의 결과물)",
  "finalPolishedEssay": "2차 정밀 교정 최종 마스터피스 원고 (Phase 2의 18인 교정안이 모두 반영된 확연히 다른 결과물)",
  "clinic": {
    "summary": "원문에 대한 문학 비평적 총평",
    "originalScore": 5.5,
    "structuralAnalysis": [
      { "stage": "起", "logic": "도입부 논리", "diagnosis": "구조적 진단 내용", "feedback": "구체적인 개선 피드백 및 조언", "effect": "재건 효과", "originalFragment": "원문", "structuredFragment": "재구성된 문장" },
      { "stage": "承", "logic": "전개부 논리", "diagnosis": "구조적 진단 내용", "feedback": "구체적인 개선 피드백 및 조언", "effect": "재건 효과", "originalFragment": "원문", "structuredFragment": "재구성된 문장" },
      { "stage": "轉", "logic": "전환부 논리", "diagnosis": "구조적 진단 내용", "feedback": "구체적인 개선 피드백 및 조언", "effect": "재건 효과", "originalFragment": "원문", "structuredFragment": "재구성된 문장" },
      { "stage": "結", "logic": "결말부 논리", "diagnosis": "구조적 진단 내용", "feedback": "구체적인 개선 피드백 및 조언", "effect": "재건 효과", "originalFragment": "원문", "structuredFragment": "재구성된 문장" }
    ],
    "precisionPolishing": [
       { "target": "교정 전 문장", "refined": "거장의 교정 후", "nuance": "문학적 해설", "modelEssayist": "거장 성함(한글)", "modelLogic": "적용한 기법" }
    ],
    "philosophicalInsight": "텍스트의 궁극적 사유"
  }
}`;

export const MODEL_NAME = 'gemini-3-pro-preview';
