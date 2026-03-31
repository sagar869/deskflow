import React from 'react';
import { BarChart3, TrendingUp, PieChart, Activity, Zap, CheckCircle2, AlertCircle, Clock, Target, Rocket, History, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useTasks } from '../context/TaskContext';

export const Analytics: React.FC = () => {
  const { tasks, selectedProjectId, projects, sprints, activities } = useTasks();

  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];
  const projectTasks = tasks.filter(t => t.projectId === selectedProjectId);
  
  const stats = [
    { label: 'Project Progress', value: `${currentProject?.progress || 0}%`, sub: 'Overall Integrity', icon: Target, color: 'text-primary' },
    { label: 'Active Velocity', value: '94.2', sub: 'Operational Pulse', icon: Zap, color: 'text-tertiary' },
    { label: 'Issue Resolution', value: '88%', sub: 'Success Index', icon: CheckCircle2, color: 'text-green-500' },
    { label: 'System Uptime', value: '99.9h', sub: 'Archive Availability', icon: Rocket, color: 'text-secondary' },
  ];

  const statusDistribution = [
    { label: 'To Do', count: projectTasks.filter(t => t.status === 'todo').length, color: 'bg-on-surface' },
    { label: 'In Progress', count: projectTasks.filter(t => t.status === 'inprogress').length, color: 'bg-primary' },
    { label: 'In Review', count: projectTasks.filter(t => t.status === 'inreview').length, color: 'bg-tertiary' },
    { label: 'Completed', count: projectTasks.filter(t => t.status === 'done').length, color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-8 pb-32">
      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <nav className="flex items-center gap-2 mb-3">
            <span className="text-xs font-medium text-on-surface-variant tracking-wide">Intelligence</span>
            <span className="w-1 h-1 rounded-full bg-outline"></span>
            <span className="text-xs font-semibold text-on-surface tracking-wide">{currentProject?.name}</span>
          </nav>
          <h1 className="text-3xl font-semibold tracking-tight text-on-surface">Operational Intelligence</h1>
          <p className="text-sm text-on-surface-variant max-w-2xl mt-2 leading-relaxed">
            Real-time throughput metrics and burndown analysis for {currentProject?.name}.
          </p>
        </div>
        
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-4 py-2 bg-surface text-on-surface font-semibold text-xs rounded-xl border border-outline-variant shadow-sm hover:bg-surface-container transition-all">
             Generate PDF Report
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
            className={`p-6 rounded-2xl bg-surface-container border border-outline-variant shadow-sm flex flex-col justify-between h-36 hover:border-outline transition-colors cursor-default`}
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Burndown Chart Block */}
        <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <BarChart3 size={100} />
          </div>
          <div className="flex justify-between items-center mb-8 relative z-10">
            <div>
               <h3 className="text-lg font-semibold tracking-tight text-on-surface">Sprint Burndown</h3>
               <p className="text-xs font-medium text-on-surface-variant mt-1">Velocity and capacity trends.</p>
            </div>
            <span className="text-[10px] font-semibold text-on-surface bg-surface-container-high px-2 py-1 rounded-md border border-outline-variant shadow-sm">Target: 100%</span>
          </div>

          <div className="h-64 flex items-end gap-3 px-2 relative z-10 pt-4">
            {[80, 75, 70, 62, 55, 48, 40, 35, 28, 20, 15, 10, 5, 2].map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center group gap-2">
                <div 
                  className="w-full bg-surface-container-high rounded-t-lg group-hover:bg-on-surface/5 border-t border-x border-outline-variant/60 transition-all duration-300 relative" 
                  style={{ height: `${val * 0.8}%` }}
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-on-surface shadow-md -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>
            ))}
            {/* Visual Trend Line */}
            <div className="absolute top-4 left-6 right-6 bottom-0 border-b border-l border-outline-variant/30"></div>
          </div>
          
          <div className="mt-8 pt-4 border-t border-outline-variant/60 flex justify-between px-2">
            <span className="text-[10px] font-medium text-on-surface-variant">Archival Start</span>
            <span className="text-[10px] font-medium text-on-surface-variant">2026-03-31</span>
          </div>
        </div>

        {/* Issue Distribution Block */}
        <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant shadow-sm">
           <div className="mb-8">
              <h3 className="text-lg font-semibold tracking-tight text-on-surface">Directive Distribution</h3>
              <p className="text-xs font-medium text-on-surface-variant mt-1">Allocation across system states.</p>
           </div>
          
          <div className="space-y-6 pt-2">
            {statusDistribution.map((status, i) => (
              <div key={i} className="group">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-xs font-semibold text-on-surface tracking-tight uppercase opacity-80">{status.label}</span>
                  <span className="text-[11px] font-semibold text-on-surface-variant">{status.count} Units</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden border border-outline-variant/60">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(status.count / (projectTasks.length || 1)) * 100}%` }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: i * 0.1 }}
                    className={`h-full ${status.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-5 bg-surface-container-low border border-outline-variant rounded-2xl flex items-center justify-between group hover:border-outline transition-colors cursor-default">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-surface border border-outline-variant flex items-center justify-center text-on-surface shadow-sm">
                <TrendingUp size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-on-surface tracking-tight">System Health</p>
                <p className="text-[10px] font-medium text-on-surface-variant tracking-wide">Operational Integrity Index</p>
              </div>
            </div>
            <div className="text-2xl font-bold text-on-surface tracking-tighter">S+</div>
          </div>
        </div>
      </div>

      {/* Activity Logs Sidebar-like Archive */}
      <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant shadow-sm">
        <h3 className="text-lg font-semibold tracking-tight text-on-surface mb-8 flex items-center gap-3">
          <History className="text-on-surface-variant" size={20} />
          Analytical Pulse Log
        </h3>
        <div className="relative pl-6 space-y-8 border-l-2 border-outline-variant/80 ml-2">
          {activities.filter(a => a.projectId === selectedProjectId).slice(0, 10).map((activity) => (
            <div key={activity.id} className="relative group">
              <div className={`absolute -left-[1.95rem] top-1.5 w-3 h-3 rounded-full border-2 border-surface ${activity.color === 'primary' ? 'bg-on-surface' : (activity.color === 'tertiary' ? 'bg-tertiary' : 'bg-outline-variant')} z-10`}></div>
              <div className={`text-[10px] font-medium text-on-surface-variant mb-1`}>{activity.time}</div>
              <p className="text-sm text-on-surface font-medium leading-snug tracking-tight group-hover:text-primary transition-colors">{activity.text}</p>
            </div>
          ))}
          {activities.filter(a => a.projectId === selectedProjectId).length === 0 && (
            <p className="text-sm font-medium text-on-surface-variant italic opacity-60 pl-2">No analytical pulses detected.</p>
          )}
        </div>
      </div>
    </div>
  );
};
