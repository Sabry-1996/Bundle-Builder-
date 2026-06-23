import { useState } from 'react';
import { StepHeader } from './StepHeader';
import { ProductCard } from './ProductCard';
import { useBundleStore } from '../../store/useBundleStore';
import type { Step } from '../../types';

export const Accordion = ({ steps }: { steps: Step[]; }) => {
  const [activeStep, setActiveStep] = useState(0);
  const items = useBundleStore(state => state.items);

  return (
    <div className="space-y-4">
      {steps.map((step, idx) => {
        const count = step.products.reduce((acc, p) => {
          const isSelected = items.some(i => i.productId === p.id && i.quantity > 0);
          return acc + (isSelected ? 1 : 0);
        }, 0);

        return (
          <div key={step.id} className={` overflow-hidden  ${activeStep === idx ? 'bg-[#EDF4FF] rounded-xl' : 'bg-white border-b'}`}>
            <StepHeader
              step={idx + 1}
              title={step.title}
              count={count}
              isOpen={activeStep === idx}
              icon={step.icon}
              onToggle={() => setActiveStep(idx === activeStep ? -1 : idx)}
            />

            <div className={`grid transition-all duration-300 ${activeStep === idx ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden bg-[#EDF4FF]">
                <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {step.products.map((p, index) => {
                    const isOddLast = step.products.length % 2 !== 0 && index === step.products.length - 1;
                    return (
                      <div key={p.id} className={isOddLast ? "md:col-span-2 flex justify-center" : ""}>
                        <div className={isOddLast ? "w-full md:w-[calc(50%-0.5rem)]" : "w-full h-full"}>
                          <ProductCard product={p} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                {idx < steps.length - 1 && (
                  <div className="p-6 flex justify-center border-t border-indigo-100">
                    <button onClick={() => setActiveStep(idx + 1)} className="px-8 py-3 border border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition w-full md:w-auto">
                      Next: {steps[idx + 1].title}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};