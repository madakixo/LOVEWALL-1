
import React, { useState, useRef } from 'react';
import { VoiceNote } from '../types';

interface VoiceNoteItemProps {
  voice: VoiceNote;
  isOwn: boolean;
}

const VoiceNoteItem: React.FC<VoiceNoteItemProps> = ({ voice, isOwn }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className={`flex items-center gap-3 p-3 bg-white/80 backdrop-blur rounded-2xl shadow-sm border ${isOwn ? 'border-pink-200 ml-auto' : 'border-blue-200 mr-auto'} max-w-[80%]`}>
      <button
        onClick={togglePlay}
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isPlaying ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-600'}`}
      >
        {isPlaying ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
        ) : (
          <svg className="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
        )}
      </button>
      
      <div className="flex-grow">
        <div className="h-1 bg-pink-100 rounded-full overflow-hidden">
          <div className={`h-full bg-pink-500 transition-all duration-300 ${isPlaying ? 'w-full' : 'w-0'}`} />
        </div>
        <div className="flex justify-between mt-1 text-[10px] text-slate-400 font-medium">
          <span>{isOwn ? 'My Voice' : 'Partner\'s Voice'}</span>
          <span>{voice.duration}s</span>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={voice.audioBlobUrl}
        onEnded={() => setIsPlaying(false)}
        className="hidden"
      />
    </div>
  );
};

export default VoiceNoteItem;
