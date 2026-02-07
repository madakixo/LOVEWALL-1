
import React from 'react';
import { User, GroupSession } from '../types';

interface GroupLobbyProps {
  currentUser: User;
  members: User[];
  session: GroupSession;
  onSelectPartner: (partnerId: string) => void;
}

const GroupLobby: React.FC<GroupLobbyProps> = ({ currentUser, members, session, onSelectPartner }) => {
  const isActive = session.activePair !== null;
  const isUserInSession = session.activePair?.includes(currentUser.id);
  const activeMembers = members.filter(m => session.activePair?.includes(m.id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-950 flex flex-col items-center justify-center p-8 text-white">
      <div className="max-w-2xl w-full space-y-12">
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold font-romantic text-pink-400">The Inner Circle</h1>
          <p className="text-slate-400 font-medium">7 Members • 1 Private Wall • Exclusive Pairs Only</p>
        </div>

        {/* Member Circle Visualization */}
        <div className="relative w-80 h-80 mx-auto">
          {members.map((member, index) => {
            const angle = (index / members.length) * 2 * Math.PI;
            const x = Math.cos(angle) * 140;
            const y = Math.sin(angle) * 140;
            const isMe = member.id === currentUser.id;
            const isBusy = session.activePair?.includes(member.id);

            return (
              <div
                key={member.id}
                className="absolute transition-all duration-700"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  left: '50%',
                  top: '50%',
                  marginLeft: '-32px',
                  marginTop: '-32px'
                }}
              >
                <div className="relative group">
                  <div className={`w-16 h-16 rounded-2xl overflow-hidden border-2 transition-all ${
                    isBusy ? 'border-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.6)] scale-110' : 'border-slate-700'
                  }`}>
                    <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  {isBusy && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-pink-500 rounded-full border-2 border-slate-900 animate-pulse" />
                  )}
                  <div className="absolute top-20 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold bg-slate-800/80 px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                    {member.name} {isMe && '(You)'}
                  </div>
                </div>
              </div>
            );
          })}
          
          {/* Center Status */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center animate-in fade-in zoom-in duration-1000">
              {isActive ? (
                <div className="space-y-1">
                  <p className="text-pink-400 font-bold uppercase tracking-widest text-[10px]">Wall Occupied</p>
                  <div className="flex -space-x-2 justify-center">
                    {activeMembers.map(m => (
                      <img key={m.id} src={m.avatar} className="w-8 h-8 rounded-full border-2 border-slate-900" />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="w-20 h-20 rounded-full border border-dashed border-slate-600 flex items-center justify-center animate-spin-slow">
                   <div className="w-2 h-2 bg-green-400 rounded-full animate-ping" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Interaction Panel */}
        <div className="bg-slate-800/40 backdrop-blur-xl rounded-[32px] p-8 border border-white/5 space-y-6">
          {isActive ? (
            <div className="text-center space-y-4">
              <div className="space-y-1">
                <h3 className="text-xl font-bold">The Wall is currently Busy</h3>
                <p className="text-slate-400 text-sm">
                  {activeMembers[0]?.name} and {activeMembers[1]?.name} are sharing a moment.
                </p>
              </div>
              <button className="px-8 py-3 bg-slate-700/50 text-slate-300 rounded-2xl font-bold cursor-not-allowed border border-slate-600">
                Wait for Next Session
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-center">Who would you like to visit?</h3>
              <div className="grid grid-cols-2 gap-3">
                {members.filter(m => m.id !== currentUser.id).map(member => (
                  <button
                    key={member.id}
                    onClick={() => onSelectPartner(member.id)}
                    className="flex items-center gap-3 p-3 bg-slate-700/30 hover:bg-pink-500/20 border border-slate-700 hover:border-pink-500/50 rounded-2xl transition-all group"
                  >
                    <img src={member.avatar} className="w-10 h-10 rounded-xl" />
                    <span className="font-bold text-sm group-hover:text-pink-400">{member.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-[10px] text-slate-500 uppercase tracking-[0.2em]">
          LoveWall Exclusivity Protocol v2.0
        </p>
      </div>
    </div>
  );
};

export default GroupLobby;
