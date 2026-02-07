
import React from 'react';
import { Photo } from '../types';

interface PhotoItemProps {
  photo: Photo;
  isOwn: boolean;
}

const PhotoItem: React.FC<PhotoItemProps> = ({ photo, isOwn }) => {
  return (
    <div
      className="absolute p-3 bg-white shadow-xl transition-transform hover:scale-105 select-none"
      style={{
        left: `${photo.x}%`,
        top: `${photo.y}%`,
        transform: `rotate(${photo.rotation}deg)`,
        width: '200px',
        zIndex: 15,
      }}
    >
      <div className="bg-slate-100 aspect-square overflow-hidden mb-3">
        <img src={photo.imageUrl} alt="Romantic Moment" className="w-full h-full object-cover" />
      </div>
      <p className="font-romantic text-lg leading-tight text-slate-700 text-center py-2 border-t border-slate-50 italic">
        {photo.caption}
      </p>
      <div className="text-[9px] text-slate-400 text-center mt-1 uppercase tracking-tighter">
        {new Date(photo.timestamp).toLocaleDateString()}
      </div>
    </div>
  );
};

export default PhotoItem;
