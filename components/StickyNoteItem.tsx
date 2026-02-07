
import React from 'react';
import { StickyNote } from '../types';

interface StickyNoteItemProps {
  note: StickyNote;
  isOwn: boolean;
  onMouseDown?: (e: React.MouseEvent) => void;
}

const StickyNoteItem: React.FC<StickyNoteItemProps> = ({ note, isOwn, onMouseDown }) => {
  return (
    <div
      onMouseDown={onMouseDown}
      className={`absolute p-4 shadow-lg rounded-sm transition-all select-none cursor-grab active:cursor-grabbing hover:shadow-2xl`}
      style={{
        backgroundColor: note.color,
        left: `${note.x}%`,
        top: `${note.y}%`,
        transform: `rotate(${note.rotation}deg) ${note.isDragging ? 'scale(1.1)' : ''}`,
        width: '160px',
        minHeight: '160px',
        zIndex: note.isDragging ? 100 : 10,
        opacity: note.isDragging ? 0.8 : 1,
      }}
    >
      <div className="flex flex-col h-full pointer-events-none">
        <p className="font-romantic text-lg leading-tight text-slate-800 break-words flex-grow">
          {note.text}
        </p>
        <div className="mt-2 text-[10px] text-slate-500 text-right uppercase tracking-wider">
          {isOwn ? 'Me' : 'Partner'} • {new Date(note.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-white/30 rounded-full pointer-events-none" />
    </div>
  );
};

export default StickyNoteItem;
