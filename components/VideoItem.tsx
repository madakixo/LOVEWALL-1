
import React, { useRef, useState } from 'react';
import { VideoMessage } from '../types';

interface VideoItemProps {
  video: VideoMessage;
  isOwn: boolean;
  onMouseDown?: (e: React.MouseEvent) => void;
}

const VideoItem: React.FC<VideoItemProps> = ({ video, isOwn, onMouseDown }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div
      onMouseDown={onMouseDown}
      className="absolute p-2 bg-white shadow-2xl rounded-xl transition-transform hover:scale-105 select-none cursor-grab active:cursor-grabbing border border-slate-100"
      style={{
        left: `${video.x}%`,
        top: `${video.y}%`,
        transform: `rotate(${video.rotation}deg)`,
        width: '220px',
        zIndex: 20,
      }}
    >
      <div className="relative aspect-[9/16] bg-slate-900 rounded-lg overflow-hidden group">
        <video
          ref={videoRef}
          src={video.videoUrl}
          className="w-full h-full object-cover"
          loop
          muted
          playsInline
        />
        <div 
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors cursor-pointer"
        >
          {!isPlaying && (
            <div className="w-12 h-12 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white">
              <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" /></svg>
            </div>
          )}
        </div>
      </div>
      <div className="mt-2 flex justify-between items-center px-1">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
          {isOwn ? 'Your Clip' : 'Partner\'s Clip'}
        </span>
        <span className="text-[9px] text-slate-300">
          {new Date(video.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
};

export default VideoItem;
