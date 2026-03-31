import React, { useState } from 'react';
import { X, Calendar, User, Tag, Send, AlertCircle, Users, Rocket } from 'lucide-react';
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
      reporter: selectedReporter?.avatar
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
    onClose();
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
                    <div className="relative">
                      <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
                      <input
                        placeholder="e.g. backend, frontend..."
                        className="premium-input w-full pl-11 font-bold uppercase tracking-widest"
                      />
                    </div>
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
