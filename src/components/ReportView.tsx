import React, { useState } from 'react';
import { EvaluationReport, UserInputs } from '../types';
import {
  Award,
  AlertTriangle,
  GitCommit,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Copy,
  Check,
  Printer,
  RotateCcw,
  Sparkles,
  FileText,
  Share2,
  Building2,
  User,
  Calendar,
} from 'lucide-react';

interface ReportViewProps {
  report: EvaluationReport;
  inputs: UserInputs;
  onReset: () => void;
  onSaveReport: () => void;
  isSaved: boolean;
}

export const ReportView: React.FC<ReportViewProps> = ({
  report,
  inputs,
  onReset,
  onSaveReport,
  isSaved,
}) => {
  const [activeTab, setActiveTab] = useState<'report' | 'draft'>('report');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const getFormattedFullReportText = () => {
    return `## [전문가 첨삭 리포트]
지원 직무: ${inputs.jobTitle}

1. 종합 평가
- 등급: ${report.overallEvaluation.grade}
- 한 줄 평: "${report.overallEvaluation.oneLiner}"
- 상세 평가: ${report.overallEvaluation.summary}

2. ⚡ 치명적 약점 TOP 3
${report.topWeaknesses.map((w, idx) => `${idx + 1}. ${w.title}: ${w.analysis}`).join('\n')}

3. 🌉 경력단절 브릿지 전략
- 공백기 활동: "${report.careerBreakStrategy.gapActivity}"
- [재구성 제안]: "${report.careerBreakStrategy.reframingProposal}" (연결 포인트: ${report.careerBreakStrategy.transferableCompetency})

4. ✍ 문장 심폐소생술 (Before & After)
${report.sentenceResuscitation
  .map(
    (s, idx) =>
      `(${idx + 1}) BEFORE: "${s.worstSentence}"\n    AFTER: "${s.improvedSentence}" (수정 포인트: ${s.fixPoint})`
  )
  .join('\n\n')}

5. 인사담당자의 Secret Tip
${report.hrSecretTip.content}
추천 새일센터 프로그램: ${report.hrSecretTip.recommendedPrograms.join(', ')}

---
[완성형 재작성 자소서 전문]
${report.completeRevisedDraft}
`;
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5 print:p-0 print:max-w-none">
      {/* Top Banner & Control Bar */}
      <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-4 sm:p-5 shadow-md flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">
              [전문가 첨삭 리포트]
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline">
              새일센터 20년 경력 수석 컨설턴트 검수 완료
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white mt-1">
            {inputs.jobTitle} 지원자 맞춤형 자소서 클리닉
          </h2>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onSaveReport}
            disabled={isSaved}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              isSaved
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{isSaved ? '저장 완료' : '상담 종료 및 저장'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(getFormattedFullReportText(), 'fullReport')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold border border-slate-700 transition-all cursor-pointer"
          >
            {copiedSection === 'fullReport' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>복사됨</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>전체 복사</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold border border-slate-700 transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>인쇄 / PDF</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>새 첨삭 요청</span>
          </button>
        </div>
      </div>

      {/* Applicant Summary Card */}
      <div className="bg-slate-900/60 border border-slate-800 text-white rounded-xl p-4 shadow-2xs space-y-2">
        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          Consultant Profile & Target Info
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="bg-slate-900/90 rounded-lg p-2.5 border border-slate-800 flex items-center gap-2.5">
            <User className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <div className="text-slate-400 text-[10px]">지원 직무</div>
              <div className="text-xs font-bold text-slate-200">{inputs.jobTitle}</div>
            </div>
          </div>
          <div className="bg-slate-900/90 rounded-lg p-2.5 border border-slate-800 flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <div className="text-slate-400 text-[10px]">경력단절 및 활동</div>
              <div className="text-xs font-bold text-slate-200 line-clamp-1">{inputs.careerBreakInfo || '없음'}</div>
            </div>
          </div>
          <div className="bg-slate-900/90 rounded-lg p-2.5 border border-slate-800 flex items-center gap-2.5">
            <Building2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <div className="text-slate-400 text-[10px]">타겟 기업</div>
              <div className="text-xs font-bold text-slate-200">{inputs.targetCompany || '미지정'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs View */}
      <div className="flex border-b border-slate-200 print:hidden">
        <button
          type="button"
          onClick={() => setActiveTab('report')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'report'
              ? 'border-emerald-600 text-emerald-700 bg-emerald-50/50'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>전문가 첨삭 리포트 (5단계)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('draft')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'draft'
              ? 'border-emerald-600 text-emerald-700 bg-emerald-50/50'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>완성형 재작성 자소서 전문</span>
        </button>
      </div>

      {activeTab === 'report' ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-6">
          {/* 1. 종합 평가 - High Density Card */}
          <div className="p-4 rounded-xl border border-rose-100 bg-rose-50/30">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-[11px] font-bold text-rose-600 uppercase tracking-wider mb-1">
                  1. 종합 평가
                </h3>
                <p className="text-sm font-bold text-slate-900 leading-snug">
                  "{report.overallEvaluation.oneLiner}"
                </p>
              </div>
              <div className="w-12 h-12 rounded-full border-4 border-rose-500 flex items-center justify-center text-rose-600 font-black text-xl shrink-0">
                {report.overallEvaluation.grade}
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-rose-100/80 pt-2.5 mt-2">
              {report.overallEvaluation.summary}
            </p>
          </div>

          {/* 2. ⚡ 치명적 약점 TOP 3 */}
          <div>
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="text-rose-500">⚡</span> 2. 치명적 약점 TOP 3
            </h3>
            <ul className="space-y-3">
              {report.topWeaknesses.map((item, idx) => (
                <li key={idx} className="flex gap-3 items-start">
                  <span className="text-xs font-bold text-slate-400 mt-0.5">
                    0{idx + 1}
                  </span>
                  <div className="text-xs sm:text-sm text-slate-600">
                    <strong className="text-slate-900 block font-bold mb-0.5">
                      {item.title}
                    </strong>
                    {item.analysis}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. 🌉 경력단절 브릿지 전략 */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="text-emerald-500">🌉</span> 3. 경력단절 브릿지 전략
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-2xs">
                <p className="text-[10px] text-rose-500 font-bold uppercase tracking-wider mb-1">
                  공백기 활동
                </p>
                <p className="text-xs sm:text-sm text-slate-700 font-medium">
                  "{report.careerBreakStrategy.gapActivity}"
                </p>
              </div>
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">
                    [재구성 제안]
                  </p>
                  <span className="text-[10px] bg-emerald-200/60 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                    역량: {report.careerBreakStrategy.transferableCompetency}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                  "{report.careerBreakStrategy.reframingProposal}"
                </p>
              </div>
            </div>
          </div>

          {/* 4. ✍ 문장 심폐소생술 (B/A) */}
          <div>
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="text-blue-500">✍</span> 4. 문장 심폐소생술 (B/A)
            </h3>
            <div className="border border-slate-200 rounded-lg overflow-hidden space-y-0">
              <div className="bg-slate-100 p-2 border-b border-slate-200 grid grid-cols-2 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                <span>BEFORE (Worst)</span>
                <span>AFTER (Best)</span>
              </div>
              {report.sentenceResuscitation.map((item, idx) => (
                <div key={idx} className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-3 border-b border-slate-100 last:border-b-0">
                  <div className="bg-rose-50/50 p-2.5 rounded border border-rose-100">
                    <span className="text-[10px] font-bold text-rose-500 block mb-1">초안 ({idx + 1})</span>
                    <p className="text-xs text-rose-800 line-through decoration-rose-300">
                      "{item.worstSentence}"
                    </p>
                  </div>
                  <div className="bg-emerald-50/80 p-2.5 rounded border border-emerald-200">
                    <span className="text-[10px] font-bold text-emerald-700 block mb-1">수정 제안</span>
                    <p className="text-xs font-bold text-slate-900 leading-relaxed">
                      "{item.improvedSentence}"
                    </p>
                    <span className="text-[10px] text-slate-500 mt-1 block">
                      💡 포인트: {item.fixPoint}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. 인사담당자의 Secret Tip */}
          <div className="p-4 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-200 space-y-2">
            <h3 className="text-[11px] font-bold opacity-80 uppercase tracking-wider">
              5. 인사담당자의 Secret Tip
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed font-medium">
              "{report.hrSecretTip.content}"
            </p>
            {report.hrSecretTip.recommendedPrograms && report.hrSecretTip.recommendedPrograms.length > 0 && (
              <div className="pt-2 border-t border-indigo-400/40 flex flex-wrap gap-1.5">
                {report.hrSecretTip.recommendedPrograms.map((prog, i) => (
                  <span
                    key={i}
                    className="text-[10px] bg-white/20 text-white border border-white/30 px-2 py-0.5 rounded font-semibold"
                  >
                    ✓ {prog}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Complete Revised Draft View */
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                완성형 재작성 자기소개서 전문
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                5단계 전문가 첨삭 리포트의 모든 직무 키워드 및 수치가 반영된 최종 완성본입니다.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(report.completeRevisedDraft, 'completeDraft')}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              {copiedSection === 'completeDraft' ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>복사되었습니다!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>전체 복사하기</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 font-sans text-slate-900 text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
            {report.completeRevisedDraft}
          </div>
        </div>
      )}
    </div>
  );
};

