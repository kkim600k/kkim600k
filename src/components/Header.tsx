import React from 'react';
import { Award, FileText, History, Key, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenHistory: () => void;
  onReset: () => void;
  onOpenSamples: () => void;
  onOpenApiKeyModal: () => void;
  savedCount: number;
  isApproved: boolean;
  maskedApiKey?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenHistory,
  onReset,
  onOpenSamples,
  onOpenApiKeyModal,
  savedCount,
  isApproved,
  maskedApiKey,
}) => {
  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/60 flex items-center justify-center text-emerald-400 shadow-inner">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Senior Resume Editor
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Sparkles className="w-3 h-3" /> AI 수석 컨설턴트
              </span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
              새일센터 <span className="text-emerald-400">20년 경력</span> 수석 자소서 첨삭 에디터
            </h1>
          </div>
        </div>

        {/* Quick Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* API Key Status Button */}
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
              isApproved
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                : 'bg-rose-500/20 text-rose-300 border-rose-500/40 hover:bg-rose-500/30 animate-pulse'
            }`}
          >
            {isApproved ? (
              <>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>승인완료 ({maskedApiKey || 'Key'})</span>
              </>
            ) : (
              <>
                <Key className="w-3.5 h-3.5 text-rose-400" />
                <span>API Key 승인 필요</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSamples}
            disabled={!isApproved}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-400 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 rounded-lg border border-slate-700 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>샘플 사례 적용</span>
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            disabled={!isApproved}
            className="relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 rounded-lg border border-slate-700 transition-all cursor-pointer"
          >
            <History className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">과거 히스토리</span>
            {savedCount > 0 && (
              <span className="inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-slate-900 bg-emerald-400 rounded-full">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            disabled={!isApproved}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-40 rounded-lg transition-all cursor-pointer"
            title="새 대화 시작"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">새 대화</span>
          </button>
        </div>
      </div>
    </header>
  );
};


