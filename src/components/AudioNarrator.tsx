import { useState, useEffect } from 'react';
import { Play, Pause, Volume2, Settings, Sparkles, RefreshCw } from 'lucide-react';

export const AudioNarrator = ({ title, contentText }: { title: string, contentText: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [voiceSpeed, setVoiceSpeed] = useState(1);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [speechInstance, setSpeechInstance] = useState<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    // Clear speech on unmount
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const handleTogglePlay = () => {
    if (!('speechSynthesis' in window)) {
      alert("Text-to-speech is not fully supported on this browser. Enjoy the animated audio player simulation!");
      setIsPlaying(!isPlaying);
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
    } else {
      if (window.speechSynthesis.paused && speechInstance) {
        window.speechSynthesis.resume();
        setIsPlaying(true);
      } else {
        window.speechSynthesis.cancel();
        setIsSynthesizing(true);
        
        // Strip HTML tags for clean reading
        const cleanText = contentText.replace(/<[^>]*>/g, '');
        const textToRead = `Now playing audio version of: ${title}. ${cleanText}`;
        
        const utterance = new SpeechSynthesisUtterance(textToRead);
        utterance.rate = voiceSpeed;
        
        utterance.onend = () => {
          setIsPlaying(false);
          setProgress(100);
        };
        
        utterance.onboundary = (event) => {
          const percentage = (event.charIndex / textToRead.length) * 100;
          setProgress(Math.min(percentage, 100));
        };

        utterance.onerror = () => {
          setIsPlaying(false);
        };

        setSpeechInstance(utterance);
        setIsSynthesizing(false);
        window.speechSynthesis.speak(utterance);
        setIsPlaying(true);
      }
    }
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setProgress(0);
  };

  const handleSpeedChange = () => {
    const nextSpeed = voiceSpeed === 1 ? 1.25 : voiceSpeed === 1.25 ? 1.5 : 1;
    setVoiceSpeed(nextSpeed);
    if (isPlaying) {
      // Restart speech with new speed
      handleStop();
      setTimeout(() => handleTogglePlay(), 100);
    }
  };

  return (
    <div className="bg-gradient-to-r from-gray-900 to-black dark:from-indigo-950/40 dark:to-black border border-gray-800 rounded-2xl p-6 text-white my-8 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles size={120} className="text-white" />
      </div>
      
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button
            onClick={handleTogglePlay}
            disabled={isSynthesizing}
            className="w-16 h-16 rounded-full bg-white text-black hover:bg-indigo-500 hover:text-white flex items-center justify-center transition-all duration-300 shadow-lg transform hover:scale-105"
          >
            {isPlaying ? <Pause size={28} className="fill-current" /> : <Play size={28} className="fill-current ml-1" />}
          </button>
          
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1">
              <Volume2 size={12} /> Nounouche Audio Narrator
            </span>
            <h4 className="text-lg font-bold mt-1 line-clamp-1">{title}</h4>
            <p className="text-xs text-gray-400 mt-1">Listen to the curated cover story, designed for lifestyle on the go.</p>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          {/* Waveform visual animation when playing */}
          <div className="flex items-end gap-1 h-8 px-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`w-1 bg-indigo-500 rounded-full transition-all duration-300 ${
                  isPlaying ? 'animate-pulse' : 'h-2'
                }`}
                style={{
                  height: isPlaying ? `${Math.floor(Math.random() * 24) + 6}px` : '4px',
                  animationDelay: `${i * 100}ms`
                }}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSpeedChange}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs font-semibold transition-colors"
              title="Change Speed"
            >
              <Settings size={12} />
              <span>{voiceSpeed}x</span>
            </button>
            <button
              onClick={handleStop}
              className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
              title="Reset Audio"
            >
              <RefreshCw size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 bg-gray-800 h-1 rounded-full overflow-hidden">
        <div 
          className="bg-indigo-500 h-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
