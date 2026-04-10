import { motion, AnimatePresence } from "motion/react";
import { Volume2, Loader2, Pause } from "lucide-react";
import { TTSStatus } from "../services/ttsService";

interface SubtitleOverlayProps {
  text: string;
  progress: number;
  status: TTSStatus;
  currentWord: string;
}

export default function SubtitleOverlay({ text, progress, status, currentWord }: SubtitleOverlayProps) {
  const isVisible = status !== 'idle';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-slate-900/70 backdrop-blur-md rounded-2xl p-4 shadow-2xl z-50 border border-white/10"
        >
          <div className="flex items-start gap-4">
            <div className="mt-1 flex-shrink-0">
              {status === 'loading' ? (
                <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
              ) : status === 'playing' ? (
                <Volume2 className="w-5 h-5 text-blue-400 animate-pulse" />
              ) : (
                <Pause className="w-5 h-5 text-slate-400" />
              )}
            </div>
            
            <div className="flex-1 max-h-[100px] overflow-y-auto pr-2 custom-scrollbar">
              <p className="text-white/90 text-sm md:text-base leading-relaxed font-medium">
                {text}
              </p>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 rounded-b-2xl overflow-hidden">
            <motion.div 
              className="h-full bg-blue-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
