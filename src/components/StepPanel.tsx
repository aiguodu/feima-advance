import { motion } from "motion/react";
import { StepData } from "../data/steps";
import { cn } from "../lib/utils";

interface StepPanelProps {
  step: number;
  steps: StepData[];
}

export default function StepPanel({ step, steps }: StepPanelProps) {
  return (
    <div className="w-full h-full flex flex-col p-6 overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-mono">
            步骤 {step + 1}/{steps.length}
          </span>
          逻辑推导
        </h2>
      </div>

      <div className="flex-1 flex flex-col gap-4 relative">
        {/* Timeline line */}
        <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-slate-200" />

        {steps.map((s, index) => {
          const isActive = index === step;
          const isPast = index < step;

          return (
            <motion.div 
              key={index}
              className={cn(
                "relative pl-12 pr-4 py-3 rounded-xl transition-colors duration-300",
                isActive ? "bg-white shadow-sm border border-slate-200" : "opacity-50",
                isPast && !isActive && "opacity-70"
              )}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: isActive || isPast ? (isActive ? 1 : 0.7) : 0.3, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Timeline dot */}
              <div className={cn(
                "absolute left-3 top-4 w-10 h-10 -ml-5 rounded-full flex items-center justify-center border-4 border-slate-50 z-10 transition-colors duration-300",
                isActive ? "bg-blue-500 text-white" : (isPast ? "bg-slate-300 text-slate-500" : "bg-slate-200 text-slate-400")
              )}>
                {s.icon}
              </div>

              <h3 className={cn(
                "font-semibold text-lg mb-1",
                isActive ? "text-slate-900" : "text-slate-600"
              )}>
                {s.title}
              </h3>
              
              <p className="text-slate-600 text-sm mb-3">
                {s.desc}
              </p>

              {isActive && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="overflow-hidden"
                >
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-sm text-slate-700 font-serif leading-relaxed">
                    {s.detail}
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
