import React from 'react';
import { Check } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  labels?: string[];
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ 
  currentStep, 
  totalSteps,
  labels = []
}) => {
  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between">
        {Array.from({ length: totalSteps }, (_, i) => {
          const stepNum = i + 1;
          const isCompleted = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;
          
          return (
            <React.Fragment key={stepNum}>
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm
                    transition-all duration-300
                    ${isCompleted 
                      ? 'bg-green-500 text-white' 
                      : isCurrent 
                        ? 'bg-[#0073bc] text-white ring-4 ring-[#0073bc]/20' 
                        : 'bg-slate-200 text-slate-500'}
                  `}
                >
                  {isCompleted ? <Check className="w-5 h-5" /> : stepNum}
                </div>
                {labels[i] && (
                  <span className={`
                    mt-2 text-xs font-medium text-center max-w-[80px]
                    ${isCurrent ? 'text-[#0073bc]' : 'text-slate-500'}
                  `}>
                    {labels[i]}
                  </span>
                )}
              </div>
              
              {/* Connector Line */}
              {stepNum < totalSteps && (
                <div className="flex-1 mx-2">
                  <div 
                    className={`
                      h-1 rounded-full transition-all duration-300
                      ${stepNum < currentStep ? 'bg-green-500' : 'bg-slate-200'}
                    `}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default StepIndicator;
