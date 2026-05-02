import React, { useState } from 'react';
import { X, Calendar, User, Tag, Send, AlertCircle, Users, Rocket, Paperclip, Image as ImageIcon, Video, FileText, Trash2, Plus } from 'lucide-react';


import { motion, AnimatePresence } from 'motion/react';
import { useTasks, TaskStatus, TaskPriority } from '../context/TaskContext';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSprintId?: string;
}

export const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ isOpen, onClose, defaultSprintId }) => {
  const { addTask, members, selectedProjectId, defaultCategoryForModal, categories, sprints } = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [type, setType] = useState('Task');
  const [assigneeId, setAssigneeId] = useState('');
  const [reporterId, setReporterId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [selectedCatId, setSelectedCatId] = useState(defaultCategoryForModal || '');
  const [selectedSprintId, setSelectedSprintId] = useState(defaultSprintId || '');
  const [attachments, setAttachments] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);
  const [customLabel, setCustomLabel] = useState('');
  const [showCustomLabelInput, setShowCustomLabelInput] = useState(false);



  React.useEffect(() => {
    if (defaultCategoryForModal) {
      setSelectedCatId(defaultCategoryForModal);
    } else {
      setSelectedCatId('');
    }

    if (defaultSprintId) {
      setSelectedSprintId(defaultSprintId);
    }
  }, [defaultCategoryForModal, defaultSprintId]);

  const projectMembers = members.filter(m => m.projectId === selectedProjectId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const selectedMember = projectMembers.find(m => m.id === assigneeId);
    const selectedReporter = projectMembers.find(m => m.id === reporterId);

    addTask({
      title,
      description,
      status,
      priority,
      type,
      categoryId: selectedCatId || undefined,
      date: dueDate || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      assignee: selectedMember?.avatar,
      initials: selectedMember ? selectedMember.name.split(' ').map(n => n[0]).join('') : undefined,
      sprintId: selectedSprintId || undefined,
      reporter: selectedReporter?.avatar,
      attachments: attachments.length > 0 ? attachments : undefined,
      labels: selectedLabels.length > 0 ? selectedLabels : undefined
    });



    // Reset and close
    setTitle('');
    setDescription('');
    setStatus('todo');
    setPriority('medium');
    setType('Task');
    setAssigneeId('');
    setReporterId('');
    setDueDate('');
    setAttachments([]);
    setSelectedLabels([]);
    setCustomLabel('');
    onClose();
  };


  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setIsUploading(true);
    const newAttachments: any[] = [];
    let processed = 0;

    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        const type = file.type.startsWith('image/') ? 'image' : (file.type.startsWith('video/') ? 'video' : 'file');
        
        newAttachments.push({
          id: Math.random().toString(),
          name: file.name,
          url: url,
          type: type,
          size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
          time: 'Just now'
        });

        processed++;
        if (processed === files.length) {
          setAttachments(prev => [...prev, ...newAttachments]);
          setIsUploading(false);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(a => a.id !== id));
  };

  const addLabel = (label: string) => {
    if (label && !selectedLabels.includes(label)) {
      setSelectedLabels(prev => [...prev, label]);
    }
    setCustomLabel('');
    setShowCustomLabelInput(false);
  };

  const removeLabel = (label: string) => {
    setSelectedLabels(prev => prev.filter(l => l !== label));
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
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 m-auto w-full max-w-xl h-fit max-h-[95vh] bg-surface-container-low/80 backdrop-blur-xl z-[110] shadow-2xl rounded-2xl border border-outline-variant/10 flex flex-col overflow-hidden"
          >
            <form onSubmit={handleSubmit}>
              <header className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-on-primary">
                    <AlertCircle size={18} />
                  </div>
                  <h2 className="text-sm font-bold uppercase tracking-widest text-on-surface">Initialize New Directive</h2>
                </div>
                <button type="button" onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors">
                  <X size={20} />
                </button>
              </header>

              <div className="p-8 space-y-6 overflow-y-auto max-h-[75vh] custom-scrollbar">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Issue Type</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="premium-input w-full font-bold uppercase tracking-widest"
                    >
                      <option value="Story">Story</option>
                      <option value="Task">Task</option>
                      <option value="Bug">Bug</option>
                      <option value="Epic">Epic</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Due Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
                      <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className="premium-input w-full pl-11 font-bold uppercase tracking-widest"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Assigned Sprint</label>
                  <div className="relative">
                    <Rocket className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
                    <select
                      value={selectedSprintId}
                      onChange={(e) => setSelectedSprintId(e.target.value)}
                      className="premium-input w-full pl-11 font-bold uppercase tracking-widest appearance-none"
                    >
                      <option value="">No Active Sprint</option>
                      {sprints.filter(s => s.projectId === selectedProjectId).map(sprint => (
                        <option key={sprint.id} value={sprint.id}>{sprint.name} ({sprint.status})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Title</label>
                  <input
                    autoFocus
                    required
                    placeholder="Briefly describe the objective..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="premium-input w-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as TaskStatus)}
                      className="premium-input w-full font-bold uppercase tracking-widest"
                    >
                      <option value="backlog">Backlog</option>
                      <option value="todo">To Do</option>
                      <option value="inprogress">In Progress</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Priority</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as TaskPriority)}
                      className="premium-input w-full font-bold uppercase tracking-widest"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Assignee</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
                      <select
                        value={assigneeId}
                        onChange={(e) => setAssigneeId(e.target.value)}
                        className="premium-input w-full pl-11 font-bold uppercase tracking-widest appearance-none"
                      >
                        <option value="">Unassigned</option>
                        {projectMembers.map(member => (
                          <option key={member.id} value={member.id}>{member.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Reporter</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
                      <select
                        value={reporterId}
                        onChange={(e) => setReporterId(e.target.value)}
                        className="premium-input w-full pl-11 font-bold uppercase tracking-widest appearance-none"
                      >
                        <option value="">Select Reporter</option>
                        {projectMembers.map(member => (
                          <option key={member.id} value={member.id}>{member.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Description</label>
                  <textarea
                    placeholder="Provide detailed instructions for the operative..."
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="premium-input w-full resize-none leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Category</label>
                    <div className="relative">
                      <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
                      <select
                        value={selectedCatId}
                        onChange={(e) => setSelectedCatId(e.target.value)}
                        className="premium-input w-full pl-11 font-bold uppercase tracking-widest appearance-none"
                      >
                        <option value="">Uncategorized</option>
                        {categories.map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Labels / Tags</label>
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2 mb-2">
                        {selectedLabels.map(label => (
                          <span key={label} className="flex items-center gap-1.5 px-2 py-1 rounded bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20">
                            {label}
                            <button type="button" onClick={() => removeLabel(label)} className="hover:text-on-surface">
                              <X size={10} />
                            </button>
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex gap-2">
                        <select
                          onChange={(e) => {
                            if (e.target.value === 'custom') {
                              setShowCustomLabelInput(true);
                            } else if (e.target.value) {
                              addLabel(e.target.value);
                              e.target.value = '';
                            }
                          }}
                          className="premium-input flex-1 font-bold uppercase tracking-widest text-[10px]"
                        >
                          <option value="">Select Label</option>
                          <option value="Frontend">Frontend</option>
                          <option value="Backend">Backend</option>
                          <option value="Design">Design</option>
                          <option value="API">API</option>
                          <option value="custom">+ Add Custom...</option>
                        </select>

                        {showCustomLabelInput && (
                          <div className="flex-1 flex gap-2">
                            <input
                              placeholder="New label..."
                              value={customLabel}
                              onChange={(e) => setCustomLabel(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addLabel(customLabel))}
                              className="premium-input flex-1 font-bold uppercase tracking-widest text-[10px]"
                            />
                            <button
                              type="button"
                              onClick={() => addLabel(customLabel)}
                              className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-on-primary shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1 flex items-center gap-2">
                    <Paperclip size={12} /> Tactical Media Evidence
                  </label>
                  
                  <div className="grid grid-cols-1 gap-4">
                    <div className="flex flex-wrap gap-3">
                      {attachments.map((file) => (
                        <div key={file.id} className="relative w-20 h-20 bg-surface-container-high rounded-xl border border-outline-variant/10 overflow-hidden group">
                          {file.type === 'image' ? (
                            <img src={file.url} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              {file.type === 'video' ? <Video size={24} className="text-on-surface-variant" /> : <FileText size={24} className="text-on-surface-variant" />}
                            </div>
                          )}
                          <button 
                            type="button"
                            onClick={() => removeAttachment(file.id)}
                            className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                      
                      <label className="w-20 h-20 bg-surface-container border-2 border-dashed border-outline-variant/20 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 hover:bg-surface-container-high transition-all group">
                        <div className="flex flex-col items-center gap-1">
                          <Plus size={16} className="text-on-surface-variant group-hover:text-primary transition-colors" />
                          <span className="text-[8px] font-black uppercase tracking-tighter text-on-surface-variant">Add Media</span>
                        </div>
                        <input 
                          type="file" 
                          multiple 
                          accept="image/*,video/*" 
                          onChange={handleFileSelect} 
                          className="hidden" 
                        />
                      </label>
                    </div>
                    
                    {isUploading && (
                      <div className="flex items-center gap-2 text-[10px] font-bold text-primary animate-pulse">
                        <div className="w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                        ENCRYPTING MEDIA ASSETS...
                      </div>
                    )}
                  </div>
                </div>
              </div>



              <footer className="p-6 bg-surface-container-high border-t border-outline-variant/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="premium-btn premium-btn-secondary uppercase tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="premium-btn premium-btn-primary uppercase tracking-widest"
                >
                  <Send size={14} />
                  Authorize Directive
                </button>
              </footer>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
