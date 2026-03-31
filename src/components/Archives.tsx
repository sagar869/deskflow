import React from 'react';
import { Archive, Search, Filter, MoreHorizontal, Download, Lock, CheckCircle2, Calendar, FileText, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useTasks } from '../context/TaskContext';

export const Archives: React.FC = () => {
  const { tasks, setSelectedTaskId, selectedProjectId, projects } = useTasks();

  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];
  const completedTasks = tasks.filter(t => t.status === 'done' && t.projectId === selectedProjectId);

  const stats = [
    { label: 'Archived Directives', value: completedTasks.length.toString().padStart(2, '0'), sub: 'Historical Records', icon: Archive, color: 'text-primary' },
    { label: 'System Integrity', value: '100%', sub: 'Immutable Pulse', icon: Lock, color: 'text-tertiary' },
    { label: 'Export Status', value: 'Ready', sub: 'Sync Available', icon: Download, color: 'text-secondary' },
    { label: 'Archive Version', value: 'v1.4', sub: 'Last Build', icon: FileText, color: 'text-on-surface' },
  ];

  return (
    <div className="space-y-8 pb-32">
      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <nav className="flex items-center gap-2 mb-3">
            <span className="text-xs font-medium text-on-surface-variant tracking-wide">DeskFlow</span>
            <span className="w-1 h-1 rounded-full bg-outline"></span>
            <span className="text-xs font-semibold text-on-surface tracking-wide">{currentProject?.name}</span>
          </nav>
          <h1 className="text-3xl font-semibold tracking-tight text-on-surface">Historical Records</h1>
          <p className="text-sm text-on-surface-variant max-w-2xl mt-2 leading-relaxed">
            The DeskFlow Archive contains all finalized project directives. These records are immutable for system integrity audits.
          </p>
        </div>
        
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-semibold text-xs rounded-xl shadow-sm hover:opacity-90 transition-opacity">
              <Download size={14} /> Bulk Export Archive
           </button>
        </div>
      </section>

      {/* KPI Stats */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-6 rounded-2xl bg-surface-container border border-outline-variant shadow-sm flex flex-col justify-between h-36 hover:border-outline transition-colors cursor-default"
          >
            <div className="flex justify-between items-start">
              <span className="text-xs font-medium text-on-surface-variant tracking-wide">{stat.label}</span>
              <stat.icon size={16} className={`${stat.color} opacity-80`} />
            </div>
            <div>
              <div className="text-3xl font-semibold tracking-tight text-on-surface">{stat.value}</div>
              <div className="text-xs font-medium text-on-surface-variant mt-1">{stat.sub}</div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Main Content Grid */}
      <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <Archive className="text-on-surface-variant" size={20} />
            <h2 className="text-lg font-semibold tracking-tight text-on-surface">Archived Directives Archive</h2>
          </div>
          <div className="flex gap-3">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
                <input
                  className="premium-input pl-9 text-xs w-64 h-9 !py-0"
                  placeholder="Filter archived history..."
                />
             </div>
             <button className="p-2 border border-outline-variant rounded-xl bg-surface-container-high hover:bg-surface transition-colors shadow-sm text-on-surface-variant">
                <Filter size={18} />
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {completedTasks.map((task, i) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedTaskId(task.id)}
              className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant/60 shadow-sm flex flex-col gap-5 cursor-pointer hover:bg-surface hover:border-outline transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-green-500 opacity-20 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-50/50 flex items-center justify-center border border-green-200/50 shadow-sm">
                  <CheckCircle2 className="text-green-500" size={24} strokeWidth={2.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-semibold text-on-surface-variant tracking-wider uppercase mb-1 block">Directive {task.id}</span>
                  <h3 className="font-semibold text-sm text-on-surface leading-tight truncate tracking-tight">{task.title}</h3>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-1">
                 <div className="p-2 rounded-lg bg-surface border border-outline-variant/60 flex items-center justify-center gap-2 shadow-sm">
                    <Calendar size={12} className="text-on-surface-variant" />
                    <span className="text-[10px] font-semibold text-on-surface tracking-tight">{task.date}</span>
                 </div>
                 <div className="p-2 rounded-lg bg-surface border border-outline-variant/60 flex items-center justify-center gap-2 shadow-sm">
                    <FileText size={12} className="text-on-surface-variant" />
                    <span className="text-[10px] font-semibold text-on-surface tracking-tight uppercase">Immutable</span>
                 </div>
              </div>
              
              <div className="flex items-center justify-end mt-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                 Review Record <ChevronRight size={14} />
              </div>
            </motion.div>
          ))}

          {completedTasks.length === 0 && (
             <div className="col-span-full py-24 flex flex-col items-center justify-center border border-dashed border-outline-variant rounded-2xl bg-surface-container-high/20 opacity-60">
                <Archive size={40} className="text-on-surface-variant mb-4" />
                <h3 className="text-base font-semibold tracking-tight text-on-surface">No Historical Records Detection</h3>
                <p className="text-xs font-medium text-on-surface-variant mt-1">Directives must be finalized to appear in archive.</p>
             </div>
          )}

          <div className="border border-dashed border-outline-variant/60 flex flex-col items-center justify-center p-8 bg-surface-container/30 rounded-2xl shadow-sm min-h-[220px] opacity-60">
            <Lock size={24} className="text-on-surface-variant mb-4" />
            <p className="text-xs font-semibold text-on-surface-variant text-center leading-relaxed">Immutable Historical Database<br/>No active modifications permitted.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
