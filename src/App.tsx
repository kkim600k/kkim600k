import React, { useState, useEffect } from 'react';
import { StepNumber, UserInputs, EvaluationReport, SavedReport } from './types';
import { SAMPLE_CASES, SampleCase } from './data/samples';
import { Header } from './components/Header';
import { StepProgress } from './components/StepProgress';
import { ConsultChat } from './components/ConsultChat';
import { ReportView } from './components/ReportView';
import { HistoryModal } from './components/HistoryModal';
import { PresetSelector } from './components/PresetSelector';
import { ApiKeyAuthModal } from './components/ApiKeyAuthModal';
import { AlertCircle, Key, Lock, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

export default function App() {
  const [currentStep, setCurrentStep] = useState<StepNumber>(1);
  const [userInputs, setUserInputs] = useState<UserInputs>({
    jobTitle: '',
    careerBreakInfo: '',
    draftText: '',
    targetCompany: '',
  });

  const [report, setReport] = useState<EvaluationReport | null>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [savedReports, setSavedReports] = useState<SavedReport[]>([]);
  const [isSavedCurrent, setIsSavedCurrent] = useState(false);

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSamplesOpen, setIsSamplesOpen] = useState(false);

  // Gemini API Key Auth States
  const [apiKey, setApiKey] = useState<string>('');
  const [maskedApiKey, setMaskedApiKey] = useState<string>('');
  const [isApproved, setIsApproved] = useState<boolean>(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState<boolean>(false);

  // Load saved reports & API Key status from localStorage
  useEffect(() => {
    try {
      const storedReports = localStorage.getItem('saeil_reports_history');
      if (storedReports) {
        setSavedReports(JSON.parse(storedReports));
      }

      const storedApiKey = localStorage.getItem('saeil_gemini_api_key');
      const storedMasked = localStorage.getItem('saeil_gemini_masked_key');
      const storedApproved = localStorage.getItem('saeil_gemini_approved');

      if (storedApiKey && storedApproved === 'true') {
        setApiKey(storedApiKey);
        setMaskedApiKey(storedMasked || 'Key Approved');
        setIsApproved(true);
      } else {
        setIsApproved(false);
        setIsApiKeyModalOpen(true);
      }
    } catch (e) {
      console.error('Failed to load storage items:', e);
    }
  }, []);

  const handleApiKeyApproved = (approvedKey: string, maskedKey: string) => {
    setApiKey(approvedKey);
    setMaskedApiKey(maskedKey);
    setIsApproved(true);
    setIsApiKeyModalOpen(false);

    try {
      localStorage.setItem('saeil_gemini_api_key', approvedKey);
      localStorage.setItem('saeil_gemini_masked_key', maskedKey);
      localStorage.setItem('saeil_gemini_approved', 'true');
    } catch (e) {
      console.error('Failed to store API Key in localStorage:', e);
    }
  };

  // Save history to localStorage
  const saveReportsToStorage = (newHistory: SavedReport[]) => {
    try {
      setSavedReports(newHistory);
      localStorage.setItem('saeil_reports_history', JSON.stringify(newHistory));
    } catch (e) {
      console.error('Failed to save history:', e);
    }
  };

  const handleInputChange = (key: keyof UserInputs, value: string) => {
    setUserInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleAdvanceStep = (nextStep: StepNumber) => {
    if (!isApproved) {
      setIsApiKeyModalOpen(true);
      return;
    }
    setCurrentStep(nextStep);
  };

  const handleGenerateReport = async () => {
    if (!isApproved) {
      setIsApiKeyModalOpen(true);
      return;
    }

    setIsGeneratingReport(true);
    setError(null);
    setIsSavedCurrent(false);

    try {
      const res = await fetch('/api/consult/report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-gemini-api-key': apiKey,
        },
        body: JSON.stringify(userInputs),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || '첨삭 리포트 생성 실패');
      }

      setReport(data.report);
      setCurrentStep(5);
    } catch (err: any) {
      console.error('Error generating report:', err);
      setError(err.message || '서버 응답 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setUserInputs({
      jobTitle: '',
      careerBreakInfo: '',
      draftText: '',
      targetCompany: '',
    });
    setReport(null);
    setError(null);
    setIsSavedCurrent(false);
  };

  const handleLoadSample = (sample: SampleCase) => {
    if (!isApproved) {
      setIsApiKeyModalOpen(true);
      return;
    }

    setUserInputs(sample.inputs);
    setError(null);
    setIsSavedCurrent(false);
    setIsGeneratingReport(true);
    setCurrentStep(5);

    fetch('/api/consult/report', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-gemini-api-key': apiKey,
      },
      body: JSON.stringify(sample.inputs),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.report) {
          setReport(data.report);
        } else {
          setError(data.error || '샘플 데이터 리포트 생성에 실패했습니다.');
          setCurrentStep(1);
        }
      })
      .catch((err) => {
        console.error('Sample report generation error:', err);
        setError('리포트 생성 중 오류가 발생했습니다.');
        setCurrentStep(1);
      })
      .finally(() => {
        setIsGeneratingReport(false);
      });
  };

  const handleSaveReport = () => {
    if (!report) return;

    const newSavedItem: SavedReport = {
      id: Date.now().toString(),
      createdAt: new Date().toLocaleString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      inputs: userInputs,
      report,
    };

    const updated = [newSavedItem, ...savedReports];
    saveReportsToStorage(updated);
    setIsSavedCurrent(true);
  };

  const handleDeleteSingleHistory = (id: string) => {
    const updated = savedReports.filter((item) => item.id !== id);
    saveReportsToStorage(updated);
  };

  const handleClearHistory = () => {
    if (window.confirm('모든 저장된 첨삭 이력을 삭제하시겠습니까?')) {
      saveReportsToStorage([]);
    }
  };

  const handleSelectHistoryReport = (savedItem: SavedReport) => {
    setUserInputs(savedItem.inputs);
    setReport(savedItem.report);
    setCurrentStep(5);
    setIsSavedCurrent(true);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans relative overflow-x-hidden">
      {/* Top Navigation Header */}
      <Header
        onOpenHistory={() => (isApproved ? setIsHistoryOpen(true) : setIsApiKeyModalOpen(true))}
        onReset={handleReset}
        onOpenSamples={() => (isApproved ? setIsSamplesOpen(true) : setIsApiKeyModalOpen(true))}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        savedCount={savedReports.length}
        isApproved={isApproved}
        maskedApiKey={maskedApiKey}
      />

      {/* Step Progress Bar */}
      <StepProgress
        currentStep={currentStep}
        onStepClick={(step) => {
          if (!isApproved) {
            setIsApiKeyModalOpen(true);
            return;
          }
          if (step < currentStep || (step === 5 && report)) {
            setCurrentStep(step);
          }
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 py-6 relative">
        {/* Unapproved Gate Lock Cover when not approved */}
        {!isApproved ? (
          <div className="max-w-4xl mx-auto px-4 py-12 text-center space-y-6">
            <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute -right-12 -top-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Lock className="w-8 h-8" />
              </div>

              <div className="space-y-2 max-w-xl mx-auto">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">
                  Gemini API Access Gate
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Gemini API Key 승인이 필요합니다
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed pt-1">
                  새일센터 20년 경력 수석 자소서 첨삭 에디터를 이용하려면 먼저 Gemini API Key를 입력하고 승인받아야 합니다. 승인 완료 후 모든 메뉴와 5단계 첨삭 서비스가 활성화됩니다.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsApiKeyModalOpen(true)}
                  className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-emerald-900/40 inline-flex items-center gap-2 cursor-pointer"
                >
                  <Key className="w-4 h-4" />
                  <span>Gemini API Key 입력 및 승인받기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-slate-800/80 text-left text-xs">
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-emerald-400 font-bold mb-0.5">01. 무료 발급</div>
                  <div className="text-slate-400">Google AI Studio에서 구글 계정으로 빠르게 무료 발급 가능합니다.</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-emerald-400 font-bold mb-0.5">02. 실시간 검증</div>
                  <div className="text-slate-400">입력 후 [승인받기] 버튼을 누르면 API 작동을 검증합니다.</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-emerald-400 font-bold mb-0.5">03. 전체 기능 잠금해제</div>
                  <div className="text-slate-400">승인 즉시 5단계 맞춤 자소서 클리닉을 포함한 모든 메뉴를 사용할 수 있습니다.</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Global Error Banner */}
            {error && (
              <div className="max-w-4xl mx-auto px-4 mb-4">
                <div className="bg-rose-950/80 border border-rose-800 text-rose-200 p-4 rounded-2xl flex items-start justify-between gap-3 shadow-md">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-sm text-rose-100">리포트 생성 중 오류 발생</h4>
                      <p className="text-xs text-rose-300 mt-0.5">{error}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setError(null)}
                    className="text-xs font-semibold text-rose-400 hover:text-rose-200 hover:underline shrink-0 cursor-pointer"
                  >
                    닫기
                  </button>
                </div>
              </div>
            )}

            {/* View Switcher: Step 1~4 Chat vs Step 5 Report */}
            {currentStep < 5 || (currentStep === 5 && isGeneratingReport && !report) ? (
              <ConsultChat
                currentStep={currentStep}
                userInputs={userInputs}
                onInputChange={handleInputChange}
                onAdvanceStep={handleAdvanceStep}
                onSubmitReport={handleGenerateReport}
                isGeneratingReport={isGeneratingReport}
                onLoadSample={handleLoadSample}
              />
            ) : report ? (
              <ReportView
                report={report}
                inputs={userInputs}
                onReset={handleReset}
                onSaveReport={handleSaveReport}
                isSaved={isSavedCurrent}
              />
            ) : null}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800/80 py-4 text-center text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-medium text-slate-300">
            © 여성새로일하기센터(새일센터) AI 취업 컨설팅 시스템
          </span>
          <span className="text-slate-500 text-[11px]">
            본 시스템은 경력단절 여성의 직무 역량 재구성을 위해 설계된 수석 자소서 클리닉 서비스입니다.
          </span>
        </div>
      </footer>

      {/* Api Key Auth Modal */}
      <ApiKeyAuthModal
        isOpen={isApiKeyModalOpen}
        onApproved={handleApiKeyApproved}
        currentMaskedKey={maskedApiKey}
        onClose={() => setIsApiKeyModalOpen(false)}
        canClose={isApproved}
      />

      {/* History Drawer Modal */}
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={savedReports}
        onSelectReport={handleSelectHistoryReport}
        onClearHistory={handleClearHistory}
        onDeleteSingle={handleDeleteSingleHistory}
      />

      {/* Preset Selector Modal */}
      <PresetSelector
        isOpen={isSamplesOpen}
        onClose={() => setIsSamplesOpen(false)}
        onSelectSample={handleLoadSample}
      />
    </div>
  );
}

