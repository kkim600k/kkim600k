import React, { useState } from 'react';
import { Key, ShieldCheck, ExternalLink, AlertCircle, Sparkles, CheckCircle2, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';

interface ApiKeyAuthModalProps {
  isOpen: boolean;
  onApproved: (apiKey: string, maskedKey: string) => void;
  currentMaskedKey?: string;
  onClose?: () => void;
  canClose?: boolean;
}

export const ApiKeyAuthModal: React.FC<ApiKeyAuthModalProps> = ({
  isOpen,
  onApproved,
  currentMaskedKey,
  onClose,
  canClose = false,
}) => {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleVerifyKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKey.trim()) {
      setErrorMsg('Gemini API Key를 입력해 주세요.');
      return;
    }

    setIsVerifying(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const response = await fetch('/api/auth/verify-key', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ apiKey: apiKey.trim() }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessMsg(data.message || 'Gemini API Key 승인이 완료되었습니다.');
        setTimeout(() => {
          onApproved(apiKey.trim(), data.maskedKey);
          setApiKey('');
          setSuccessMsg(null);
        }, 800);
      } else {
        setErrorMsg(data.error || 'Gemini API Key 승인에 실패했습니다. 키를 다시 확인해 주세요.');
      }
    } catch (err: any) {
      setErrorMsg('서버와 통신 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 text-white rounded-2xl max-w-lg w-full border border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-900/80 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                  Senior Editor Access
                </span>
              </div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Gemini API Key 승인 인증
              </h2>
            </div>
          </div>

          {canClose && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            >
              ✕
            </button>
          )}
        </div>

        {/* Form & Guidance Body */}
        <div className="p-6 space-y-5">
          {/* Lock Notice */}
          <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80 text-xs text-slate-300 leading-relaxed flex items-start gap-3">
            <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-white">
                본 웹앱을 사용하시려면 Gemini API Key 승인이 필요합니다.
              </p>
              <p className="mt-0.5 text-slate-400">
                승인받기 전에는 자소서 첨삭 및 리포트 생성 등 서비스 메뉴를 이용할 수 없습니다. 입력하신 키는 안전하게 사용됩니다.
              </p>
            </div>
          </div>

          {currentMaskedKey && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs flex items-center justify-between text-emerald-300">
              <span className="font-medium">현재 승인된 키: {currentMaskedKey}</span>
              <span className="text-[10px] bg-emerald-400/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                승인 상태
              </span>
            </div>
          )}

          <form onSubmit={handleVerifyKey} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-emerald-400" />
                  Gemini API Key 입력
                </span>
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-emerald-400 hover:text-emerald-300 underline font-semibold flex items-center gap-1"
                >
                  <span>키 무료 발급받기</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </label>

              <div className="relative">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="AIzaSy..."
                  disabled={isVerifying}
                  className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-3 pr-11 text-sm font-mono text-white placeholder:text-slate-600 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-200 transition-colors p-1"
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-start gap-2 animate-in fade-in">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Success Message */}
            {successMsg && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-start gap-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isVerifying || !apiKey.trim()}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-emerald-900/30 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Gemini API Key 승인 검증 중...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>API Key 승인 및 서비스 시작</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Guidelines */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2 text-[11px] text-slate-400">
            <p className="font-bold text-slate-300 flex items-center gap-1">
              <span>💡 Gemini API Key 안내 사항</span>
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-400 leading-normal">
              <li>Google AI Studio에서 구글 계정으로 로그인 후 클릭 한 번으로 무료 발급 가능합니다.</li>
              <li>키 입력 후 [승인하기]를 통해 정상 동작 여부를 확인받으셔야 다른 기능을 이용할 수 있습니다.</li>
              <li>승인된 키 정보는 사용자의 브라우저 세션/로컬에 안전하게 보관됩니다.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
