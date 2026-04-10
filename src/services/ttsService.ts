/**
 * TTS Service (Mock implementation for frontend development)
 * 
 * This service simulates a TTS backend. In production, you would replace the 
 * simulated delay with a real fetch call to your `/api/tts` endpoint.
 */

export type TTSStatus = 'idle' | 'loading' | 'playing' | 'paused';

class TTSService {
  private status: TTSStatus = 'idle';
  private currentText: string = '';
  private onStatusChange?: (status: TTSStatus) => void;
  private onProgress?: (progress: number, currentWord: string) => void;
  
  private simulationInterval: any = null;
  private words: string[] = [];
  private currentWordIndex: number = 0;

  public setCallbacks(
    onStatusChange: (status: TTSStatus) => void,
    onProgress: (progress: number, currentWord: string) => void
  ) {
    this.onStatusChange = onStatusChange;
    this.onProgress = onProgress;
  }

  private updateStatus(newStatus: TTSStatus) {
    this.status = newStatus;
    if (this.onStatusChange) {
      this.onStatusChange(newStatus);
    }
  }

  public async play(text: string) {
    this.stop(); // Stop any currently playing TTS
    this.currentText = text;
    this.updateStatus('loading');

    // Simulate network request to /api/tts
    await new Promise(resolve => setTimeout(resolve, 600));

    // Split text into "words" (or chunks) for simulated progress
    // For Chinese, we can split by punctuation or just chunks of characters
    this.words = text.split(/([，。！？、])/).filter(w => w.trim().length > 0);
    this.currentWordIndex = 0;
    
    this.updateStatus('playing');
    this.startSimulation();
  }

  private startSimulation() {
    if (this.simulationInterval) clearInterval(this.simulationInterval);
    
    this.simulationInterval = setInterval(() => {
      if (this.status !== 'playing') return;

      if (this.currentWordIndex >= this.words.length) {
        this.stop();
        return;
      }

      const currentWord = this.words[this.currentWordIndex];
      const progress = (this.currentWordIndex + 1) / this.words.length;
      
      if (this.onProgress) {
        this.onProgress(progress, currentWord);
      }

      this.currentWordIndex++;
    }, 400); // Simulate 400ms per chunk
  }

  public pause() {
    if (this.status === 'playing') {
      this.updateStatus('paused');
      if (this.simulationInterval) clearInterval(this.simulationInterval);
    }
  }

  public resume() {
    if (this.status === 'paused') {
      this.updateStatus('playing');
      this.startSimulation();
    }
  }

  public stop() {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
    }
    this.currentText = '';
    this.words = [];
    this.currentWordIndex = 0;
    this.updateStatus('idle');
  }

  public getStatus() {
    return this.status;
  }
}

export const ttsService = new TTSService();
