import React, { useState, useEffect } from 'react';
import { X, Calendar, Target, Rocket, Send, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks, Sprint } from '../context/TaskContext';

interface CreateSprintModalProps {
  isOpen: boolean;
  onClose: () => void;
  editSprint?: Sprint;
}

export const CreateSprintModal: React.FC<CreateSprintModalProps> = ({ isOpen, onClose, editSprint }) => {
  const { addSprint, updateSprint, selectedProjectId } = useTasks();
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    if (editSprint) {
      setName(editSprint.name);
      setGoal(editSprint.goal);
      setStartDate(editSprint.startDate);
      setEndDate(editSprint.endDate);
    } else {
      setName('');
      setGoal('');
      setStartDate(new Date().toISOString().split('T')[0]);
      setEndDate(new Date(Date.now() + 1209600000).toISOString().split('T')[0]);
    }
  }, [editSprint, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    if (editSprint) {
      updateSprint(editSprint.id, {
        name,
        goal,
        startDate,
        endDate
      });
    } else {
      addSprint({
        name,
        goal,
        startDate,
        endDate,
        status: 'planned'
      });
    }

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
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[150]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-lg h-fit bg-surface-container-low/80 backdrop-blur-xl z-[160] shadow-2xl rounded-2xl border border-outline-variant/10 overflow-hidden"
            >
            <form onSubmit={handleSubmit}>
              <header className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center text-on-secondary">
                    <Rocket size={18} />
                  </div>
                  <h2 className="text-sm font-bold uppercase tracking-widest text-on-surface">{editSprint ? 'Modify Sprint Parameters' : 'Initialize Sprint Branch'}</h2>
                </div>
                <button type="button" onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors">
                  <X size={20} />
                </button>
              </header>

              <div className="p-8 space-y-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Sprint Identity</label>
                  <input
                    autoFocus
                    required
                    placeholder="e.g. Alpha Cycle 01"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-surface-container-high border-none rounded-lg px-4 py-3 text-sm font-medium focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Start Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full bg-surface-container-high border-none rounded-lg pl-11 pr-4 py-3 text-xs font-bold uppercase tracking-widest focus:ring-1 focus:ring-primary text-on-surface"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">End Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full bg-surface-container-high border-none rounded-lg pl-11 pr-4 py-3 text-xs font-bold uppercase tracking-widest focus:ring-1 focus:ring-primary text-on-surface"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Strategic Goal</label>
                  <textarea
                    placeholder="Define the primary objective of this cycle..."
                    rows={3}
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full bg-surface-container-high border-none rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-primary text-on-surface resize-none leading-relaxed"
                  />
                </div>
              </div>

              <footer className="p-6 bg-surface-container-high border-t border-outline-variant/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:bg-surface-container-highest rounded-lg transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-secondary text-on-secondary px-8 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg shadow-lg shadow-secondary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
                >
                  <Send size={14} />
                  {editSprint ? 'Update Parameters' : 'Authorize Branch'}
                </button>
              </footer>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
