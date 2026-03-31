import React, { useState } from 'react';
import { X, User, Shield, Mail, Zap, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks } from '../context/TaskContext';

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddMemberModal: React.FC<AddMemberModalProps> = ({ isOpen, onClose }) => {
  const { addMember } = useTasks();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Developer');
  const [type, setType] = useState<'Admin' | 'Developer' | 'Guest'>('Developer');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    addMember({
      name,
      role,
      type,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&size=128`,
      online: true
    });

    setName('');
    setEmail('');
    setRole('Developer');
    setType('Developer');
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
              className="fixed inset-0 m-auto w-full max-w-lg h-fit bg-surface-container-low/80 backdrop-blur-xl z-[210] shadow-2xl rounded-3xl border border-outline-variant/10 overflow-hidden"
            >
            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              <header className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <User size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-black uppercase tracking-tight text-on-surface leading-tight">Authorize Personnel</h2>
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">Credential Deployment</p>
                  </div>
                </div>
                <button type="button" onClick={onClose} className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
                  <X size={20} />
                </button>
              </header>

              <div className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Personnel Identity</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" size={16} />
                    <input 
                      autoFocus
                      required
                      placeholder="FullName..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-surface-container-high border-none rounded-xl pl-12 pr-4 py-4 text-sm font-bold text-on-surface focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Encryption Email (Optional)</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" size={16} />
                    <input 
                      placeholder="flowdesk@prime.ops..."
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-surface-container-high border-none rounded-xl pl-12 pr-4 py-4 text-sm font-bold text-on-surface focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Designation Role</label>
                    <input 
                      placeholder="e.g. Frontend Dev..."
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-surface-container-high border-none rounded-xl px-4 py-4 text-sm font-bold text-on-surface focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Access Spectrum</label>
                    <select 
                      value={type}
                      onChange={(e) => setType(e.target.value as any)}
                      className="w-full bg-surface-container-high border-none rounded-xl px-4 py-4 text-xs font-black uppercase tracking-widest text-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Developer">Developer</option>
                      <option value="Guest">Guest</option>
                    </select>
                  </div>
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
                  className="bg-primary text-on-primary px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
                >
                  <Zap size={14} fill="currentColor" />
                  Deploy Personnel
                </button>
              </footer>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
