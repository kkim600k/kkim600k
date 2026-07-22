import React from 'react';
import { SavedReport } from '../types';
import { History, X, Trash2, ArrowRight, Award } from 'lucide-react';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: SavedReport[];
  onSelectReport: (report: SavedReport) => void;
  onClearHistory: () => void;
  onDeleteSingle: (id: string) => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  onClose,
  history,
  onSelectReport,
  onClearHistory,
  onDeleteSingle,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-800 text-emerald-400 flex items-center justify-center font-bold border border-slate-700">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">저장된 첨삭 이력</h3>
              <p className="text-xs text-slate-400">
                이전에 진행된 새일센터 첨삭 리포트 목록 ({history.length}건)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3 bg-slate-50/50">
          {history.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-2">
              <Award className="w-10 h-10 mx-auto text-slate-300" />
              <p className="text-sm font-semibold text-slate-600">저장된 첨삭 리포트가 없습니다.</p>
              <p className="text-xs text-slate-400">
                자소서 클리닉을 진행하신 후 '상담 종료 및 저장' 버튼을 누르면 이곳에 보관됩니다.
              </p>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="bg-white hover:bg-emerald-50/40 border border-slate-200 hover:border-emerald-300 rounded-xl p-4 transition-all flex items-start justify-between gap-4 group shadow-2xs"
              >
                <div
                  className="flex-1 cursor-pointer"
                  onClick={() => {
                    onSelectReport(item);
                    onClose();
                  }}
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      {item.inputs.jobTitle}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {item.createdAt}
                    </span>
                    <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      등급: {item.report.overallEvaluation.grade}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mt-2 line-clamp-1 group-hover:text-emerald-700 transition-colors">
                    "{item.report.overallEvaluation.oneLiner}"
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                    공백기: {item.inputs.careerBreakInfo || '없음'}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectReport(item);
                      onClose();
                    }}
                    className="p-2 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <span>열기</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteSingle(item.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    title="삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-slate-200 bg-white flex items-center justify-between">
            <button
              type="button"
              onClick={onClearHistory}
              className="text-xs text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>전체 이력 삭제</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors"
            >
              닫기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

