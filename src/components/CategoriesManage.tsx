import React, { useState } from 'react';
import {
  FolderTree, LayoutGrid, List, Target, Zap, CheckCircle2, ChevronDown, ChevronUp, MoreHorizontal, Timer
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks, TaskStatus } from '../context/TaskContext';

interface CategoriesManageProps {
  setActiveTab: (tab: string) => void;
}

export const CategoriesManage: React.FC<CategoriesManageProps> = ({ setActiveTab }) => {
  const { categories, tasks, setSelectedTaskId, updateTaskStatus } = useTasks();

  const [catViewMode, setCatViewMode] = useState<Record<string, 'kanban' | 'list'>>({});
  const [catShowAll, setCatShowAll] = useState<Record<string, boolean>>({});
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>(
    categories.reduce((acc, cat) => ({ ...acc, [cat.id]: true }), {})
  );

  const toggleExpand = (id: string) => {
    setExpandedCats(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCatView = (catId: string, mode: 'kanban' | 'list') => {
    setCatViewMode(prev => ({ ...prev, [catId]: mode }));
  };

  const toggleCatShowAll = (catId: string) => {
    setCatShowAll(prev => ({ ...prev, [catId]: !prev[catId] }));
  };

  const columns: { id: TaskStatus; label: string; color: string; icon: any }[] = [
    { id: 'todo', label: 'To Do', color: 'text-on-surface', icon: Target },
    { id: 'inprogress', label: 'In Progress', color: 'text-primary', icon: Zap },
    { id: 'inreview', label: 'In Review', color: 'text-tertiary', icon: Timer },
    { id: 'done', label: 'Completed', color: 'text-green-500', icon: CheckCircle2 },
  ];

  return (
    <div className="space-y-8 pb-32">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-on-surface flex items-center gap-3">
            <FolderTree className="text-on-surface-variant" size={24} />
            Category Operational Matrix
          </h1>
          <p className="text-sm font-medium text-on-surface-variant mt-2">
            Category-wise task distribution and module tracking
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {categories.map((category) => {
          const categoryTasks = tasks.filter(t => t.categoryId === category.id);
          const viewMode = catViewMode[category.id] || 'kanban';
          const isExpanded = expandedCats[category.id] ?? true;
          const showAll = catShowAll[category.id];
          const displayedTasks = showAll ? categoryTasks : categoryTasks.slice(0, 3);

          return (
            <div key={category.id} className="space-y-4">
              <div className="flex items-center justify-between bg-surface px-6 py-4 rounded-2xl border border-outline-variant shadow-sm">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleExpand(category.id)}
                    className="p-1.5 rounded-lg hover:bg-surface-container transition-colors text-on-surface-variant"
                  >
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  <h3 className="text-lg font-semibold text-on-surface tracking-tight flex items-center gap-3">
                    {category.name}
                    <span className="text-[10px] font-medium text-on-surface-variant bg-surface px-2 py-0.5 rounded-md border border-outline-variant shadow-sm">
                      {categoryTasks.length} Directives
                    </span>
                  </h3>
                </div>

                <div className="flex bg-surface-container-high p-1 rounded-xl border border-outline-variant/60 shadow-sm">
                  <button
                    onClick={() => toggleCatView(category.id, 'kanban')}
                    className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-2 text-xs font-semibold ${viewMode === 'kanban' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
                  >
                    <LayoutGrid size={14} /> Kanban
                  </button>
                  <button
                    onClick={() => toggleCatView(category.id, 'list')}
                    className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-2 text-xs font-semibold ${viewMode === 'list' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
                  >
                    <List size={14} /> List
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    {viewMode === 'kanban' ? (
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {columns.map(col => {
                          const colTasks = categoryTasks.filter(t => t.status === col.id);
                          const tasksToShow = showAll ? colTasks : colTasks.slice(0, 3);
                          return (
                            <div
                              key={col.id}
                              className="bg-surface/50 rounded-3xl p-5 border border-outline-variant/60 shadow-sm"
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
                                if (taskId) updateTaskStatus(taskId, col.id);
                              }}
                            >
                              <div className="flex items-center gap-2 mb-4">
                                <col.icon size={14} strokeWidth={2.5} className={col.color} />
                                <span className="text-xs font-semibold tracking-wide text-on-surface leading-none opacity-80 uppercase">{col.label}</span>
                                <span className="ml-auto text-[10px] font-medium px-2 py-0.5 rounded-md border text-on-surface-variant bg-surface border-outline-variant">{colTasks.length}</span>
                              </div>
                              <div className="space-y-3">
                                {tasksToShow.map(task => (
                                  <div
                                    key={task.id}
                                    draggable
                                    onDragStart={(e: any) => e.dataTransfer.setData('taskId', task.id)}
                                    onClick={() => setSelectedTaskId(task.id)}
                                    className="kinetic-card kinetic-card-hover p-4 group cursor-grab active:cursor-grabbing bg-surface"
                                  >
                                    <h5 className="text-sm font-semibold text-on-surface tracking-tight group-hover:text-primary transition-colors leading-snug">{task.title}</h5>
                                    <div className="flex items-center justify-between mt-4">
                                      <span className="text-[10px] font-medium text-on-surface-variant">{task.id}</span>
                                      {task.assignee && <img src={task.assignee} className="w-5 h-5 rounded-full grayscale group-hover:grayscale-0 shadow-sm border border-outline-variant transition-all" />}
                                    </div>
                                  </div>
                                ))}
                                {colTasks.length === 0 && <div className="py-8 text-center text-xs font-medium text-on-surface-variant opacity-50">Empty Sector</div>}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="bg-surface rounded-2xl border border-outline-variant overflow-hidden shadow-sm">
                        <div className="grid grid-cols-[100px_1fr_120px_40px] gap-4 px-6 py-4 bg-surface-container border-b border-outline-variant/60">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant">Directive</span>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant">Instruction Set</span>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant text-center">Status</span>
                          <span></span>
                        </div>
                        <div className="divide-y divide-outline-variant/60">
                          {displayedTasks.map(task => (
                            <div
                              key={task.id}
                              onClick={() => setSelectedTaskId(task.id)}
                              className="grid grid-cols-[100px_1fr_120px_40px] gap-4 px-6 py-4 items-center hover:bg-surface-container-high transition-colors cursor-pointer group"
                            >
                              <span className="text-[10px] font-medium text-on-surface-variant px-2 py-1 bg-surface rounded border border-outline-variant text-center">{task.id}</span>
                              <span className="text-[13px] font-medium text-on-surface truncate group-hover:text-primary transition-colors tracking-tight">{task.title}</span>
                              <div className="flex justify-center">
                                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-md border ${task.status === 'done' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-surface text-on-surface-variant border-outline-variant'}`}>{task.status}</span>
                              </div>
                              <button className="opacity-0 group-hover:opacity-100 p-1 text-on-surface-variant hover:text-on-surface transition-all"><MoreHorizontal size={14} /></button>
                            </div>
                          ))}
                          {categoryTasks.length === 0 && <div className="py-12 text-center text-sm font-medium text-on-surface-variant opacity-60">No active directives for this module.</div>}
                        </div>
                      </div>
                    )}

                    {categoryTasks.length > 3 && (
                      <button
                        onClick={() => toggleCatShowAll(category.id)}
                        className="w-full py-3 bg-surface hover:bg-surface-container-high rounded-xl text-xs font-semibold text-on-surface-variant hover:text-on-surface transition-colors flex items-center justify-center gap-2 border border-outline-variant shadow-sm mt-4"
                      >
                        {showAll ? (
                          <><ChevronUp size={14} /> Consolidate Category Archive</>
                        ) : (
                          <><ChevronDown size={14} /> Expand Full Category Matrix ({categoryTasks.length} Directives)</>
                        )}
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {categories.length === 0 && (
          <div className="py-24 flex flex-col items-center justify-center border border-outline-variant/50 border-dashed rounded-[2rem] bg-surface/30">
            <FolderTree size={48} className="text-on-surface-variant opacity-40 mb-4" />
            <h3 className="text-lg font-semibold tracking-tight text-on-surface mb-1">Operational Void</h3>
            <p className="text-sm font-medium text-on-surface-variant">No categories identified in the current sector.</p>
          </div>
        )}
      </div>
    </div>
  );
};
