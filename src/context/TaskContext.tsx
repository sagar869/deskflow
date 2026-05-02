import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

export type TaskStatus = 'backlog' | 'todo' | 'inprogress' | 'inreview' | 'done';
export type TaskPriority = 'urgent' | 'high' | 'medium' | 'low';
export type SprintStatus = 'planned' | 'active' | 'completed';

export interface Sprint {
  id: string;
  projectId: string;
  name: string;
  startDate: string;
  endDate: string;
  status: SprintStatus;
  goal: string;
}

export interface Team {
  id: string;
  projectId: string;
  name: string;
  description: string;
  members: string[]; // Member IDs
}

export interface TeamMember {
  id: string;
  projectId: string;
  name: string;
  role: string;
  type: 'Admin' | 'Developer' | 'Guest';
  avatar: string;
  online?: boolean;
}

export interface TaskAttachment {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'video' | 'file';
  size?: string;
  time: string;
}

export interface GitHubCommit {
  id: string;
  message: string;
  author: string;
  date: string;
  url: string;
  sha: string;
}


export interface TaskCategory {
  id: string;
  name: string;
  subcategories: string[];
}

export interface Task {
  id: string;
  projectId: string;
  sprintId?: string;
  category?: string;
  subcategory?: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  type: string;
  categoryId?: string;
  date: string;
  assignee?: string;
  initials?: string;
  progress?: number;
  comments?: TaskComment[];
  attachments?: TaskAttachment[];
  assets?: number;
  pending?: string;
  file?: string;
  fileSize?: string;
  loggedTime?: number;
  estimatedTime?: number;
  customFields?: { key: string; value: string }[];
  parentId?: string;
  reporter?: string;
  commits?: GitHubCommit[];
  labels?: string[];
}


export interface TaskComment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  time: string;
}

export interface Project {
  id: string;
  name: string;
  phase: string;
  progress: number;
  dueDate: string;
  color: string;
  icon: string;
  members: number;
}

export interface Activity {
  id: string;
  projectId: string;
  time: string;
  text: string;
  color: string;
}

interface TaskContextType {
  tasks: Task[];
  projects: Project[];
  activities: Activity[];
  members: TeamMember[];
  teams: Team[];
  categories: TaskCategory[];
  selectedProjectId: string;
  setSelectedProjectId: (id: string) => void;
  addTask: (task: Omit<Task, 'id' | 'projectId'>) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
  selectedTaskId: string | null;
  setSelectedTaskId: (id: string | null) => void;
  selectedCategoryId: string | null;
  setSelectedCategoryId: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addProject: (project: Omit<Project, 'id'>) => void;
  addMember: (member: Omit<TeamMember, 'id' | 'projectId'>) => void;
  removeMember: (memberId: string) => void;
  addTeam: (team: Omit<Team, 'id' | 'projectId'>) => void;
  updateTeam: (teamId: string, updates: Partial<Team>) => void;
  deleteTeam: (teamId: string) => void;
  addSprint: (sprint: Omit<Sprint, 'id' | 'projectId'>) => void;
  updateSprint: (sprintId: string, updates: Partial<Sprint>) => void;
  deleteSprint: (sprintId: string) => void;
  startSprint: (sprintId: string) => void;
  completeSprint: (sprintId: string) => void;
  addComment: (taskId: string, comment: Omit<TaskComment, 'id' | 'time'>) => void;
  addAttachment: (taskId: string, attachment: Omit<TaskAttachment, 'id' | 'time'>) => void;
  addCategory: (name: string) => void;
  updateCategory: (id: string, name: string) => void;
  deleteCategory: (id: string) => void;
  addSubcategory: (categoryId: string, name: string) => void;
  removeSubcategory: (categoryId: string, subcategory: string) => void;

  isCreateModalOpen: boolean;
  defaultCategoryForModal: string | undefined;
  openCreateModal: (categoryId?: string, parentId?: string) => void;
  closeCreateModal: () => void;
  getCategoryName: (id: string) => string;
  sprints: Sprint[];
  projectCommits: GitHubCommit[];
  setProjectCommits: (commits: GitHubCommit[]) => void;
}


const TaskContext = createContext<TaskContextType | undefined>(undefined);

const initialMembers: TeamMember[] = [];

const initialProjects: Project[] = [];

const initialSprints: Sprint[] = [];

const initialTeams: Team[] = [];

const initialTasks: Task[] = [];

