import React, { useState, useRef } from 'react';
import { X, Calendar, User, Tag, Send, AlertCircle, Users, CheckCircle2, MoreHorizontal, History, Trash2, MessageSquare, Clock, Plus, Paperclip, Image as ImageIcon, Video, FileText, Play, Download, Zap, ChevronDown, Github, ExternalLink } from 'lucide-react';

import { motion, AnimatePresence } from 'motion/react';
import { useTasks, TaskStatus, TaskPriority, TaskAttachment } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';

export const TaskDetail: React.FC = () => {
  const { tasks, selectedTaskId, setSelectedTaskId, updateTask, deleteTask, members, selectedProjectId, addComment, addAttachment, categories, getCategoryName, sprints } = useTasks();
  const { user: currentUser } = useAuth();
  const [commentText, setCommentText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const task = tasks.find(t => t.id === selectedTaskId);
  if (!task) return null;

  const projectMembers = members.filter(m => m.projectId === selectedProjectId);

  const handleUpdateStatus = (status: TaskStatus) => {
    updateTask(task.id, { status });
  };

  const handleSendComment = () => {
    if (!commentText || !currentUser) return;
    addComment(task.id, {
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      text: commentText
    });
    setCommentText('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const url = event.target?.result as string;
      const type = file.type.startsWith('image/') ? 'image' : (file.type.startsWith('video/') ? 'video' : 'file');

      addAttachment(task.id, {
        name: file.name,
        url: url,
        type: type as any,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      {selectedTaskId && (
        <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTaskId(null)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-2xl bg-surface-container-low/80 backdrop-blur-xl z-[110] shadow-2xl border-l border-outline-variant/10 flex flex-col overflow-hidden"
            >
            <header className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-high/50">
              <div className="flex items-center gap-4">
                <div className="bg-surface-container-lowest px-3 py-1 rounded text-[10px] font-black text-primary border border-primary/20 shadow-sm uppercase tracking-tighter">{task.id}</div>
                <div className="h-1 w-1 rounded-full bg-outline"></div>
                <div className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">{task.type} Branch</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { if (confirm('Delete directive?')) { deleteTask(task.id); setSelectedTaskId(null); } }}
                  className="p-2 text-on-surface-variant hover:text-error transition-all"
                >
                  <Trash2 size={20} />
                </button>
                <button onClick={() => setSelectedTaskId(null)} className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
                  <X size={24} />
                </button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-12">
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-2 h-2 rounded-full ${
                    task.status === 'done' ? 'bg-green-500 shadow-green-500/50' : 
                    task.status === 'inprogress' ? 'bg-tertiary shadow-tertiary/50' :
                    task.status === 'inreview' ? 'bg-secondary shadow-secondary/50' :
                    'bg-primary shadow-primary/50'
                  } shadow-lg ring-4 ring-primary/10`}></div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                      Operational Status: <span className="text-on-surface">
                        {task.status === 'backlog' ? 'Backlog' :
                         task.status === 'todo' ? 'To Do' : 
                         task.status === 'inprogress' ? 'In Progress' : 
                         task.status === 'inreview' ? 'In Review' : 
                         task.status === 'done' ? 'Completed' : task.status}
                      </span>
                    </span>

                    {task.categoryId && (
                      <div className="flex items-center">
                        <span className="w-1 h-1 rounded-full bg-outline-variant mx-2"></span>
                        <select
                          value={task.categoryId || ''}
                          onChange={(e) => updateTask(task.id, { categoryId: e.target.value || undefined })}
                          className="bg-transparent border-none text-[10px] font-black text-secondary focus:ring-0 p-0 hover:text-primary transition-colors appearance-none cursor-pointer uppercase tracking-widest"
                        >
                          <option value="">Uncategorized</option>
                          {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </div>
                
                <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-6 leading-tight select-text">{task.title}</h2>
                
                <div className="flex flex-wrap gap-8 py-8 border-y border-outline-variant/5">
                  <div className="space-y-1.5 min-w-[120px]">
                    <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant block">Personnel</span>
                    <div className="flex items-center gap-3 group">
                      <div className="w-8 h-8 rounded-lg overflow-hidden bg-surface-container-lowest border border-outline-variant/10 group-hover:border-primary transition-all">
                        <img src={task.assignee || 'https://ui-avatars.com/api/?name=U&background=random'} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                      </div>
                      <span className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors">Assignee</span>
                    </div>
                  </div>
                  
                  <div className="space-y-1.5 min-w-[100px]">
                    <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant block">Priority</span>
                    <div className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded inline-block ${task.priority === 'urgent' ? 'bg-error/10 text-error border border-error/20' : (task.priority === 'high' ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-surface-container-lowest text-on-surface-variant')}`}>
                      {task.priority}
                    </div>
                  </div>
                  
                  <div className="space-y-1.5 min-w-[100px]">
                    <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant block">Archival Date</span>
                    <div className="flex items-center gap-2 text-xs font-bold text-on-surface">
                      <Calendar size={14} className="text-on-surface-variant" />
                      {task.date}
                    </div>
                  </div>
                  
                  <div className="space-y-1.5 min-w-[120px]">
                    <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant block">Sprint Assignment</span>
                    <div className="relative">
                      <select
                        value={task.sprintId || ''}
                        onChange={(e) => updateTask(task.id, { sprintId: e.target.value || undefined })}
                        className="bg-transparent border-none text-xs font-bold text-on-surface focus:ring-0 p-0 hover:text-primary transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">No Active Sprint</option>
                        {sprints.filter(s => s.projectId === selectedProjectId).map(sprint => (
                          <option key={sprint.id} value={sprint.id}>{sprint.name} ({sprint.status})</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-primary" />
                  <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Mission Directive</h3>
                </div>
                <div className="bg-surface-container-high/20 p-6 rounded-2xl border border-outline-variant/5">
                  <p className="text-sm font-medium text-on-surface leading-relaxed whitespace-pre-wrap select-text">
                    {task.description || 'No detailed directive provided for this mission.'}
                  </p>
                </div>
              </section>


              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-high/30 p-4 rounded-xl border border-outline-variant/5">
                  <div className="flex items-center gap-2 mb-2 text-on-surface-variant">
                    <Clock size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Time Tracking</span>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="text-xl font-black text-on-surface leading-none">{task.loggedTime || 0}h</span>
                    <span className="text-[10px] font-bold text-on-surface-variant opacity-50 pb-0.5">/ {task.estimatedTime || 0}h Est.</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-highest rounded-full mt-3 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(((task.loggedTime || 0) / (task.estimatedTime || 1)) * 100, 100)}%` }}
                      className={`h-full ${((task.loggedTime || 0) > (task.estimatedTime || 0)) ? 'bg-error' : 'bg-primary'}`}
                    />
                  </div>
                </div>

                <div className="bg-surface-container-high/30 p-4 rounded-xl border border-outline-variant/5">
                  <div className="flex items-center gap-2 mb-2 text-on-surface-variant">
                    <Zap size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Cycle Velocity</span>
                  </div>
                  <span className="text-xl font-black text-on-surface leading-none">Optimal</span>
                  <p className="text-[8px] font-bold text-green-500 uppercase tracking-tighter mt-1">Normal Spectrum</p>
                </div>
              </div>

              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <Tag size={18} className="text-secondary" />
                  <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Custom Operational Attributes</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {(task.customFields || []).map((field: any, idx: number) => (
                    <div key={idx} className="bg-surface-container-low px-4 py-3 rounded-lg border border-outline-variant/10 flex justify-between items-center group">
                      <div>
                        <p className="text-[8px] font-black text-on-surface-variant uppercase tracking-tighter mb-0.5">{field.key}</p>
                        <p className="text-xs font-bold text-on-surface">{field.value}</p>
                      </div>
                      <ChevronDown size={14} className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-all" />
                    </div>
                  ))}
                  <button className="border-2 border-dashed border-outline-variant/20 rounded-lg p-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:border-primary/50 hover:text-primary transition-all flex items-center justify-center gap-2">
                    <Plus size={14} /> Add Attribute
                  </button>
                </div>
              </section>

              <section className="space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Paperclip size={18} className="text-tertiary" />
                    <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Media Attachments</h3>
                  </div>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/10 px-3 py-1.5 rounded-lg transition-all"
                  >
                    <Plus size={14} /> Authorize Media
                  </button>
                  <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*,video/*" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {task.attachments?.map((attachment) => (
                    <motion.div
                      key={attachment.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-surface-container-high rounded-2xl border border-outline-variant/10 overflow-hidden group shadow-sm"
                    >
                      <div className="aspect-video bg-surface-container-lowest relative flex items-center justify-center overflow-hidden">
                        {attachment.type === 'image' ? (
                          <img src={attachment.url} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                        ) : attachment.type === 'video' ? (
                          <div className="w-full h-full bg-black flex items-center justify-center">
                            <Video className="text-white/20" size={40} />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-on-primary shadow-xl">
                                <Play size={20} fill="currentColor" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <FileText className="text-on-surface-variant opacity-20" size={40} />
                        )}
                      </div>
                      <div className="p-4 flex justify-between items-center">
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold text-on-surface truncate pr-2">{attachment.name}</p>
                          <p className="text-[8px] font-black uppercase text-on-surface-variant tracking-widest mt-0.5 opacity-50">{attachment.size}</p>
                        </div>
                        <a href={attachment.url} download={attachment.name} className="p-2 bg-surface-container-low text-on-surface-variant hover:text-primary rounded-lg transition-all">
                          <Download size={14} />
                        </a>
                      </div>
                    </motion.div>
                  ))}
                  {(!task.attachments || task.attachments.length === 0) && (
                    <div className="col-span-2 py-12 text-center border-2 border-dashed border-outline-variant/10 rounded-2xl opacity-30">
                      <ImageIcon className="mx-auto mb-4" size={32} />
                      <p className="text-[10px] font-black uppercase tracking-widest leading-relaxed">No high-fidelity media authorized.<br />Upload tactical images or operational footage.</p>
                    </div>
                  )}
                </div>
              </section>

              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <Github size={18} className="text-on-surface" />
                  <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Code Integrations</h3>
                </div>
                
                <div className="space-y-3">
                  {task.commits?.map((commit) => (
                    <div key={commit.id} className="bg-surface-container-high/40 p-4 rounded-xl border border-outline-variant/10 group hover:border-primary/20 transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded bg-on-surface text-surface flex items-center justify-center">
                            <Github size={12} />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-tighter text-on-surface-variant">Commit {commit.sha.substring(0, 7)}</span>
                        </div>
                        <a href={commit.url} target="_blank" rel="noopener noreferrer" className="p-1 text-on-surface-variant hover:text-primary transition-colors">
                          <ExternalLink size={14} />
                        </a>
                      </div>
                      <p className="text-xs font-bold text-on-surface mb-2 leading-snug">{commit.message}</p>
                      <div className="flex items-center gap-3">
                        <span className="text-[9px] font-black uppercase tracking-widest text-primary">{commit.author}</span>
                        <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                        <span className="text-[9px] font-medium text-on-surface-variant uppercase">{commit.date}</span>
                      </div>
                    </div>
                  ))}
                  {(!task.commits || task.commits.length === 0) && (
                    <div className="py-8 text-center border-2 border-dashed border-outline-variant/10 rounded-2xl opacity-30">
                      <Github className="mx-auto mb-3" size={24} />
                      <p className="text-[10px] font-black uppercase tracking-widest">No code commits linked.<br />Mention <span className="text-primary">{task.id}</span> in your commit message.</p>
                    </div>
                  )}
                </div>
              </section>


              <section className="space-y-8 pb-20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageSquare size={18} className="text-secondary" />
                    <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant">Communications Hub</h3>
                  </div>
                  <span className="text-[9px] font-black uppercase text-on-surface-variant bg-surface-container-high px-3 py-1 rounded-full">{task.comments?.length || 0} Transmission{task.comments?.length !== 1 ? 's' : ''}</span>
                </div>

                <div className="space-y-6">
                  {task.comments?.map((comment) => (
                    <div key={comment.id} className="flex gap-4 group">
                      <div className="w-10 h-10 rounded-xl overflow-hidden border border-outline-variant/10 shadow-sm flex-shrink-0">
                        <img src={comment.userAvatar} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                      </div>
                      <div className="flex-1 space-y-1 bg-surface-container-high/20 p-4 rounded-xl border border-outline-variant/5">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-black uppercase tracking-widest text-primary">{comment.userName}</span>
                          <span className="text-[9px] font-medium text-on-surface-variant uppercase flex items-center gap-1 opacity-50"><Clock size={10} /> {comment.time}</span>
                        </div>
                        <p className="text-sm text-on-surface font-medium leading-relaxed">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6 relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-surface-container-lowest rounded-lg border border-outline-variant/10 shadow-sm group-focus-within:border-primary transition-all">
                    <img src={currentUser?.avatar} className="w-5 h-5 rounded-full grayscale group-focus-within:grayscale-0" />
                  </div>
                  <input
                    placeholder="Authorize new communication..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendComment()}
                    className="w-full bg-surface-container-high border-none rounded-2xl pl-16 pr-14 py-5 text-sm font-medium focus:ring-1 focus:ring-primary text-on-surface italic shadow-inner"
                  />
                  <button
                    onClick={handleSendComment}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-primary text-on-primary rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </section>
            </div>

            <footer className="p-8 bg-surface-container-high border-t border-outline-variant/10 flex flex-wrap gap-3 items-center bg-surface-container-highest/20">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleUpdateStatus('todo')}
                  className={`px-6 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all border ${task.status === 'todo' ? 'bg-primary text-on-primary border-primary shadow-lg shadow-primary/20' : 'bg-surface-container-high text-on-surface-variant border-outline-variant/10 hover:bg-surface-bright'}`}
                >To Do</button>
                <button
                  onClick={() => handleUpdateStatus('inprogress')}
                  className={`px-6 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all border ${task.status === 'inprogress' ? 'bg-tertiary text-on-tertiary border-tertiary shadow-lg shadow-tertiary/20' : 'bg-surface-container-high text-on-surface-variant border-outline-variant/10 hover:bg-surface-bright'}`}
                >In Progress</button>
                <button
                  onClick={() => handleUpdateStatus('inreview')}
                  className={`px-6 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all border ${task.status === 'inreview' ? 'bg-secondary text-on-secondary border-secondary shadow-lg shadow-secondary/20' : 'bg-surface-container-high text-on-surface-variant border-outline-variant/10 hover:bg-surface-bright'}`}
                >In Review</button>
                <button
                  onClick={() => handleUpdateStatus('done')}
                  className={`px-6 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all border ${task.status === 'done' ? 'bg-green-500 text-on-primary border-green-500 shadow-lg shadow-green-500/20' : 'bg-surface-container-high text-on-surface-variant border-outline-variant/10 hover:bg-surface-bright'}`}
                >Completed</button>
              </div>
            </footer>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
