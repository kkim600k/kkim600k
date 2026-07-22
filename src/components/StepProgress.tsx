import React from 'react';
import { StepNumber } from '../types';
import { Check, User, Calendar, FileText, Building2, Award } from 'lucide-react';

interface StepProgressProps {
  currentStep: StepNumber;
  onStepClick?: (step: StepNumber) => void;
}

export const StepProgress: React.FC<StepProgressProps> = ({ currentStep, onStepClick }) => {
  const steps = [
    { num: 1 as StepNumber, label: '지원 직무', req: '필수', icon: User },
    { num: 2 as StepNumber, label: '경력단절 및 활동', req: '필수', icon: Calendar },
    { num: 3 as StepNumber, label: '자소서 초안', req: '필수', icon: FileText },
    { num: 4 as StepNumber, label: '타겟 기업', req: '선택', icon: Building2 },
    { num: 5 as StepNumber, label: '전문가 리포트', req: '결과', icon: Award },
  ];

  return (
    <div className="bg-slate-900 border-b border-slate-800 py-2.5 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between">
          {steps.map((step, idx) => {
            const isDone = currentStep > step.num;
            const isCurrent = currentStep === step.num;
            const Icon = step.icon;

            return (
              <React.Fragment key={step.num}>
                {/* Step Item */}
                <div
                  className={`flex flex-col items-center gap-1 cursor-pointer group ${
                    isCurrent
                      ? 'text-emerald-400 font-bold'
                      : isDone
                      ? 'text-slate-200 font-medium'
                      : 'text-slate-500'
                  }`}
                  onClick={() => isDone && onStepClick && onStepClick(step.num)}
                >
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-xs font-semibold transition-all ${
                      isDone
                        ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30'
                        : isCurrent
                        ? 'bg-emerald-500 text-slate-950 font-black shadow-sm ring-2 ring-emerald-400/50'
                        : 'bg-slate-950 text-slate-600 border border-slate-800'
                    }`}
                  >
                    {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : <Icon className="w-3.5 h-3.5" />}
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] sm:text-[11px] block leading-tight font-medium">
                      {step.label}
                    </span>
                    <span
                      className={`text-[9px] font-bold leading-none block mt-0.5 tracking-wider uppercase ${
                        step.req === '필수'
                          ? 'text-emerald-400'
                          : step.req === '결과'
                          ? 'text-purple-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {step.req}
                    </span>
                  </div>
                </div>

                {/* Connecting Line */}
                {idx < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-1 sm:mx-2 transition-colors ${
                      currentStep > idx + 1 ? 'bg-emerald-500/60' : 'bg-slate-800'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

