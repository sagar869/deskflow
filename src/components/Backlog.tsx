import React, { useState } from 'react';
import { Plus, ListTodo, ChevronRight, MoreHorizontal, Calendar, MoveVertical, Play, CheckCircle2, AlertCircle, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks, Task, Sprint } from '../context/TaskContext';
import { CreateTaskModal } from './CreateTaskModal';
import { CreateSprintModal } from './CreateSprintModal';
import { GitHubImport } from './GitHubImport';
import { Github, X } from 'lucide-react';


export const Backlog: React.FC = () => {
  const { tasks, sprints, selectedProjectId, projects, addSprint, startSprint, completeSprint, updateTask, setSelectedTaskId, searchQuery, selectedCategoryId, getCategoryName } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSprintModalOpen, setIsSprintModalOpen] = useState(false);
  const [isGitHubModalOpen, setIsGitHubModalOpen] = useState(false);
  const [editingSprint, setEditingSprint] = useState<Sprint | undefined>(undefined);


  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];
  const projectTasks = tasks.filter(t => t.projectId === selectedProjectId && (!selectedCategoryId || (selectedCategoryId === 'uncategorized' ? !t.categoryId : t.categoryId === selectedCategoryId)) && (t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.id.toLowerCase().includes(searchQuery.toLowerCase())));
  const backlogTasks = projectTasks.filter(t => !t.sprintId);
  const projectSprints = sprints.filter(s => s.projectId === selectedProjectId);


  const handleToggleSprintItem = (taskId: string, sprintId?: string) => {
    updateTask(taskId, { sprintId });
  };

  return (
    <div className="space-y-10 pb-32">
      <div className="flex justify-between items-end mb-8">
        <div>
          <nav className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-on-surface-variant">Project</span>
            <span className="w-1 h-1 rounded-full bg-outline"></span>
            <span className="text-xs font-semibold text-on-surface">{currentProject?.name}</span>
          </nav>
          <h1 className="text-2xl font-semibold tracking-tight text-on-surface mb-2">System Backlog</h1>
          <p className="text-sm font-medium text-on-surface-variant max-w-lg leading-relaxed">
            Strategic planning and issue prioritization for {currentProject?.name}.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setIsGitHubModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-surface text-on-surface font-semibold text-xs rounded-xl border border-outline-variant shadow-sm hover:bg-surface-container transition-all"
          >
            <Github size={14} /> GitHub Sync
          </button>
          <button
            onClick={() => setIsSprintModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-surface text-on-surface font-semibold text-xs rounded-xl border border-outline-variant shadow-sm hover:bg-surface-container transition-all"
          >
            <Rocket size={14} /> Initialize Sprint
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-semibold text-xs rounded-xl shadow-sm hover:opacity-90 transition-opacity"
          >
            <Plus size={14} /> New Directive
          </button>
        </div>

      </div>

      <div className="space-y-8">
        {projectSprints.map((sprint, index) => {
          const sprintTasksItems = projectTasks.filter(t => t.sprintId === sprint.id);
          return (
            <motion.div
              key={sprint.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-surface rounded-2xl border ${sprint.status === 'active' ? 'border-primary shadow-md' : 'border-outline-variant shadow-sm'} overflow-hidden`}
            >
              <div className={`p-5 flex justify-between items-center border-b ${sprint.status === 'active' ? 'bg-surface-container border-primary/20' : 'bg-surface-container border-outline-variant/60'}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border shadow-sm ${sprint.status === 'active' ? 'bg-primary text-on-primary border-primary' : 'bg-surface text-on-surface-variant border-outline-variant'}`}>
                    {sprint.status === 'active' ? <Play size={14} fill="currentColor" /> : <Calendar size={14} />}
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-on-surface tracking-tight flex items-center gap-3">
                      {sprint.name}
                      {sprint.status === 'active' && <span className="bg-primary/5 text-primary px-2 py-0.5 rounded-md text-[10px] font-medium border border-primary/10">Active Branch</span>}
                    </h3>
                    <p className="text-xs text-on-surface-variant font-medium mt-1">
                      {sprint.startDate} — {sprint.endDate} <span className="mx-2 text-outline-variant">•</span> {sprint.goal}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {sprint.status === 'planned' && (
                    <button
                      onClick={() => startSprint(sprint.id)}
                      className="px-4 py-2 bg-surface text-on-surface text-xs font-semibold rounded-lg border border-outline-variant shadow-sm hover:bg-surface-container transition-all"
                    >
                      Init Cycle
                    </button>
                  )}
                  {sprint.status === 'active' && (
                    <button
                      onClick={() => completeSprint(sprint.id)}
                      className="px-4 py-2 bg-green-50 text-green-700 text-xs font-semibold rounded-lg border border-green-200 hover:bg-green-100 transition-all"
                    >
                      Complete
                    </button>
                  )}
                  <button
                    onClick={() => { setEditingSprint(sprint); setIsSprintModalOpen(true); }}
                    className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded-lg transition-colors cursor-pointer"
                  >
                    <MoreHorizontal size={16} />
                  </button>
                </div>
              </div>
              
              <div className="divide-y divide-outline-variant/60">
                {sprintTasksItems.map((task) => (
                  <TaskItem 
                    key={task.id} 
                    task={task} 
                    onSelect={() => setSelectedTaskId(task.id)} 
                    onMove={() => handleToggleSprintItem(task.id, undefined)} 
                    actionIcon={<MoveVertical size={14} className="rotate-180" />} 
                    actionLabel="Move to Backlog" 
                    getCategoryName={getCategoryName} 
                  />
                ))}
                {sprintTasksItems.length === 0 && (
                  <div className="p-12 text-center flex flex-col items-center justify-center opacity-50">
                     <ListTodo size={32} className="text-on-surface-variant mb-3"/>
                     <p className="text-sm font-medium text-on-surface-variant">This sprint is currently void of directives. Drag or move items here.</p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}

        <div className="bg-surface rounded-2xl border border-outline-variant overflow-hidden shadow-sm">
          <div className="p-5 border-b border-outline-variant/60 bg-surface-container flex justify-between items-center">
            <div className="flex items-center gap-3">
              <ListTodo className="text-on-surface-variant" size={18} />
              <h2 className="font-semibold text-sm tracking-tight text-on-surface">Unassigned Archives Backup</h2>
            </div>
            <span className="text-xs font-medium text-on-surface-variant px-3 py-1 bg-surface rounded-lg border border-outline-variant shadow-sm">{backlogTasks.length} Directives</span>
          </div>
          <div className="divide-y divide-outline-variant/60">
            {backlogTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onSelect={() => setSelectedTaskId(task.id)}
                onMove={() => {
                  const plannedSprints = projectSprints.filter(s => s.status === 'planned' || s.status === 'active');
                  if (plannedSprints.length > 0) handleToggleSprintItem(task.id, plannedSprints[0].id);
                  else alert('Initialize a sprint branch first.');
                }}
                actionIcon={<Plus size={14} />}
                actionLabel="Add to Sprint"
                getCategoryName={getCategoryName}
              />
            ))}
            {backlogTasks.length === 0 && (
               <div className="p-12 text-center opacity-50">
                  <p className="text-sm font-medium text-on-surface-variant">The backlog is completely clear.</p>
               </div>
            )}
          </div>
        </div>
      </div>
      
      <CreateTaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <CreateSprintModal
        isOpen={isSprintModalOpen}
        onClose={() => {
          setIsSprintModalOpen(false);
          setEditingSprint(undefined);
        }}
        editSprint={editingSprint}
      />

      <AnimatePresence>
        {isGitHubModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsGitHubModalOpen(false)}
              className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-surface rounded-3xl border border-outline-variant shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-outline-variant/60 flex items-center justify-between bg-surface-container/50">
                <div className="flex items-center gap-3">
                  <Github size={20} />
                  <h3 className="font-semibold text-on-surface">Synchronize GitHub Directives</h3>
                </div>
                <button 
                  onClick={() => setIsGitHubModalOpen(false)}
                  className="p-2 hover:bg-surface rounded-xl transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-8">
                <GitHubImport />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>

  );
};

const TaskItem: React.FC<{ task: Task; onSelect: () => void; onMove: () => void; actionIcon: React.ReactNode; actionLabel: string; getCategoryName: (id: string) => string }> = ({ task, onSelect, onMove, actionIcon, actionLabel, getCategoryName }) => {
  return (
    <div className="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors group cursor-default">
      <div className={`px-2 py-1 rounded-md text-xs font-semibold min-w-10 text-center border ${task.priority === 'urgent' ? 'bg-red-50 text-red-700 border-red-200' : (task.priority === 'high' ? 'bg-surface text-on-surface border-outline-variant' : 'bg-surface text-on-surface-variant border-outline-variant')}`}>{task.id}</div>
      
      <div className="flex-1 min-w-0 cursor-pointer pl-2" onClick={onSelect}>
        <div className="text-[13px] font-medium text-on-surface group-hover:text-primary transition-colors truncate tracking-tight mb-1">{task.title}</div>
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-medium px-2 py-0.5 rounded border ${task.status === 'done' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-surface text-on-surface-variant border-outline-variant'}`}>{task.status}</span>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <span className="text-[10px] font-medium text-on-surface-variant">{task.type}</span>
          {task.categoryId && (
            <>
              <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
              <span className="text-[10px] font-medium text-on-surface-variant px-1.5 py-0.5">{getCategoryName(task.categoryId)}</span>
            </>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-4 pr-2">
        {task.assignee && (
           <img src={task.assignee} className="w-6 h-6 rounded-full grayscale group-hover:grayscale-0 transition-opacity opacity-70 group-hover:opacity-100 border border-outline-variant shadow-sm" referrerPolicy="no-referrer" />
        )}
        <button
          onClick={(e) => { e.stopPropagation(); onMove(); }}
          title={actionLabel}
          className="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest rounded-lg transition-colors opacity-0 group-hover:opacity-100 flex items-center justify-center"
        >
          {actionIcon}
        </button>
      </div>
    </div>
  );
};
