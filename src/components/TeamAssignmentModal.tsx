import React, { useState } from 'react';
import { X, Users, Check, Plus, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks, TeamMember } from '../context/TaskContext';

interface TeamAssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  teamId: string;
}

export const TeamAssignmentModal: React.FC<TeamAssignmentModalProps> = ({ isOpen, onClose, teamId }) => {
  const { members, teams, updateTeam, selectedProjectId } = useTasks();
  const team = teams.find(t => t.id === teamId);
  const projectMembers = members.filter(m => m.projectId === selectedProjectId);

  if (!team) return null;

  const toggleMember = (memberId: string) => {
    const isAssigned = team.members.includes(memberId);
    const newMembers = isAssigned 
      ? team.members.filter(id => id !== memberId)
      : [...team.members, memberId];
    
    updateTeam(teamId, { members: newMembers });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[200]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-md h-fit max-h-[80vh] bg-surface-container-low/80 backdrop-blur-xl z-[210] shadow-2xl rounded-3xl border border-outline-variant/10 overflow-hidden flex flex-col"
            >
            <header className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-highest/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                  <Globe size={20} />
                </div>
                <div>
                  <h2 className="text-sm font-black uppercase tracking-tight text-on-surface leading-tight">Team Assignments</h2>
                  <p className="text-[10px] font-black uppercase tracking-widest text-secondary opacity-70">Synchronizing {team.name}</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
                <X size={20} />
              </button>
            </header>

            <div className="p-4 flex-1 overflow-y-auto custom-scrollbar space-y-2">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-2 mb-4">Select Operators for Integration</p>
              {projectMembers.map((member) => {
                const isAssigned = team.members.includes(member.id);
                return (
                  <button
                    key={member.id}
                    onClick={() => toggleMember(member.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all group ${isAssigned ? 'bg-secondary/5 border-secondary/20 shadow-lg shadow-secondary/5' : 'bg-surface-container-high border-outline-variant/5 hover:border-secondary/20 hover:bg-surface-container-highest'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img src={member.avatar} className={`w-10 h-10 rounded-xl transition-all ${isAssigned ? 'grayscale-0' : 'grayscale group-hover:grayscale-0'}`} />
                        {isAssigned && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-secondary text-on-secondary rounded-full flex items-center justify-center border-2 border-surface shadow-sm">
                            <Check size={8} strokeWidth={4} />
                          </div>
                        )}
                      </div>
                      <div className="text-left">
                        <p className={`text-sm font-bold transition-colors ${isAssigned ? 'text-secondary' : 'text-on-surface'}`}>{member.name}</p>
                        <p className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest leading-none mt-0.5">{member.role}</p>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isAssigned ? 'bg-secondary border-secondary' : 'border-outline-variant/20 group-hover:border-secondary/40'}`}>
                      {isAssigned ? <Check size={10} className="text-on-secondary" strokeWidth={4} /> : <Plus size={10} className="text-on-surface-variant opacity-0 group-hover:opacity-100" />}
                    </div>
                  </button>
                );
              })}
              {projectMembers.length === 0 && (
                <div className="p-10 text-center space-y-4">
                  <Users size={40} className="mx-auto text-on-surface-variant opacity-20" />
                  <p className="text-sm font-bold text-on-surface-variant italic">No authorized personnel detected in this branch.</p>
                </div>
              )}
            </div>

            <footer className="p-6 bg-surface-container-highest/10 border-t border-outline-variant/10 text-center">
              <button 
                onClick={onClose}
                className="bg-on-surface text-surface px-10 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
              >
                Close Deployment
              </button>
            </footer>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
