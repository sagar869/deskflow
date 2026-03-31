import React, { useState } from 'react';
import { ChevronDown, Folder, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks } from '../context/TaskContext';

export const ProjectSwitcher: React.FC = () => {
  const { projects, selectedProjectId, setSelectedProjectId, addProject } = useTasks();
  const [isOpen, setIsOpen] = useState(false);
  
  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const handleAddProject = () => {
    const name = prompt('Enter project name:');
    if (name) {
      addProject({
        name,
        phase: 'Initial',
        progress: 0,
        dueDate: '30 Days',
        color: 'primary',
        icon: 'Package',
        members: 1
      });
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-surface-container-low px-4 py-2 rounded-lg border border-outline-variant/10 hover:bg-surface-container-high transition-all cursor-pointer group"
      >
        <div className={`w-8 h-8 rounded bg-${currentProject.color === 'primary' ? 'primary' : `${currentProject.color}-container`} flex items-center justify-center text-on-primary`}>
          <Folder size={16} />
        </div>
        <div className="text-left">
          <span className="block text-[8px] font-black uppercase tracking-widest text-on-surface-variant leading-none mb-1">Active Project</span>
          <span className="block text-xs font-bold text-on-surface leading-none">{currentProject.name}</span>
        </div>
        <ChevronDown size={14} className={`text-on-surface-variant transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40"
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute top-full left-0 mt-2 w-64 bg-surface-container-high/80 backdrop-blur-xl border border-outline-variant/10 rounded-xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="p-2 border-b border-outline-variant/5">
                <span className="block text-[8px] font-black uppercase tracking-widest text-on-surface-variant px-3 py-2">Select Project</span>
                <div className="space-y-1">
                  {projects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => { setSelectedProjectId(project.id); setIsOpen(false); }}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${selectedProjectId === project.id ? 'bg-primary/10 text-primary' : 'hover:bg-surface-container-highest text-on-surface'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full bg-${project.color === 'primary' ? 'primary' : `${project.color}-container`}`}></div>
                        <span className="text-xs font-bold">{project.name}</span>
                      </div>
                      {selectedProjectId === project.id && <Check size={14} />}
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => { handleAddProject(); setIsOpen(false); }}
                className="w-full flex items-center gap-3 p-4 hover:bg-surface-container-highest transition-all text-on-surface-variant hover:text-primary"
              >
                <Plus size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Construct New Workspace</span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
