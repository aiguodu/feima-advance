import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

interface GeometrySVGProps {
  step: number;
}

export default function GeometrySVG({ step }: GeometrySVGProps) {
  // Coordinates
  const C = { x: 0, y: 0 };
  const B = { x: 120, y: 0 };
  const A = { x: 60, y: -103.92 };
  
  // General P for showing the zigzag path
  const P = { x: 40, y: -20 };
  const P_prime = { x: -20, y: -40 };
  const A_prime = { x: -103.92, y: -60 };

  // Helper to format points for SVG polygon
  const pts = (...points: {x: number, y: number}[]) => 
    points.map(p => `${p.x},${p.y}`).join(" ");

  return (
    <div className="w-full h-full flex items-start justify-center pt-8 pb-24 relative overflow-hidden">
      <svg 
        viewBox="-150 -150 320 240" 
        className="w-full h-full max-w-full max-h-full drop-shadow-sm"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Base Triangle ABC */}
        <polygon 
          points={pts(A, B, C)} 
          fill="transparent" 
          stroke="#334155" 
          strokeWidth="2" 
          strokeLinejoin="round"
        />
        
        {/* Labels for ABC */}
        <text x={A.x} y={A.y - 8} textAnchor="middle" className="text-[10px] font-serif fill-slate-700">A</text>
        <text x={B.x + 8} y={B.y + 4} textAnchor="start" className="text-[10px] font-serif fill-slate-700">B</text>
        <text x={C.x - 4} y={C.y + 12} textAnchor="end" className="text-[10px] font-serif fill-slate-700">C</text>

        {/* Step 0 & 1: Show P and PA, PB, PC */}
        <AnimatePresence>
          {step >= 0 && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <line x1={P.x} y1={P.y} x2={A.x} y2={A.y} stroke="#3b82f6" strokeWidth="1.5" />
              <line x1={P.x} y1={P.y} x2={B.x} y2={B.y} stroke="#3b82f6" strokeWidth="1.5" />
              <line x1={P.x} y1={P.y} x2={C.x} y2={C.y} stroke="#3b82f6" strokeWidth="1.5" />
              <circle cx={P.x} cy={P.y} r="2" fill="#3b82f6" />
              <text x={P.x + 6} y={P.y + 4} className="text-[8px] font-serif fill-blue-600">P</text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Step 1: Highlight coefficients */}
        <AnimatePresence>
          {step === 1 && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <text x={(P.x+A.x)/2 - 8} y={(P.y+A.y)/2} className="text-[8px] font-mono fill-blue-500 font-bold">1</text>
              <text x={(P.x+B.x)/2} y={(P.y+B.y)/2 - 4} className="text-[8px] font-mono fill-blue-500 font-bold">1</text>
              <text x={(P.x+C.x)/2 - 8} y={(P.y+C.y)/2 + 8} className="text-[8px] font-mono fill-blue-500 font-bold">√2</text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Step 2: Rotation Animation (A'P'C) */}
        <AnimatePresence>
          {step >= 2 && (
            <motion.g>
              {/* Highlight original APC */}
              <motion.polygon 
                points={pts(A, P, C)} 
                fill="rgba(59, 130, 246, 0.1)" 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
              
              {/* Rotated triangle A'P'C */}
              <motion.polygon 
                points={pts(A_prime, P_prime, C)} 
                fill="rgba(16, 185, 129, 0.1)"
                stroke="#10b981"
                strokeWidth="1.5"
                strokeDasharray="4 2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              {/* Rotation Arcs */}
              {step === 2 && (
                <motion.path 
                  d={`M ${A.x} ${A.y} A 120 120 0 0 0 ${A_prime.x} ${A_prime.y}`}
                  fill="transparent"
                  stroke="#94a3b8"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                  markerEnd="url(#arrow)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5 }}
                />
              )}

              <circle cx={A_prime.x} cy={A_prime.y} r="2" fill="#10b981" />
              <text x={A_prime.x - 10} y={A_prime.y - 4} className="text-[8px] font-serif fill-emerald-700">A'</text>
              
              <circle cx={P_prime.x} cy={P_prime.y} r="2" fill="#10b981" />
              <text x={P_prime.x - 10} y={P_prime.y + 4} className="text-[8px] font-serif fill-emerald-700">P'</text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Step 3: Isosceles Right Triangle PCP' */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.g>
              <motion.polygon 
                points={pts(P, C, P_prime)} 
                fill="rgba(239, 68, 68, 0.1)" 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              />
              <motion.line 
                x1={P.x} y1={P.y} x2={P_prime.x} y2={P_prime.y} 
                stroke="#ef4444" 
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8 }}
              />
              {/* Right angle symbol at C */}
              <motion.path 
                d={`M ${C.x + 6} ${C.y - 3} L ${C.x + 3} ${C.y - 9} L ${C.x - 3} ${C.y - 6}`}
                fill="transparent"
                stroke="#ef4444"
                strokeWidth="1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Step 4: Highlight Path B -> P -> P' -> A' */}
        <AnimatePresence>
          {step >= 4 && (
            <motion.polyline
              points={pts(B, P, P_prime, A_prime)}
              fill="transparent"
              stroke="#a855f7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          )}
        </AnimatePresence>

        {/* Step 5: Straight Line Minimum */}
        <AnimatePresence>
          {step >= 5 && (
            <motion.line
              x1={B.x} y1={B.y} x2={A_prime.x} y2={A_prime.y}
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="6 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1 }}
            />
          )}
        </AnimatePresence>

      </svg>
    </div>
  );
}
