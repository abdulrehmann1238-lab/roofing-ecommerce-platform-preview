import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Property', path: '/start' },
  { id: 2, label: 'Assessment', path: '/assessment' },
  { id: 3, label: 'Customize', path: '/configure' },
  { id: 4, label: 'Visualize', path: '/visualizer' },
  { id: 5, label: 'Review', path: '/cart' },
  { id: 6, label: 'Checkout', path: '/checkout' },
];

interface JourneyProgressProps {
  currentStep: number;
}

export function JourneyProgress({ currentStep }: JourneyProgressProps) {
  return (
    <div className="border-b border-[#E6E3DC] bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between overflow-x-auto">
          {STEPS.map((step, idx) => {
            const isCompleted = step.id < currentStep;
            const isCurrent = step.id === currentStep;
            return (
              <div key={step.id} className="flex items-center">
                <Link
                  to={step.path}
                  className="group flex items-center gap-2 whitespace-nowrap text-xs font-medium transition-colors"
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-semibold transition-colors ${
                      isCompleted
                        ? 'border-[#26352F] bg-[#26352F] text-[#F7F6F2]'
                        : isCurrent
                          ? 'border-[#A77C55] bg-[#A77C55]/10 text-[#26352F]'
                          : 'border-[#E6E3DC] bg-[#F7F6F2] text-[#777A74]'
                    }`}
                  >
                    {isCompleted ? <Check className="h-3.5 w-3.5" /> : step.id}
                  </span>
                  <span
                    className={`${
                      isCurrent
                        ? 'font-semibold text-[#282B29]'
                        : isCompleted
                          ? 'text-[#26352F] group-hover:text-[#A77C55]'
                          : 'text-[#777A74]'
                    }`}
                  >
                    {step.label}
                  </span>
                </Link>
                {idx < STEPS.length - 1 && (
                  <div className="mx-3 hidden h-px w-8 bg-[#E6E3DC] sm:block lg:w-14" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
