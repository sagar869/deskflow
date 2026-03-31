import React, { useState } from 'react';
import { Plus, Trash2, Edit2, FolderTree, FileText, Package, Database, Check, X, Users, Settings, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks, Project } from '../context/TaskContext';

export const ProjectsManage: React.FC = () => {
  const { projects, addProject, selectedProjectId, setSelectedProjectId } = useTasks();
  
  const [isCreating, setIsCreating] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    key: '',
    description: '',
    phase: 'Planning'
  });

  const handleAddProject = () => {
    if (!newProject.name || !newProject.key) return;
    
    addProject({
      name: newProject.name,
      phase: newProject.phase,
      progress: 0,
      dueDate: '14 Days',
      color: 'primary',
      icon: 'Package',
      members: 1
    });
    
    setNewProject({ name: '', key: '', description: '', phase: 'Planning' });
    setIsCreating(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-32">
      <header className="flex justify-between items-end mb-8">
        <div>
          <nav className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-on-surface-variant tracking-wide">DeskFlow</span>
            <span className="w-1 h-1 rounded-full bg-outline"></span>
            <span className="text-xs font-semibold text-on-surface tracking-wide">Workspace Architecture</span>
          </nav>
          <h1 className="text-2xl font-semibold tracking-tight text-on-surface">Project Archive</h1>
          <p className="text-sm font-medium text-on-surface-variant max-w-xl mt-2 leading-relaxed">
            Create and manage organizational workspaces, workflows, and permissions.
          </p>
        </div>
        {!isCreating && (
          <button 
            onClick={() => setIsCreating(true)}
            className="bg-primary text-on-primary px-6 py-2.5 rounded-xl text-xs font-semibold shadow-sm hover:opacity-90 active:scale-95 transition-all flex items-center gap-2"
          >
            <Plus size={16} strokeWidth={2.5} /> New Project
          </button>
        )}
      </header>

      <AnimatePresence>
        {isCreating && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-surface p-8 rounded-3xl border border-outline-variant shadow-sm overflow-hidden"
          >
            <h2 className="text-lg font-semibold tracking-tight text-on-surface mb-8">Initialize New Project</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant ml-1">Project Name</label>
                <input 
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                  placeholder="e.g. Website Redesign"
                  className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-sm font-medium text-on-surface focus:ring-1 focus:ring-primary transition-all shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant ml-1">Project Key</label>
                <input 
                  value={newProject.key}
                  onChange={(e) => setNewProject({...newProject, key: e.target.value.toUpperCase()})}
                  placeholder="e.g. WEB (Unique ID)"
                  maxLength={5}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-sm font-medium text-on-surface focus:ring-1 focus:ring-primary transition-all uppercase shadow-sm"
                />
              </div>
            </div>
            <div className="space-y-2 mb-8">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant ml-1">Project Description</label>
              <textarea 
                value={newProject.description}
                onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                placeholder="Describe the project goals and objectives..."
                rows={3}
                className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-sm font-medium text-on-surface focus:ring-1 focus:ring-primary transition-all resize-none shadow-sm"
              />
            </div>
            <div className="flex gap-3 justify-end pt-4 border-t border-outline-variant/60">
              <button onClick={() => setIsCreating(false)} className="px-5 py-2.5 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container transition-colors">Cancel</button>
              <button 
                onClick={handleAddProject}
                disabled={!newProject.name || !newProject.key}
                className="bg-on-surface text-surface px-8 py-2.5 rounded-xl text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-all shadow-sm"
              >
                Create Workspace
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <div 
            key={project.id}
            className={`bg-surface p-6 rounded-3xl border transition-all ${selectedProjectId === project.id ? 'border-primary shadow-md' : 'border-outline-variant shadow-sm hover:border-outline'} group flex flex-col h-[320px]`}
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-sm ${selectedProjectId === project.id ? 'bg-primary text-on-primary border-primary' : 'bg-surface text-on-surface-variant border-outline-variant'}`}>
                  {project.icon === 'Package' ? <Package size={20} /> : <Database size={20} />}
                </div>
                <div>
                  <h3 className="font-semibold text-base text-on-surface tracking-tight">{project.name}</h3>
                  <p className="text-[10px] text-on-surface-variant font-semibold uppercase tracking-wider">{project.id}</p>
                </div>
              </div>
              {selectedProjectId === project.id && <span className="text-[9px] bg-primary/5 text-primary border border-primary/20 px-2 py-0.5 rounded-md font-semibold uppercase tracking-wider">Active Workspace</span>}
            </div>
            
            <p className="text-sm font-medium text-on-surface-variant line-clamp-2 mb-6 flex-1 leading-relaxed pr-2">
              Operational phase: {project.phase}. Establishing core workflows and continuous integration environments for global scale.
            </p>

            <div className="space-y-5">
              <div className="flex justify-between items-center text-[11px] font-semibold tracking-tight px-1">
                <span className="text-on-surface-variant uppercase tracking-wider opacity-60">Active Personnel</span>
                <span className="flex items-center gap-1.5 text-on-surface"><Users size={12}/> {project.members} Authorized</span>
              </div>
              <div className="flex justify-between gap-2 border-t border-outline-variant/60 pt-5">
                <button 
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`flex-1 py-2.5 text-xs font-semibold rounded-xl transition-all shadow-sm ${selectedProjectId === project.id ? 'bg-surface-container text-on-surface-variant border border-outline-variant/40 cursor-default' : 'bg-on-surface text-surface hover:opacity-90 active:scale-[0.98]'}`}
                >
                  {selectedProjectId === project.id ? 'Current Office' : 'Launch Workspace'}
                </button>
                <button className="p-2.5 bg-surface-container hover:bg-surface border border-transparent hover:border-outline-variant rounded-xl text-on-surface-variant hover:text-on-surface transition-all shadow-sm">
                  <Settings size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
