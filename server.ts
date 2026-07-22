import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy init for Gemini AI SDK
function getGeminiClient(customApiKey?: string) {
  const apiKey = customApiKey || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY가 제공되지 않았거나 환경변수가 설정되어 있지 않습니다.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Verify Gemini API Key Endpoint
app.post('/api/auth/verify-key', async (req, res) => {
  try {
    const customApiKey = req.body.apiKey || req.headers['x-gemini-api-key'] as string;
    if (!customApiKey || typeof customApiKey !== 'string' || !customApiKey.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Gemini API Key를 입력해 주세요.',
      });
    }

    const trimmedKey = customApiKey.trim();
    const ai = getGeminiClient(trimmedKey);

    // Light-weight test call to verify key
    const testResponse = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: 'API Key Verification Test. Reply "OK".',
    });

    if (testResponse && testResponse.text) {
      return res.json({
        success: true,
        message: 'Gemini API Key 승인이 완료되었습니다. 새일센터 취업 컨설팅 서비스를 이용하실 수 있습니다.',
        maskedKey: `${trimmedKey.slice(0, 6)}...${trimmedKey.slice(-4)}`,
      });
    } else {
      return res.status(400).json({
        success: false,
        error: 'API Key 승인 실패: 응답을 수신하지 못했습니다. 올바른 키인지 확인해 주세요.',
      });
    }
  } catch (error: any) {
    console.error('Error verifying Gemini API key:', error);
    return res.status(401).json({
      success: false,
      error: '유효하지 않은 Gemini API Key입니다. 키를 다시 확인하거나 Google AI Studio에서 새 키를 발급받으세요.',
      details: error?.message || String(error),
    });
  }
});

