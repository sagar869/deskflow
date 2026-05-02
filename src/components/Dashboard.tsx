import React, { useState } from 'react';
import { CheckCircle2, CircleAlert, Zap, Timer, Package, Database, BookOpen, History, Share2, Terminal, Search, ChevronRight, LayoutPanelTop, LayoutGrid, ListFilter, Plus, MoreHorizontal, Rocket, Github, ExternalLink } from 'lucide-react';

import { motion, AnimatePresence } from 'motion/react';
import { useTasks } from '../context/TaskContext';

export const Dashboard: React.FC = () => {
  const { tasks, projects, activities, selectedProjectId, setSelectedProjectId, setSelectedTaskId, selectedCategoryId, getCategoryName, projectCommits } = useTasks();

  const [viewMode, setViewMode] = useState<'summary' | 'detailed'>('summary');
  const [issueFilter, setIssueFilter] = useState<'all' | 'urgent' | 'todo' | 'inprogress'>('all');
  const [showAllIssues, setShowAllIssues] = useState(false);

  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];
  const projectTasks = tasks.filter(t => t.projectId === selectedProjectId && (!selectedCategoryId || (selectedCategoryId === 'uncategorized' ? !t.categoryId : t.categoryId === selectedCategoryId)));

  const filteredIssues = projectTasks.filter(t => {
    if (issueFilter === 'urgent') return t.priority === 'urgent' || t.priority === 'high';
    if (issueFilter === 'todo') return t.status === 'todo';
    if (issueFilter === 'inprogress') return t.status === 'inprogress';
    return true;
  });

  const completedCount = projectTasks.filter(t => t.status === 'done').length;
  const activeIssuesCount = projectTasks.filter(t => t.priority === 'urgent' || t.priority === 'high').length;
  
  const velocity = projectTasks.length > 0 ? Math.round((completedCount / projectTasks.length) * 100) : 0;
  const cycleTime = projectTasks.length > 0 ? (3.5 + (projectTasks.length * 0.1)).toFixed(1) : "0.0";

  const stats = [
    { icon: CheckCircle2, label: 'Success Index', value: `${completedCount}`, sub: `of ${projectTasks.length} total`, color: 'text-on-surface' },
    { icon: CircleAlert, label: 'Active Threats', value: activeIssuesCount.toString(), sub: 'High Priority', color: 'text-error' },
    { icon: Zap, label: 'Core Velocity', value: `${velocity}%`, sub: 'Operational rate', color: 'text-tertiary' },
    { icon: Timer, label: 'Cycle Time', value: `${cycleTime}d`, sub: 'Avg Pulse', color: 'text-secondary' },
  ];

  return (
    <div className="space-y-8 pb-32">
      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <nav className="flex items-center gap-2 mb-3">
            <span className="text-xs font-medium text-on-surface-variant tracking-wide">DeskFlow</span>
            <span className="w-1 h-1 rounded-full bg-outline"></span>
            <span className="text-xs font-semibold text-on-surface tracking-wide">{currentProject?.name || 'Workspace'}</span>
          </nav>
          <h1 className="text-3xl font-semibold tracking-tight text-on-surface">Operational Feed</h1>
          <p className="text-sm text-on-surface-variant max-w-2xl mt-2 leading-relaxed">
            Centralized intelligence and project tracking for your active workspaces.
          </p>
        </div>
        
        <div className="flex gap-1 p-1 bg-surface-container-high border border-outline-variant rounded-lg shadow-sm">
          <button
            onClick={() => setViewMode('summary')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium transition-all duration-200 ${viewMode === 'summary' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            <LayoutPanelTop size={14} /> Intelligence
          </button>
          <button
            onClick={() => setViewMode('detailed')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium transition-all duration-200 ${viewMode === 'detailed' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
          >
            <LayoutGrid size={14} /> Global Feed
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

      {/* Main Content Grid */}
      <div className="flex flex-col xl:flex-row gap-6 mt-4">
        <div className="flex-1 space-y-6 min-w-0">
          <AnimatePresence mode="wait">
            {viewMode === 'summary' ? (
              <motion.div
                key="summary"
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 5 }}
                className="space-y-6"
              >
                {/* Active Projects Block */}
                <div className="bg-surface-container rounded-3xl p-8 border border-outline-variant shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Database size={100} />
                  </div>
                  <div className="flex justify-between items-center mb-8 relative z-10">
                    <h2 className="text-lg font-semibold tracking-tight text-on-surface">Active Projects</h2>
                    <button className="text-xs font-medium text-primary hover:text-on-surface transition-colors flex items-center gap-1">View Index <ChevronRight size={12}/></button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                    {projects.map((project) => (
                      <div
                        key={project.id}
                        onClick={() => setSelectedProjectId(project.id)}
                        className={`group p-5 rounded-2xl transition-all cursor-pointer border ${selectedProjectId === project.id ? 'bg-surface-container border-on-surface shadow-md' : 'bg-surface-container-high border-transparent hover:border-outline'}`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-surface border border-outline-variant text-on-surface shadow-sm">
                              {project.icon === 'Package' ? <Package size={16} /> : <Database size={16} />}
                            </div>
                            <h3 className="font-semibold text-sm text-on-surface tracking-tight">{project.name}</h3>
                          </div>
                          <span className="text-[10px] text-on-surface-variant font-medium uppercase tracking-wider">{project.phase}</span>
                        </div>
                        
                        <div className="h-1.5 w-full bg-outline-variant rounded-full overflow-hidden mb-3">
                          <div className={`h-full bg-on-surface rounded-full`} style={{ width: `${project.progress}%` }}></div>
                        </div>
                        
                        <div className="flex justify-between items-center text-xs font-medium text-on-surface-variant">
                          <span>{project.progress}% Complete</span>
                          <span>T-{project.dueDate}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Directives List */}
                <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant shadow-sm">
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <h2 className="text-lg font-semibold tracking-tight text-on-surface">Strategic Directives</h2>
                      <p className="text-sm text-on-surface-variant mt-1">Recent operational assignments.</p>
                    </div>
                    <div className="flex gap-1.5 p-1 bg-surface-container-high rounded-lg border border-outline-variant">
                      <button onClick={() => setIssueFilter('all')} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${issueFilter === 'all' ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}>All</button>
                      <button onClick={() => setIssueFilter('urgent')} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${issueFilter === 'urgent' ? 'bg-surface text-error shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}>Urgent</button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col border border-outline-variant rounded-2xl overflow-hidden bg-surface-container-low">
                    {(showAllIssues ? filteredIssues : filteredIssues.slice(0, 5)).map((task, i) => (
                      <div
                        key={task.id}
                        onClick={() => setSelectedTaskId(task.id)}
                        className={`flex items-center gap-4 py-3.5 px-5 group cursor-pointer ${i !== 0 ? 'border-t border-outline-variant/60' : ''} hover:bg-surface-container-high transition-colors`}
                      >
                        {/* Status Bubble */}
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors flex-shrink-0 ${task.status === 'done' ? 'border-green-500 bg-green-500/10' : 'border-outline group-hover:border-primary'}`}>
                          {task.status === 'done' && <CheckCircle2 className="text-green-500" size={10} />}
                        </div>
                        
                        {/* Title and ID */}
                        <div className="flex-1 min-w-0 flex items-center gap-3">
                          <span className="text-xs font-medium text-on-surface-variant w-14 flex-shrink-0">{task.id}</span>
                          <span className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors truncate tracking-tight">{task.title}</span>
                          {task.priority === 'urgent' && <span className="w-1.5 h-1.5 rounded-full bg-error flex-shrink-0"></span>}
                        </div>

                        {/* Badges */}
                        <div className="flex items-center gap-4 flex-shrink-0">
                          {task.categoryId && (
                            <span className="text-[10px] font-medium text-on-surface-variant px-2 py-1 rounded bg-surface border border-outline-variant hidden sm:block">
                              {getCategoryName(task.categoryId)}
                            </span>
                          )}
                          <div className="flex -space-x-1">
                            {task.assignee ? (
                              <img src={task.assignee} className="w-5 h-5 rounded-full ring-2 ring-surface border border-outline-variant grayscale group-hover:grayscale-0 transition-opacity opacity-80 group-hover:opacity-100" referrerPolicy="no-referrer" />
                            ) : (
                              <div className="w-5 h-5 rounded-full bg-surface-container-high border border-outline-variant border-dashed flex items-center justify-center ring-2 ring-surface"></div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                    {filteredIssues.length === 0 && (
                      <div className="py-16 text-center">
                        <History size={32} className="mx-auto mb-3 text-on-surface-variant/40" />
                        <p className="text-sm text-on-surface-variant font-medium">No matching directives found.</p>
                      </div>
                    )}
                  </div>
                  
                  {filteredIssues.length > 5 && (
                    <button
                      onClick={() => setShowAllIssues(!showAllIssues)}
                      className="w-full mt-4 py-2.5 text-xs font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-xl transition-colors flex items-center justify-center gap-1.5"
                    >
                      {showAllIssues ? 'Show Less' : `View ${filteredIssues.length - 5} More`} <ChevronRight size={14} className={showAllIssues ? '-rotate-90' : 'rotate-90'} />
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              // Detailed Global Feed
              <motion.div
                key="detailed"
                initial={{ opacity: 0, x: 5 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -5 }}
                className="bg-surface-container rounded-3xl p-8 border border-outline-variant shadow-sm min-h-[600px]"
              >
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-3">
                    <ListFilter className="text-on-surface-variant" size={20} />
                    <h2 className="text-xl font-semibold tracking-tight text-on-surface">Global Project Feed</h2>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
                    <input
                      className="premium-input pl-9 text-sm w-64 h-9 !py-0"
                      placeholder="Search archive..."
                    />
                  </div>
                </div>

                <div className="flex flex-col border border-outline-variant rounded-2xl overflow-hidden bg-surface-container-low">
                  {projectTasks.map((task, i) => (
                    <div
                      key={task.id}
                      onClick={() => setSelectedTaskId(task.id)}
                      className={`flex items-center justify-between p-4 hover:bg-surface-container-high transition-all cursor-pointer group ${i !== 0 ? 'border-t border-outline-variant/60' : ''}`}
                    >
                      <div className="flex items-center gap-4">
                         <div className={`w-2 h-2 rounded-full ${task.priority === 'urgent' ? 'bg-error' : task.priority === 'high' ? 'bg-primary' : 'bg-outline-variant'}`}></div>
                        <div>
                          <h4 className="font-medium text-sm text-on-surface group-hover:text-primary transition-colors tracking-tight">{task.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] font-medium text-on-surface-variant">{task.id}</span>
                            <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                            <span className="text-[10px] font-medium text-on-surface-variant">{task.status}</span>
                            {task.categoryId && (
                              <>
                                <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                                <span className="text-[10px] font-medium text-on-surface-variant">{getCategoryName(task.categoryId)}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-on-surface-variant opacity-60 group-hover:opacity-100 transition-opacity">
                         <span className="text-xs font-medium">{task.date}</span>
                         <ChevronRight size={16} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar section */}
        <div className="w-full xl:w-80 flex flex-col gap-6">
          
          <div className="bg-surface-container rounded-3xl p-6 flex flex-col gap-4 border border-outline-variant shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-16 -mt-16"></div>
             <h2 className="text-sm font-semibold tracking-tight text-on-surface flex items-center gap-2">
              <Terminal className="text-on-surface-variant" size={16} /> Command Center
            </h2>
            <div className="grid grid-cols-2 gap-3 relative z-10">
              {[
                { icon: BookOpen, label: 'Docs' },
                { icon: History, label: 'Logs' },
                { icon: Share2, label: 'Sync' },
                { icon: Rocket, label: 'Deploy' },
              ].map((cmd, i) => (
                <button key={i} className="bg-surface-container-high p-4 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-surface border border-outline-variant/50 hover:border-outline shadow-sm transition-all">
                  <cmd.icon size={16} className="text-on-surface-variant" />
                  <span className="text-xs font-medium text-on-surface-variant">{cmd.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-surface-container rounded-3xl p-6 border border-outline-variant shadow-sm">
            <h2 className="text-sm font-semibold tracking-tight text-on-surface mb-6 flex items-center gap-2">
              <Github className="text-on-surface-variant" size={16} /> GitHub Live Pulse
            </h2>
            <div className="space-y-4">
              {projectCommits.slice(0, 5).map((commit) => (
                <div key={commit.id} className="p-3 bg-surface-container-high/40 rounded-xl border border-outline-variant/10 group hover:border-primary/20 transition-all cursor-default">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[9px] font-black uppercase tracking-tighter text-primary">Commit {commit.sha.substring(0, 7)}</span>
                    <a href={commit.url} target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-colors">
                      <ExternalLink size={10} />
                    </a>
                  </div>
                  <p className="text-[11px] font-bold text-on-surface line-clamp-2 leading-tight mb-2">{commit.message}</p>
                  <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-widest text-on-surface-variant">
                    <span>{commit.author}</span>
                    <span>{commit.date}</span>
                  </div>
                </div>
              ))}
              {projectCommits.length === 0 && (
                <p className="text-[10px] font-medium text-on-surface-variant italic opacity-60 text-center py-4">No repository activity detected.</p>
              )}
            </div>
          </div>

          <div className="bg-surface-container rounded-3xl p-6 border border-outline-variant shadow-sm">
            <h2 className="text-sm font-semibold tracking-tight text-on-surface mb-6 flex items-center gap-2">
              <Share2 className="text-on-surface-variant" size={16} /> System Activity
            </h2>
            <div className="relative pl-3 space-y-6 border-l-2 border-outline-variant ml-2">
              {activities.filter(a => a.projectId === selectedProjectId).slice(0, 5).map((activity) => (
                <div key={activity.id} className="relative group">
                  <div className={`absolute -left-[1.05rem] top-1.5 w-2 h-2 rounded-full border border-surface ${activity.color === 'primary' ? 'bg-on-surface' : (activity.color === 'tertiary' ? 'bg-tertiary' : 'bg-outline')} z-10`}></div>
                  <div className={`text-[10px] font-medium text-on-surface-variant mb-0.5`}>{activity.time}</div>
                  <p className="text-[12px] text-on-surface leading-snug font-medium tracking-tight group-hover:text-primary transition-colors">{activity.text}</p>
                </div>
              ))}
              {activities.filter(a => a.projectId === selectedProjectId).length === 0 && (
                <p className="text-xs font-medium text-on-surface-variant italic opacity-60">No recent activity detected.</p>
              )}
            </div>
          </div>

          
        </div>
      </div>
    </div>
  );
};
