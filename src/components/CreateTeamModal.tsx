import React, { useState } from 'react';
import { X, Globe, Zap, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks } from '../context/TaskContext';

interface CreateTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateTeamModal: React.FC<CreateTeamModalProps> = ({ isOpen, onClose }) => {
  const { addTeam } = useTasks();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    addTeam({
      name,
      description,
      members: []
    });

    setName('');
    setDescription('');
    onClose();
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
              className="fixed inset-0 m-auto w-full max-w-lg h-fit max-h-[90vh] bg-surface-container-low/80 backdrop-blur-xl z-[210] shadow-2xl rounded-3xl border border-outline-variant/10 overflow-hidden flex flex-col"
            >
            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              <header className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                    <Globe size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-black uppercase tracking-tight text-on-surface leading-tight">Initialize Team Unit</h2>
                    <p className="text-[10px] font-black uppercase tracking-widest text-secondary opacity-60">Operational Branch Genesis</p>
                  </div>
                </div>
                <button type="button" onClick={onClose} className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
                  <X size={20} />
                </button>
              </header>

              <div className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Team Designation</label>
                  <input 
                    autoFocus
                    required
                    placeholder="e.g. Alpha Core, Delta Ops..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-surface-container-high border-none rounded-xl px-4 py-4 text-sm font-bold text-on-surface focus:ring-1 focus:ring-secondary transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Mission Directive (Description)</label>
                  <textarea 
                    placeholder="Provide a high-level mission context for this team..."
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-surface-container-high border-none rounded-xl px-4 py-4 text-sm font-medium text-on-surface focus:ring-1 focus:ring-secondary transition-all resize-none leading-relaxed"
                  />
                </div>
              </div>

              <footer className="pt-6 border-t border-outline-variant/10 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={onClose}
                  className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-secondary text-on-secondary px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-secondary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
                >
                  <Zap size={14} fill="currentColor" />
                  Activate Unit
                </button>
              </footer>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
