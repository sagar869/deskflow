import React, { useState } from 'react';
import { Plus, MoreHorizontal, Filter, Search, ChevronRight, Zap, Target, Timer, CheckCircle2, AlertCircle, Play, Info, HelpCircle } from 'lucide-react';
import { motion, Reorder, AnimatePresence } from 'motion/react';
import { useTasks, TaskStatus, Task, Sprint } from '../context/TaskContext';
import { CreateTaskModal } from './CreateTaskModal';
import { CreateSprintModal } from './CreateSprintModal';
                                      
export const Boards: React.FC = () => {
  const { tasks, sprints, setSelectedTaskId, searchQuery, selectedProjectId, projects, updateTaskStatus, addSprint, startSprint, completeSprint, selectedCategoryId, getCategoryName } = useTasks();
  const [boardType, setBoardType] = useState<'kanban' | 'scrum' | 'list'>('kanban');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSprintModalOpen, setIsSprintModalOpen] = useState(false);
  const [editingSprint, setEditingSprint] = useState<Sprint | undefined>(undefined);
  const [showInfo, setShowInfo] = useState(false);

  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];
  const activeSprint = sprints.find(s => s.projectId === selectedProjectId && s.status === 'active');
  const plannedSprint = sprints.find(s => s.projectId === selectedProjectId && s.status === 'planned');


  const getColumnTasks = (status: TaskStatus) => tasks.filter(t =>
    t.status === status &&
    t.projectId === selectedProjectId &&
    (!selectedCategoryId || (selectedCategoryId === 'uncategorized' ? !t.categoryId : t.categoryId === selectedCategoryId)) &&
    (boardType === 'kanban' || (activeSprint && t.sprintId === activeSprint.id)) &&
    (
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.id.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const columns: { id: TaskStatus; label: string; color: string; icon: any; wip?: number }[] = [
    { id: 'todo', label: 'To Do', color: 'text-on-surface', icon: Target },
    { id: 'inprogress', label: 'In Progress', color: 'text-primary', icon: Zap, wip: 3 },
    { id: 'inreview', label: 'In Review', color: 'text-tertiary', icon: Timer, wip: 2 },
    { id: 'done', label: 'Completed', color: 'text-green-500', icon: CheckCircle2 },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <header className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
        <div>
          <nav className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-on-surface-variant">Project</span>
            <span className="w-1 h-1 rounded-full bg-outline"></span>
            <span className="text-xs font-semibold text-on-surface">{currentProject?.name}</span>
            {activeSprint && (
              <>
                <span className="w-1 h-1 rounded-full bg-outline mx-1"></span>
                <span className="text-xs font-semibold text-on-surface-variant">{activeSprint.name}</span>
              </>
            )}
          </nav>
          <h1 className="text-2xl font-semibold tracking-tight text-on-surface flex items-center gap-3">
            {boardType === 'scrum' && activeSprint ? activeSprint.name : (boardType === 'kanban' ? 'Continuous Flow Board' : 'Operational Board')}
            {boardType === 'scrum' && activeSprint && <span className="bg-surface border border-outline-variant text-on-surface px-2 py-0.5 rounded-md text-[10px] font-medium shadow-sm">Sprint Active</span>}
            {boardType === 'kanban' && <span className="bg-surface border border-outline-variant text-on-surface px-2 py-0.5 rounded-md text-[10px] font-medium shadow-sm">Flow Mode</span>}
          </h1>
          <p className="text-sm font-medium text-on-surface-variant mt-1.5">
            {boardType === 'scrum' ? 'Iterative short-work cycles with defined goals.' : (boardType === 'list' ? 'Comprehensive flat-directive archive.' : 'Lean continuous throughput with WIP optimization.')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {boardType === 'scrum' && (
            <div className="flex items-center gap-3 px-4 border-r border-outline-variant/60">
              {activeSprint ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setEditingSprint(activeSprint); setIsSprintModalOpen(true); }}
                    className="p-1.5 text-on-surface-variant hover:text-on-surface transition-all"
                  >
                    <MoreHorizontal size={18} />
                  </button>
                  <button
                    onClick={() => completeSprint(activeSprint.id)}
                    className="px-4 py-2 bg-surface text-green-600 border border-green-500/20 text-xs font-semibold rounded-lg hover:bg-green-50 shadow-sm transition-all"
                  >
                    Complete Cycle
                  </button>
                </div>
              ) : plannedSprint ? (
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-on-surface-variant px-3 py-1.5 bg-surface rounded-lg border border-outline-variant">Planned: {plannedSprint.name}</span>
                  <button
                    onClick={() => startSprint(plannedSprint.id)}
                    className="px-4 py-2 bg-on-surface text-surface text-xs font-semibold rounded-lg shadow-sm hover:opacity-90 transition-all flex items-center gap-2"
                  >
                    <Play size={12} fill="currentColor" /> Start Branch
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSprintModalOpen(true)}
                  className="premium-btn premium-btn-primary"
                >
                  <Plus size={14} /> New Sprint
                </button>
              )}
            </div>
          )}

          {boardType === 'scrum' && activeSprint && (
            <div className="hidden xl:flex items-center gap-6 px-6 border-r border-outline-variant/60">
              <div className="text-right">
                <p className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Sprint Goal</p>
                <p className="text-sm font-medium text-on-surface truncate max-w-[120px]">{activeSprint.goal}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Ops Deadline</p>
                <p className="text-sm font-medium text-on-surface">{activeSprint.endDate}</p>
              </div>
            </div>
          )}

          <div className="bg-surface-container-high flex items-center p-1 rounded-xl border border-outline-variant/60 shadow-sm relative">
            <button
              onClick={() => setBoardType('kanban')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 ${boardType === 'kanban' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Kanban
            </button>
            <button
              onClick={() => setBoardType('scrum')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 ${boardType === 'scrum' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Scrum
            </button>
            <button
              onClick={() => setBoardType('list')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 ${boardType === 'list' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              List
            </button>
          </div>

          <div className="flex -space-x-2 border-l border-outline-variant/60 pl-4">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDI1Z0dJ3ofxzhdCkDIAM-Oyoo2-OZzOTLUJAWdlAzY6OLz8yFj6zgLHTR8KGT6sUY1IWNOY4YS5_lTcy6lrYQX3YYonsRsRXENZF5Vd4NFZcH0rP2Xgte3I_1QDZuuErir1Ig6EJ6Eg6xaNi2VsJoxmDSYxUpBKcVoBuFm7ZjB8TdvDQfwV1cddt_3341W2P9iFn6Ce51rlV6QzpfthQtQIJej6sz0wcm70MIih5CKJ1vbieY7XgNECH2eqteyiVS5YvWaX1umTZBv" className="w-8 h-8 rounded-full border-2 border-surface shadow-sm" referrerPolicy="no-referrer" />
            <div className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container-high flex items-center justify-center text-xs font-medium shadow-sm text-on-surface">+4</div>
          </div>
        </div>
      </header>

      {boardType === 'scrum' && activeSprint && (
        <section className="mb-6 p-6 bg-surface-container/50 rounded-2xl border border-outline-variant/60 shadow-sm flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 w-full space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <h3 className="text-sm font-semibold tracking-tight text-on-surface mb-1">Cycle Integrity Progress</h3>
                <p className="text-xs font-medium text-on-surface-variant">Current goal: {activeSprint.goal}</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-semibold text-on-surface leading-none">
                  {Math.round((tasks.filter(t => t.sprintId === activeSprint.id && t.status === 'done').length / (tasks.filter(t => t.sprintId === activeSprint.id).length || 1)) * 100)}%
                </span>
              </div>
            </div>
            <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden border border-outline-variant/50">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(tasks.filter(t => t.sprintId === activeSprint.id && t.status === 'done').length / (tasks.filter(t => t.sprintId === activeSprint.id).length || 1)) * 100}%` }}
                className="h-full bg-on-surface shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 pr-8 border-l border-outline-variant/60 pl-8">
            <div className="text-center">
              <p className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">Total</p>
              <p className="text-xl font-semibold text-on-surface">{tasks.filter(t => t.sprintId === activeSprint.id).length}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">Active</p>
              <p className="text-xl font-semibold text-on-surface">{tasks.filter(t => t.sprintId === activeSprint.id && t.status !== 'done').length}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">Done</p>
              <p className="text-xl font-semibold text-on-surface">{tasks.filter(t => t.sprintId === activeSprint.id && t.status === 'done').length}</p>
            </div>
          </div>
        </section>
      )}

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-0 overflow-x-auto custom-scrollbar pb-8">
        {boardType === 'list' ? (
          <div className="col-span-full bg-surface-container/50 rounded-2xl border border-outline-variant/60 shadow-sm flex flex-col overflow-hidden">
            <div className="grid grid-cols-[80px_1fr_120px_120px_120px_120px_40px] gap-4 px-6 py-4 border-b border-outline-variant/60 bg-surface-container-high/50">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant">ID</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant">Directive Title</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant text-center">Status</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant text-center">Priority</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant text-center">Category</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant text-center">Operator</span>
              <span></span>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar">
              {tasks.filter(t =>
                t.projectId === selectedProjectId &&
                (!selectedCategoryId || (selectedCategoryId === 'uncategorized' ? !t.categoryId : t.categoryId === selectedCategoryId)) &&
                (t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.id.toLowerCase().includes(searchQuery.toLowerCase()))
              ).map((task, i) => (
                <div key={task.id} onClick={() => setSelectedTaskId(task.id)} className={`grid grid-cols-[80px_1fr_120px_120px_120px_120px_40px] gap-4 px-6 py-4 items-center hover:bg-surface-container-high transition-colors group cursor-pointer ${i !== 0 ? 'border-t border-outline-variant/50' : ''}`}>
                  <span className="text-xs font-medium text-on-surface-variant">{task.id}</span>
                  <span className="text-sm font-medium text-on-surface truncate group-hover:text-primary transition-colors tracking-tight">{task.title}</span>
                  <div className="flex justify-center">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-md border ${task.status === 'done' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-surface border-outline-variant text-on-surface-variant'}`}>
                      {task.status}
                    </span>
                  </div>
                  <div className="flex justify-center">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-md border ${task.priority === 'urgent' ? 'bg-red-50 text-red-700 border-red-200' : (task.priority === 'high' ? 'bg-surface border-outline-variant text-on-surface' : 'bg-surface border-outline-variant text-on-surface-variant')}`}>
                      {task.priority}
                    </span>
                  </div>
                  <div className="flex justify-center">
                    {task.categoryId ? (
                      <span className="text-xs font-medium text-on-surface-variant truncate max-w-[100px]">{getCategoryName(task.categoryId)}</span>
                    ) : (
                      <span className="text-xs font-medium text-on-surface-variant opacity-50">—</span>
                    )}
                  </div>
                  <div className="flex justify-center">
                    {task.assignee ? (
                      <img src={task.assignee} className="w-6 h-6 rounded-full border border-outline-variant grayscale group-hover:grayscale-0 shadow-sm transition-opacity opacity-80 group-hover:opacity-100" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-surface-container-high border border-outline-variant border-dashed" />
                    )}
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 p-1 text-on-surface-variant hover:text-on-surface transition-all">
                    <MoreHorizontal size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : boardType === 'scrum' && !activeSprint ? (
          <div className="col-span-full flex flex-col items-center justify-center py-40 text-center">
            <AlertCircle size={48} className="text-on-surface-variant mb-4 opacity-40" />
            <h2 className="text-lg font-semibold text-on-surface tracking-tight">No Active Sprint Flow Detected</h2>
            <p className="text-on-surface-variant text-sm mt-1">Initiate a sprint cycle in the backlog to activate the Scrum board.</p>
          </div>
        ) : (
          columns.map((column) => (
            <div
              key={column.id}
              className="flex flex-col min-w-[320px] h-full bg-surface/50 rounded-3xl border border-outline-variant/60 shadow-sm transition-all relative overflow-hidden group/board"
              onDragOver={(e) => {
                e.preventDefault();
                e.currentTarget.classList.add('bg-surface-container-high');
              }}
              onDragLeave={(e) => {
                e.currentTarget.classList.remove('bg-surface-container-high');
              }}
              onDrop={(e) => {
                e.preventDefault();
                e.currentTarget.classList.remove('bg-surface-container-high');
                const taskId = e.dataTransfer.getData('taskId');
                if (taskId) {
                  updateTaskStatus(taskId, column.id);
                }
              }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-outline-variant/50 to-transparent opacity-0 group-hover/board:opacity-100 transition-opacity"></div>
              
              <div className="flex justify-between items-center p-5 border-b border-outline-variant/60">
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg bg-surface border border-outline-variant shadow-sm ${column.color}`}>
                    <column.icon size={14} strokeWidth={2.5} />
                  </div>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-on-surface leading-none opacity-80 hover:opacity-100 transition-opacity cursor-default">{column.label}</h2>
                  <div className="flex items-center gap-1.5 ml-1">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${boardType === 'kanban' && column.wip && getColumnTasks(column.id).length > column.wip ? 'bg-red-50 text-red-700 border-red-200 animate-pulse' : 'bg-surface border-outline-variant text-on-surface-variant'}`}>
                      {getColumnTasks(column.id).length}
                    </span>
                    {boardType === 'kanban' && column.wip && (
                      <span className="text-[10px] font-medium text-on-surface-variant opacity-60">/ {column.wip}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="text-on-surface-variant hover:text-on-surface cursor-pointer p-1 rounded-md hover:bg-surface-container-high transition-all"
                  >
                    <Plus size={16} />
                  </button>
                  <button className="text-on-surface-variant hover:text-on-surface cursor-pointer p-1 rounded-md hover:bg-surface-container-high transition-all">
                    <MoreHorizontal size={16} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-3 no-scrollbar relative">
                {getColumnTasks(column.id).map((task, i) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    draggable
                    onDragStart={(e: any) => {
                      e.dataTransfer.setData('taskId', task.id);
                    }}
                    onClick={() => setSelectedTaskId(task.id)}
                    className="kinetic-card kinetic-card-hover p-4 group cursor-grab active:cursor-grabbing bg-surface"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-medium px-2 py-0.5 rounded-md border ${task.priority === 'urgent' ? 'bg-red-50 text-red-700 border-red-200' : (task.priority === 'high' ? 'bg-surface-container text-on-surface border-outline-variant' : 'bg-surface text-on-surface-variant border-outline-variant')}`}>
                          {task.priority === 'urgent' ? 'Urgent' : (task.priority === 'high' ? 'High' : 'Normal')}
                        </span>
                        {task.categoryId && (
                          <span className="text-[9px] font-medium text-on-surface-variant px-1.5 py-0.5">
                            {getCategoryName(task.categoryId)}
                          </span>
                        )}
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 p-1 text-on-surface-variant hover:text-on-surface transition-all">
                        <MoreHorizontal size={14} />
                      </button>
                    </div>

                    <h3 className="text-sm font-semibold text-on-surface leading-snug tracking-tight group-hover:text-primary transition-colors mb-4 line-clamp-2 pr-2">
                      {task.title}
                    </h3>

                    <div className="flex justify-between items-center border-t border-outline-variant/40 pt-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-medium text-on-surface-variant">
                          {task.id}
                        </span>
                      </div>
                      {task.assignee ? (
                        <img src={task.assignee} className="w-5 h-5 rounded-full border border-outline-variant grayscale group-hover:grayscale-0 shadow-sm transition-opacity opacity-70 group-hover:opacity-100" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-surface border border-outline-variant border-dashed"></div>
                      )}
                    </div>
                  </motion.div>
                ))}
                
                {getColumnTasks(column.id).length === 0 && (
                   <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center opacity-40">
                      <div className={`p-3 rounded-full border border-outline-variant border-dashed mb-3 ${column.color}`}>
                        <column.icon size={20} strokeWidth={1} />
                      </div>
                      <p className="text-xs font-medium text-on-surface-variant">Drop directive</p>
                   </div>
                )}
              </div>
            </div>
          ))
        )}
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
    </div>
  );
};
