import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Play } from 'lucide-react';
import GeometrySVG from './components/GeometrySVG';
import StepPanel from './components/StepPanel';
import SubtitleOverlay from './components/SubtitleOverlay';
import { steps } from './data/steps';
import { ttsService, TTSStatus } from './services/ttsService';

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [ttsStatus, setTtsStatus] = useState<TTSStatus>('idle');
  const [ttsProgress, setTtsProgress] = useState(0);
  const [currentWord, setCurrentWord] = useState('');

  useEffect(() => {
    ttsService.setCallbacks(
      (status) => setTtsStatus(status),
      (progress, word) => {
        setTtsProgress(progress);
        setCurrentWord(word);
      }
    );

    return () => {
      ttsService.stop();
    };
  }, []);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      ttsService.stop();
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      ttsService.stop();
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleReset = () => {
    ttsService.stop();
    setCurrentStep(0);
  };

  const handlePlayTTS = () => {
    if (ttsStatus === 'playing') {
      ttsService.pause();
    } else if (ttsStatus === 'paused') {
      ttsService.resume();
    } else {
      setTtsProgress(0);
      ttsService.play(steps[currentStep].tts);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 md:p-8 font-sans">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200 flex flex-col h-[700px] md:h-[650px]">
        
        {/* Header */}
        <header className="h-16 border-b border-slate-100 flex items-center justify-between px-6 bg-white shrink-0">
          <div className="flex items-center gap-3">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wide">
              几何动点最值
            </span>
            <h1 className="text-lg font-bold text-slate-800">
              费马点变体：PA + PB + √2PC 最小值
            </h1>
          </div>
          <button 
            onClick={handlePlayTTS}
            className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg transition-colors font-medium text-sm"
          >
            {ttsStatus === 'playing' ? '暂停讲解' : '播放讲解'}
            <Play className="w-4 h-4" />
          </button>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Left: Geometry SVG Area */}
          <div className="w-full md:w-[55%] h-[300px] md:h-full relative bg-white flex flex-col shrink-0">
            <GeometrySVG step={currentStep} />
            <SubtitleOverlay 
              text={steps[currentStep].tts}
              progress={ttsProgress}
              status={ttsStatus}
              currentWord={currentWord}
            />
          </div>

          {/* Right: Logic Steps Area */}
          <div className="w-full md:w-[45%] h-full bg-slate-50 border-l border-slate-100 shrink-0">
            <StepPanel step={currentStep} steps={steps} />
          </div>

        </div>

        {/* Footer Controls */}
        <footer className="h-16 border-t border-slate-100 bg-white flex items-center justify-between px-6 shrink-0">
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            重新开始
          </button>

          <div className="flex items-center gap-3">
            <button 
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="flex items-center gap-1 px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
            >
              <ChevronLeft className="w-4 h-4" />
              上一步
            </button>
            <button 
              onClick={handleNext}
              disabled={currentStep === steps.length - 1}
              className="flex items-center gap-1 px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium shadow-sm"
            >
              下一步
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
}