const initialCategories: TaskCategory[] = [];

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user: authUser } = useAuth();
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('kinetic-projects');
    const parsed = saved ? JSON.parse(saved) : initialProjects;
    if (parsed.length === 0) {
      return [{ id: 'P1', name: 'Operational Prime', phase: 'Initialization', progress: 0, dueDate: '30d', color: 'primary', icon: 'Package', members: 1 }];
    }
    return parsed;
  });

  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || 'P1');

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('kinetic-tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [members, setMembers] = useState<TeamMember[]>(() => {
    const saved = localStorage.getItem('kinetic-members');
    return saved ? JSON.parse(saved) : initialMembers;
  });

  const [teams, setTeams] = useState<Team[]>(() => {
    const saved = localStorage.getItem('kinetic-teams');
    return saved ? JSON.parse(saved) : initialTeams;
  });

  const [sprints, setSprints] = useState<Sprint[]>(() => {
    const saved = localStorage.getItem('kinetic-sprints');
    return saved ? JSON.parse(saved) : initialSprints;
  });

  const [categories, setCategories] = useState<TaskCategory[]>(() => {
    const saved = localStorage.getItem('kinetic-categories');
    return saved ? JSON.parse(saved) : initialCategories;
  });

  const [activities, setActivities] = useState<Activity[]>([]);
  const [projectCommitsMap, setProjectCommitsMap] = useState<Record<string, GitHubCommit[]>>(() => {
    const saved = localStorage.getItem('kinetic-project-commits-map');
    return saved ? JSON.parse(saved) : {};
  });
  
  const projectCommits = projectCommitsMap[selectedProjectId] || [];
  
  const setProjectCommits = (commits: GitHubCommit[]) => {
    setProjectCommitsMap(prev => ({
      ...prev,
      [selectedProjectId]: commits
    }));
  };

  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);


  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [defaultCategoryForModal, setDefaultCategoryForModal] = useState<string | undefined>(undefined);

  // Sync Auth User to Members
  useEffect(() => {
    if (authUser && !members.some(m => m.name === authUser.name && m.projectId === selectedProjectId)) {
      const newMember: TeamMember = {
        id: `M-AUTH-${authUser.name.replace(/\s+/g, '-').toLowerCase()}`,
        projectId: selectedProjectId,
        name: authUser.name,
        role: authUser.role,
        type: authUser.role === 'Admin' ? 'Admin' : 'Developer',
        avatar: authUser.avatar,
        online: true
      };
      setMembers(prev => [...prev.filter(m => !(m.name === authUser.name && m.projectId === selectedProjectId)), newMember]);
    }
  }, [authUser, selectedProjectId]);

  const logActivity = (text: string, color: string = 'primary') => {
    setActivities(prev => [{
      id: Math.random().toString(),
      projectId: selectedProjectId,
      time: 'Just now',
      text,
      color
    }, ...prev.slice(0, 14)]);
  };

  const [defaultParentIdForModal, setDefaultParentIdForModal] = useState<string | undefined>(undefined);
  
  const openCreateModal = (categoryId?: string, parentId?: string) => {
    setDefaultCategoryForModal(categoryId);
    setDefaultParentIdForModal(parentId);
    setIsCreateModalOpen(true);
  };

  const closeCreateModal = () => {
    setIsCreateModalOpen(false);
    setDefaultCategoryForModal(undefined);
    setDefaultParentIdForModal(undefined);
  };

  useEffect(() => {
    localStorage.setItem('kinetic-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('kinetic-projects', JSON.stringify(projects));
    localStorage.setItem('kinetic-sprints', JSON.stringify(sprints));
    localStorage.setItem('kinetic-members', JSON.stringify(members));
    localStorage.setItem('kinetic-teams', JSON.stringify(teams));
    localStorage.setItem('kinetic-categories', JSON.stringify(categories));
    localStorage.setItem('kinetic-project-commits-map', JSON.stringify(projectCommitsMap));
  }, [projects, sprints, members, teams, categories, projectCommitsMap]);



  const addTask = (taskData: Omit<Task, 'id' | 'projectId'>) => {
    const newId = `KA-${1000 + tasks.length + 1}`;
    const newTask: Task = { ...taskData, id: newId, projectId: selectedProjectId };
    setTasks([...tasks, newTask]);
    logActivity(`Directive authorized: ${taskData.title}`, 'primary');
  };

  const addProject = (projectData: Omit<Project, 'id'>) => {
    const newId = `P${projects.length + 1}`;
    const newProject: Project = { ...projectData, id: newId };
    setProjects([...projects, newProject]);
    setSelectedProjectId(newId);
  };

  const addMember = (memberData: Omit<TeamMember, 'id' | 'projectId'>) => {
    const newId = `M${members.length + 1}`;
    const newMember: TeamMember = { ...memberData, id: newId, projectId: selectedProjectId };
    setMembers([...members, newMember]);
    setProjects(prev => prev.map(p => p.id === selectedProjectId ? { ...p, members: p.members + 1 } : p));
  };

  const removeMember = (memberId: string) => {
    setMembers(prev => prev.filter(m => m.id !== memberId));
    setTeams(prev => prev.map(t => ({ ...t, members: t.members.filter(id => id !== memberId) })));
  };

  const addTeam = (teamData: Omit<Team, 'id' | 'projectId'>) => {
    const newId = `T${teams.length + 1}`;
    const newTeam: Team = { ...teamData, id: newId, projectId: selectedProjectId };
    setTeams([...teams, newTeam]);
  };

  const updateTeam = (teamId: string, updates: Partial<Team>) => {
    setTeams(prev => prev.map(t => t.id === teamId ? { ...t, ...updates } : t));
  };

  const deleteTeam = (teamId: string) => {
    setTeams(prev => prev.filter(t => t.id !== teamId));
  };

  const addSprint = (sprintData: Omit<Sprint, 'id' | 'projectId'>) => {
    const newId = `S${sprints.length + 1}`;
    const newSprint: Sprint = { ...sprintData, id: newId, projectId: selectedProjectId };
    setSprints([...sprints, newSprint]);
  };

  const updateSprint = (sprintId: string, updates: Partial<Sprint>) => {
    setSprints(prev => prev.map(s => s.id === sprintId ? { ...s, ...updates } : s));
  };

  const deleteSprint = (sprintId: string) => {
    setSprints(prev => prev.filter(s => s.id !== sprintId));
    setTasks(prev => prev.map(t => t.sprintId === sprintId ? { ...t, sprintId: undefined } : t));
  };

  const startSprint = (sprintId: string) => {
    setSprints(prev => prev.map(s => s.id === sprintId ? { ...s, status: 'active' } : (s.status === 'active' ? { ...s, status: 'completed' } : s)));
  };

  const completeSprint = (sprintId: string) => {
    setSprints(prev => prev.map(s => s.id === sprintId ? { ...s, status: 'completed' } : s));
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus) => {
    const task = tasks.find(t => t.id === taskId);
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status } : t));
    if (task) logActivity(`Terminal shift: ${task.id} transitioned to ${status}`, 'tertiary');
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, ...updates } : t));
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    if (selectedTaskId === taskId) setSelectedTaskId(null);
  };

  const addComment = (taskId: string, commentData: Omit<TaskComment, 'id' | 'time'>) => {
    const newComment: TaskComment = {
      ...commentData,
      id: Math.random().toString(),
      time: 'Just now'
    };
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, comments: [...(t.comments || []), newComment] } : t));
  };

  const addAttachment = (taskId: string, attachmentData: Omit<TaskAttachment, 'id' | 'time'>) => {
    const newAttachment: TaskAttachment = {
      ...attachmentData,
      id: Math.random().toString(),
      time: 'Just now'
    };
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, attachments: [...(t.attachments || []), newAttachment] } : t));
  };

  const addCategory = (name: string) => {
    if (!name.trim()) return;
    const newId = `C${categories.length + 1}`;
    setCategories([...categories, { id: newId, name, subcategories: [] }]);
  };

  const updateCategory = (id: string, name: string) => {
    if (!name.trim()) return;
    setCategories(prev => prev.map(c => c.id === id ? { ...c, name } : c));
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  const addSubcategory = (categoryId: string, name: string) => {
    if (!name.trim()) return;
    setCategories(prev => prev.map(c => c.id === categoryId ? { ...c, subcategories: [...c.subcategories, name] } : c));
  };

  const removeSubcategory = (categoryId: string, subcategory: string) => {
    setCategories(prev => prev.map(c => c.id === categoryId ? { ...c, subcategories: c.subcategories.filter(s => s !== subcategory) } : c));
  };

  const getCategoryName = (id: string) => {
    if (id === 'uncategorized') return 'Other';
    const cat = categories.find(c => c.id === id);
    return cat ? cat.name : 'Unknown';
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      projects,
      activities,
      members,
      sprints,
      selectedProjectId,
      setSelectedProjectId,
      addTask,
      updateTaskStatus,
      updateTask,
      deleteTask,
      selectedTaskId,
      setSelectedTaskId,
      selectedCategoryId,
      setSelectedCategoryId,
      searchQuery,
      setSearchQuery,
      addProject,
      addMember,
      removeMember,
      teams,
      addTeam,
      updateTeam,
      deleteTeam,
      addSprint,
      updateSprint,
      deleteSprint,
      startSprint,
      completeSprint,
      addComment,
      addAttachment,
      categories,
      addCategory,
      updateCategory,
      deleteCategory,
      addSubcategory,
      removeSubcategory,
      isCreateModalOpen,
      defaultCategoryForModal,
      openCreateModal,
      closeCreateModal,
      getCategoryName,
      projectCommits,
      setProjectCommits
    }}>
      {children}
    </TaskContext.Provider>

  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (context === undefined) throw new Error('useTasks must be used within a TaskProvider');
  return context;
};