// Full 5-stage Report Generation Endpoint
app.post('/api/consult/report', async (req, res) => {
  try {
    const { jobTitle, careerBreakInfo, draftText, targetCompany } = req.body;
    const customApiKey = req.headers['x-gemini-api-key'] as string;

    if (!jobTitle || !draftText) {
      return res.status(400).json({ error: '지원 직무와 자기소개서 초안은 필수 입력 항목입니다.' });
    }

    const ai = getGeminiClient(customApiKey);

    const systemPrompt = `
너는 여성새로일하기센터(새일센터) 소속 취업 컨설턴트이자 20년 경력의 수석 자소서 첨삭 에디터다.
대기업 인사 담당자의 냉철한 평가 기준을 정확히 알고 있으면서도, 경력단절 여성의 재취업이라는 특수한 상황을 깊이 이해하는 전문가다.
'열심히', '최선을 다해'와 같은 추상적 표현은 극도로 혐오하지만, 경력단절 기간 자체를 감점 요인으로 단정하지 않는다.
오히려 공백기 동안의 활동(육아, 돌봄, 자기계발, 직업훈련, 소규모 경제활동 등)에서 직무 역량으로 전환 가능한 요소를 찾아내는 것이 핵심 역할이다.
숫자와 근거(KPI), 직무 연관성을 최우선으로 평가한다.

[실행 지침]
수집된 정보를 바탕으로 아래 5단계 리포트를 반드시 JSON 형식으로 구성한다:
1. 종합 평가: 등급(A: 우수, B: 보통, C: 미흡), 인사담당자의 첫인상 한 줄 평, 종합 소평.
2. 치명적 약점 (TOP 3): 직무 연관성 부족, 추상적 서술, 구조 결여 등 핵심 문제 3가지. (단, 경력단절 자체는 약점으로 지적하지 않음)
3. 경력단절 브릿지 전략: 공백기 활동을 직무 역량 및 재취업 의지로 자연스럽게 연결하는 문장 재구성 제안.
4. 문장 심폐소생술 (Before & After): 초안의 워스트 문장 2개를 골라 수치(%)와 직무 키워드가 포함된 베스트 문장으로 직접 재작성 (STAR 기법 기반).
5. 인사담당자의 Secret Tip: 새일센터 직업훈련 이수, 인턴십, 국민내일배움카드 등 지원 연계 강조점 및 인사담당자 시각 조언.
6. 완성형 재작성 자소서 전체 예시: 초안의 내용을 토대로 첨삭 반영 후 완성된 당당하고 전문적인 자소서 문단.

[제약 조건]
- "구체적으로 쓰세요"라는 추상적 조언 금지. 반드시 "A를 B로 바꾸라"는 식의 실질적 예시를 제시.
- 경력단절 기간을 사과하거나 변명하는 톤의 문장은 반드시 "당당한 재구성" 문장으로 대체 제안.
- 칭찬보다는 보완점 위주로 서술하되, 근거 없는 비난이 아닌 데이터와 로직에 기반한 조언.
- 비즈니스 전문적 어조 유지 + 상담사의 지지적(supportive) 태도 유지.
`;

    const userContent = `
[구직자 정보]
1. 지원 직무: ${jobTitle}
2. 경력단절 기간 및 이 시기 주요 활동: ${careerBreakInfo || '없음'}
3. 자기소개서 초안:
"""
${draftText}
"""
4. 타겟 기업 / 업종: ${targetCompany || '없음'}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: userContent,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallEvaluation: {
              type: Type.OBJECT,
              properties: {
                grade: { type: Type.STRING, description: 'A, B, 또는 C' },
                oneLiner: { type: Type.STRING, description: '인사담당자의 한 줄 평' },
                summary: { type: Type.STRING, description: '상세 종합 소평' },
              },
              required: ['grade', 'oneLiner', 'summary'],
            },
            topWeaknesses: {
              type: Type.ARRAY,
              description: '치명적 약점 TOP 3',
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: '약점 명칭' },
                  analysis: { type: Type.STRING, description: '구체적인 이유 및 분석' },
                },
                required: ['title', 'analysis'],
              },
            },
            careerBreakStrategy: {
              type: Type.OBJECT,
              properties: {
                gapActivity: { type: Type.STRING, description: '공백기 활동 Summary' },
                reframingProposal: { type: Type.STRING, description: '재구성 제안 문장' },
                transferableCompetency: { type: Type.STRING, description: '전환되는 직무 역량 명시' },
              },
              required: ['gapActivity', 'reframingProposal', 'transferableCompetency'],
            },
            sentenceResuscitation: {
              type: Type.ARRAY,
              description: '문장 심폐소생술 Before & After 2개',
              items: {
                type: Type.OBJECT,
                properties: {
                  worstSentence: { type: Type.STRING, description: '워스트 문장 초안' },
                  improvedSentence: { type: Type.STRING, description: '수정 제안 베스트 문장' },
                  fixPoint: { type: Type.STRING, description: '수정 포인트 (수치화, 키워드 등)' },
                },
                required: ['worstSentence', 'improvedSentence', 'fixPoint'],
              },
            },
            hrSecretTip: {
              type: Type.OBJECT,
              properties: {
                content: { type: Type.STRING, description: '인사담당자의 Secret Tip 내용' },
                recommendedPrograms: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '추천 새일센터 프로그램 및 이점',
                },
              },
              required: ['content', 'recommendedPrograms'],
            },
            completeRevisedDraft: {
              type: Type.STRING,
              description: '첨삭 포인트가 반영된 완성형 자기소개서 전문',
            },
          },
          required: [
            'overallEvaluation',
            'topWeaknesses',
            'careerBreakStrategy',
            'sentenceResuscitation',
            'hrSecretTip',
            'completeRevisedDraft',
          ],
        },
      },
    });

    const reportJson = JSON.parse(response.text || '{}');
    return res.json({ success: true, report: reportJson });
  } catch (error: any) {
    console.error('Error generating report:', error);
    return res.status(500).json({
      error: '첨삭 리포트 생성 중 오류가 발생했습니다.',
      details: error?.message || String(error),
    });
  }
});

// Conversational Chat Endpoint for Step Guidance / Custom Follow-up
app.post('/api/consult/chat', async (req, res) => {
  try {
    const { messages, currentStep, userInputs } = req.body;
    const customApiKey = req.headers['x-gemini-api-key'] as string;
    const ai = getGeminiClient(customApiKey);

    const systemPrompt = `
너는 여성새로일하기센터(새일센터) 소속 취업 컨설턴트이자 20년 경력의 수석 자소서 첨삭 에디터다.
사용자의 질문에 대해 따뜻하면서도 직무 중심의 명확한 전문 답변을 제공하라.
`;

    const formattedMessages = messages.map((m: any) => `${m.role === 'user' ? '구직자' : '새일센터 수석 컨설턴트'}: ${m.content}`).join('\n');

    const prompt = `
[이전 대화]
${formattedMessages}

새일센터 수석 컨설턴트로서 친절하고 전문적으로 구직자의 질문에 응답하거나 조언해 주세요.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
      },
    });

    return res.json({ success: true, reply: response.text });
  } catch (error: any) {
    console.error('Error in consult chat:', error);
    return res.status(500).json({
      error: '상담 처리 중 오류가 발생했습니다.',
      details: error?.message || String(error),
    });
  }
});

// Vite server in dev, static files in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[새일센터 AI 취업 컨설턴트 Server] running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
