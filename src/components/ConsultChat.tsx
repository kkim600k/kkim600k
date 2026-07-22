import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, StepNumber, UserInputs } from '../types';
import { STEP_1_SUGGESTIONS, STEP_2_SUGGESTIONS, SAMPLE_CASES } from '../data/samples';
import { Send, Upload, Sparkles, AlertCircle, ArrowRight, CornerDownLeft, RefreshCw, FileText } from 'lucide-react';

interface ConsultChatProps {
  currentStep: StepNumber;
  userInputs: UserInputs;
  onInputChange: (key: keyof UserInputs, value: string) => void;
  onAdvanceStep: (nextStep: StepNumber) => void;
  onSubmitReport: () => void;
  isGeneratingReport: boolean;
  onLoadSample: (sample: typeof SAMPLE_CASES[0]) => void;
}

export const ConsultChat: React.FC<ConsultChatProps> = ({
  currentStep,
  userInputs,
  onInputChange,
  onAdvanceStep,
  onSubmitReport,
  isGeneratingReport,
  onLoadSample,
}) => {
  const [inputText, setInputText] = useState('');
  const [fileError, setFileError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentStep, isGeneratingReport]);

  const handleSend = (overrideText?: string) => {
    const valueToSend = (overrideText !== undefined ? overrideText : inputText).trim();
    if (!valueToSend && currentStep !== 4) return;

    if (currentStep === 1) {
      onInputChange('jobTitle', valueToSend);
      onAdvanceStep(2);
      setInputText('');
    } else if (currentStep === 2) {
      onInputChange('careerBreakInfo', valueToSend || '없음');
      onAdvanceStep(3);
      setInputText('');
    } else if (currentStep === 3) {
      onInputChange('draftText', valueToSend);
      onAdvanceStep(4);
      setInputText('');
    } else if (currentStep === 4) {
      onInputChange('targetCompany', valueToSend || '없음');
      onAdvanceStep(5);
      onSubmitReport();
      setInputText('');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.txt') && !file.type.includes('text')) {
      setFileError('텍스트(.txt) 파일만 직접 지원됩니다. 기타 파일은 내용을 복사하여 붙여넣어 주세요.');
      return;
    }

    setFileError(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setInputText(content);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5">
      {/* Consultant Profile Banner - High Density Style */}
      <div className="bg-slate-900 rounded-2xl p-4 sm:p-5 text-white shadow-md border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center font-bold text-lg text-emerald-400 shrink-0">
            K
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white">김현정 수석 컨설턴트</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                20년 경력 에디터
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              "경력단절은 감점 요인이 아닌, 나만의 독보적 직무 스토리로 자연스럽게 전환됩니다."
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">실시간 정보 수집 진행률:</span>
          <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/20">
            {currentStep} / 4 단계 완료
          </span>
        </div>
      </div>

      {/* Quick Sample Selector Bar */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 sm:p-4 text-xs">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-emerald-400 flex items-center gap-1.5 uppercase text-[11px] tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            실무 대표 자소서 사례 (1클릭 자동입력)
          </span>
          <span className="text-slate-400 hidden sm:inline text-[11px]">
            클릭 시 전체 항목이 자동으로 입력됩니다
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {SAMPLE_CASES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => onLoadSample(sample)}
              className="text-left bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 rounded-lg p-2.5 transition-all shadow-2xs group cursor-pointer"
            >
              <div className="font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors">
                {sample.title}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                {sample.tag}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Flow Window */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col min-h-[480px]">
        {/* Chat History Messages */}
        <div className="p-4 sm:p-6 space-y-5 flex-1 overflow-y-auto bg-slate-50/30">
          {/* Step 1 Question */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 border border-slate-800">
              컨설턴트
            </div>
            <div className="space-y-2 max-w-2xl">
              <span className="text-[10px] font-bold text-slate-400 ml-1 uppercase tracking-wider block">
                Question 01 • 필수
              </span>
              <div className="bg-slate-100 rounded-2xl rounded-tl-none p-4 text-slate-800 text-sm leading-relaxed border border-slate-200/80">
                안녕하세요, 새일센터 취업 컨설턴트입니다. 냉철하지만 도움이 되는 첨삭을 위해 먼저 여쭤보겠습니다. 지원하고자 하는 구체적인 직무명을 알려주세요. (예: 사무행정, 요양보호, IT 기초사무, 영업관리 등)
              </div>
              {userInputs.jobTitle && (
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] font-bold text-emerald-600 mr-1 uppercase tracking-wider">
                    구직자 답변
                  </span>
                  <div className="bg-emerald-600 text-white rounded-2xl rounded-tr-none px-4 py-2.5 text-sm font-semibold shadow-sm">
                    {userInputs.jobTitle}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Step 2 Question */}
          {currentStep >= 2 && (
            <div className="flex items-start gap-3 pt-2">
              <div className="w-8 h-8 rounded-lg bg-slate-900 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 border border-slate-800">
                컨설턴트
              </div>
              <div className="space-y-2 max-w-2xl">
                <span className="text-[10px] font-bold text-slate-400 ml-1 uppercase tracking-wider block">
                  Question 02 • 필수
                </span>
                <div className="bg-slate-100 rounded-2xl rounded-tl-none p-4 text-slate-800 text-sm leading-relaxed border border-slate-200/80">
                  감사합니다. 경력단절 기간이 얼마나 되시는지, 그리고 그 기간 동안 하셨던 주요 활동(육아, 돌봄, 자기계발, 직업훈련, 소규모 경제활동 등)이 있다면 알려주세요. 없으시면 '없음'이라고 답해주셔도 됩니다(경험리스트 파일이 있으면 업로드하셔도 됩니다).
                </div>
                {userInputs.careerBreakInfo && currentStep > 2 && (
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] font-bold text-emerald-600 mr-1 uppercase tracking-wider">
                      구직자 답변
                    </span>
                    <div className="bg-emerald-600 text-white rounded-2xl rounded-tr-none px-4 py-2.5 text-sm font-semibold shadow-sm">
                      {userInputs.careerBreakInfo}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3 Question */}
          {currentStep >= 3 && (
            <div className="flex items-start gap-3 pt-2">
              <div className="w-8 h-8 rounded-lg bg-slate-900 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 border border-slate-800">
                컨설턴트
              </div>
              <div className="space-y-2 max-w-2xl">
                <span className="text-[10px] font-bold text-slate-400 ml-1 uppercase tracking-wider block">
                  Question 03 • 필수
                </span>
                <div className="bg-slate-100 rounded-2xl rounded-tl-none p-4 text-slate-800 text-sm leading-relaxed border border-slate-200/80">
                  좋습니다. 이제 피드백을 받고 싶은 자기소개서 내용(전체 또는 특정 문항)을 붙여넣어 주세요.
                </div>
                {userInputs.draftText && currentStep > 3 && (
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] font-bold text-emerald-600 mr-1 uppercase tracking-wider">
                      구직자 답변
                    </span>
                    <div className="bg-emerald-600 text-white rounded-2xl rounded-tr-none p-4 text-sm font-medium whitespace-pre-wrap max-w-xl shadow-sm leading-relaxed">
                      {userInputs.draftText}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4 Question */}
          {currentStep >= 4 && (
            <div className="flex items-start gap-3 pt-2">
              <div className="w-8 h-8 rounded-lg bg-slate-900 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 border border-slate-800">
                컨설턴트
              </div>
              <div className="space-y-2 max-w-2xl">
                <span className="text-[10px] font-bold text-slate-400 ml-1 uppercase tracking-wider block">
                  Question 04 • 선택
                </span>
                <div className="bg-slate-100 rounded-2xl rounded-tl-none p-4 text-slate-800 text-sm leading-relaxed border border-slate-200/80">
                  마지막으로, 지원하시는 기업의 명칭이나 업종을 알려주시면 해당 기업 인재상에 맞춘 첨삭이 가능합니다. 없으시면 '없음'이라고 답해주셔도 됩니다.
                </div>
                {userInputs.targetCompany && currentStep > 4 && (
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] font-bold text-emerald-600 mr-1 uppercase tracking-wider">
                      구직자 답변
                    </span>
                    <div className="bg-emerald-600 text-white rounded-2xl rounded-tr-none px-4 py-2.5 text-sm font-semibold shadow-sm">
                      {userInputs.targetCompany}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Report Generating Loading State */}
          {isGeneratingReport && (
            <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-950 animate-pulse shadow-sm">
              <RefreshCw className="w-5 h-5 animate-spin text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold text-sm">
                  김현정 수석 컨설턴트가 5단계 전문가 첨삭 리포트를 작성 중입니다...
                </p>
                <p className="text-xs text-emerald-800 mt-0.5">
                  직무 역량 가시화, 경력단절 브릿지 문장 재구성, STAR 기반 문장 심폐소생술, Secret Tip 생성 중
                </p>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Chips & Helper Tools */}
        {currentStep < 5 && !isGeneratingReport && (
          <div className="bg-white border-t border-slate-200 p-3 sm:p-4 space-y-3">
            {/* Step-specific suggestion chips */}
            {currentStep === 1 && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-semibold text-slate-500 mr-1">추천 직무:</span>
                {STEP_1_SUGGESTIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleSend(item)}
                    className="text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 px-2.5 py-1 rounded-full transition-all cursor-pointer font-medium"
                  >
                    + {item}
                  </button>
                ))}
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-slate-500 block">자주 쓰이는 공백기 예시:</span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {STEP_2_SUGGESTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleSend(item)}
                      className="text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 px-2.5 py-1 rounded-full transition-all cursor-pointer text-left font-medium"
                    >
                      + {item}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleSend('없음')}
                    className="text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 px-2.5 py-1 rounded-full font-bold cursor-pointer"
                  >
                    없음 / 패스
                  </button>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>※ 초안 문항 전체 또는 특정 문단을 그대로 복사해 붙여넣으세요.</span>
                <label className="cursor-pointer inline-flex items-center gap-1 text-emerald-700 font-bold hover:underline">
                  <Upload className="w-3.5 h-3.5" />
                  <span>텍스트 파일 업로드</span>
                  <input
                    type="file"
                    accept=".txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}

            {currentStep === 4 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSend('없음')}
                  className="text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer"
                >
                  없음 / 지정 안함 (바로 리포트 작성)
                </button>
                <span className="text-xs text-slate-500">
                  특정 기업명이나 업종을 적으시면 맞춤형 첨삭 정확도가 올라갑니다.
                </span>
              </div>
            )}

            {fileError && (
              <div className="text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{fileError}</span>
              </div>
            )}

            {/* Input Form */}
            <div className="flex items-end gap-2">
              <div className="relative flex-1">
                {currentStep === 3 ? (
                  <textarea
                    rows={4}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="자기소개서 초안 내용을 입력하거나 붙여넣어 주세요 (예: 저는 오랜 공백기가 있지만 다시 일하고 싶어서...)"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder:text-slate-400 resize-y"
                  />
                ) : (
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                    placeholder={
                      currentStep === 1
                        ? '지원 직무를 입력하세요 (예: 사무행정, 요양보호, IT 기초사무)'
                        : currentStep === 2
                        ? '경력단절 기간 및 활동을 입력하세요 (예: 5년 자녀 양육 및 컴활 2급 취득)'
                        : '지원 기업명 또는 업종을 입력하세요 (예: 중소기업 사무지원팀, 노인복지관)'
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder:text-slate-400"
                  />
                )}
              </div>

              <button
                type="button"
                onClick={() => handleSend()}
                disabled={!inputText.trim() && currentStep !== 4 && currentStep !== 2}
                className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-300 text-white font-bold px-5 py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm shrink-0 cursor-pointer"
              >
                <span>{currentStep === 4 ? '리포트 생성' : '다음'}</span>
                {currentStep === 4 ? (
                  <Sparkles className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

