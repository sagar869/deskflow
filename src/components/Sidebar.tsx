import React, { useState } from 'react';
import {
  LayoutDashboard, Grid3X3, ListTodo, Users, BarChart3,
  Settings as SettingsIcon, Archive, ChevronDown, ChevronRight,
  Folder, FolderTree, FileText, Plus, Check, X, Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { categories, addCategory, tasks, openCreateModal, selectedCategoryId, setSelectedCategoryId, setSelectedTaskId } = useTasks();
  const { user } = useAuth();
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCatName, setNewCatName] = useState('');

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'projects', icon: Folder, label: 'Projects' },
    { id: 'backlog', icon: ListTodo, label: 'Backlog' },
    { id: 'boards', icon: Grid3X3, label: 'Board' },
    { id: 'reports', icon: BarChart3, label: 'Reports' },
    { id: 'team', icon: Users, label: 'Teams' },
    { id: 'settings', icon: SettingsIcon, label: 'Settings' }
  ];

  const handleToggleCategory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedCategories(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddCategory = () => {
    if (newCatName.trim()) {
      addCategory(newCatName.trim());
      setNewCatName('');
      setIsAddingCategory(false);
    }
  };

  const displayedCategories = showAllCategories ? categories : categories.slice(0, 3);

  return (
    <aside className="fixed left-0 top-0 h-full w-64 z-50 bg-surface-container-lowest flex flex-col py-6 border-r border-outline-variant/10 text-on-surface">
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-on-surface flex items-center justify-center text-surface font-black text-xs mr-3 shadow-lg shadow-on-surface/5">
          DF
        </div>
        <div>
          <h2 className="font-semibold text-sm tracking-tight">DeskFlow</h2>
          <p className="text-[10px] text-on-surface-variant font-medium">Workspace Archive</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-3">
        <nav className="flex flex-col gap-1 mb-8">
          <div className="text-[10px] font-medium uppercase tracking-wider text-on-surface-variant/60 ml-4 mb-2">Central Node</div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSelectedCategoryId(null);
              }}
              className={`flex items-center gap-3 cursor-pointer px-4 py-2.5 w-full text-left rounded-xl transition-all duration-200 ${(activeTab === item.id && !selectedCategoryId) || (item.id === 'system' && activeTab === 'team')
                ? 'bg-surface-container-highest text-on-surface font-semibold shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
            >
              <item.icon size={18} strokeWidth={activeTab === item.id ? 2.5 : 2} />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="flex flex-col gap-1">
          <div className="px-3 flex items-center justify-between mb-2">
            <span className="text-[10px] font-medium uppercase tracking-wider text-on-surface-variant/60">Categories</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab('categories-manage')}
                title="Manage Categories"
                className="w-5 h-5 flex items-center justify-center rounded hover:bg-surface-container-low text-on-surface-variant cursor-pointer"
              >
                <FolderTree size={14} />
              </button>
              <button
                onClick={() => {
                  setIsAddingCategory(true);
                  if (!showAllCategories) setShowAllCategories(true);
                }}
                title="Add Category"
                className="w-5 h-5 flex items-center justify-center rounded hover:bg-surface-container-low text-on-surface-variant cursor-pointer"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isAddingCategory && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="px-3 mb-2"
              >
                <div className="flex items-center gap-1 bg-surface-container-high rounded-md p-1 border border-primary/30 shadow-sm shadow-primary/10">
                  <Search size={14} className="text-on-surface-variant/60" />
                  <input
                    autoFocus
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                    placeholder="New category..."
                    className="premium-input w-full pl-2 pr-2 py-1.5 focus:bg-surface-container bg-surface-container-high transition-colors"
                  />
                  <button onClick={handleAddCategory} className="p-1 text-primary hover:bg-primary/10 rounded cursor-pointer">
                    <Check size={14} />
                  </button>
                  <button onClick={() => { setIsAddingCategory(false); setNewCatName(''); }} className="p-1 text-on-surface-variant hover:text-error hover:bg-error/10 rounded cursor-pointer">
                    <X size={14} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {displayedCategories.map((category) => (
            <div key={category.id} className="flex flex-col">
              <div
                className={`group flex items-center justify-between px-4 py-2 w-full rounded-xl transition-all duration-200 cursor-pointer ${selectedCategoryId === category.id
                  ? 'bg-surface-container-highest text-on-surface font-semibold shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                onClick={() => {
                  setSelectedCategoryId(category.id);
                  setActiveTab('boards');
                }}
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div
                    onClick={(e) => handleToggleCategory(category.id, e)}
                    className="p-1 hover:bg-surface-container-highest rounded-md cursor-pointer text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    {expandedCategories[category.id] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </div>
                  <span className={`text-sm font-medium truncate ${selectedCategoryId === category.id ? 'text-primary' : 'text-on-surface'}`}>{category.name}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openCreateModal(category.id);
                  }}
                  title="Add Directive"
                  className="opacity-0 group-hover:opacity-100 p-1 flex items-center justify-center rounded hover:bg-primary/20 hover:text-primary transition-all text-on-surface-variant"
                >
                  <Plus size={14} />
                </button>
              </div>

              <AnimatePresence>
                {expandedCategories[category.id] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden flex flex-col ml-6 pl-2 border-l border-outline-variant/30 mt-1"
                  >
                    {tasks.filter(t => t.categoryId === category.id).map(task => (
                      <button
                        key={task.id}
                        onClick={() => setSelectedTaskId(task.id)}
                        className="flex items-center gap-2 cursor-pointer py-1.5 px-2 text-xs text-on-surface-variant hover:text-on-surface text-left group"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${task.status === 'done' ? 'bg-green-500' : 'bg-primary'}`}></span>
                        <span className="truncate group-hover:text-primary transition-colors">{task.title}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {/* Other / Uncategorized */}
          <div className="flex flex-col">
            <div
              className={`group flex items-center justify-between px-4 py-2 w-full rounded-xl transition-all duration-200 cursor-pointer ${selectedCategoryId === 'uncategorized'
                ? 'bg-surface-container-highest text-on-surface font-semibold shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              onClick={() => {
                setSelectedCategoryId('uncategorized');
                setActiveTab('boards');
              }}
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div
                  onClick={(e) => handleToggleCategory('uncategorized', e)}
                  className="p-1 hover:bg-surface-container-highest rounded-md cursor-pointer text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  {expandedCategories['uncategorized'] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </div>
                <span className={`text-sm font-medium truncate ${selectedCategoryId === 'uncategorized' ? 'text-primary' : 'text-on-surface'}`}>Other</span>
              </div>
            </div>

            <AnimatePresence>
              {expandedCategories['uncategorized'] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden flex flex-col ml-6 pl-2 border-l border-outline-variant/30 mt-1"
                >
                  {tasks.filter(t => !t.categoryId).map(task => (
                    <button
                      key={task.id}
                      onClick={() => setSelectedTaskId(task.id)}
                      className="flex items-center gap-2 cursor-pointer py-1.5 px-2 text-xs text-on-surface-variant hover:text-on-surface text-left group"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${task.status === 'done' ? 'bg-green-500' : 'bg-primary'}`}></span>
                      <span className="truncate group-hover:text-primary transition-colors">{task.title}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {categories.length > 3 && (
            <button
              onClick={() => setShowAllCategories(!showAllCategories)}
              className="text-xs text-primary font-medium px-4 mt-2 hover:underline text-left cursor-pointer"
            >
              {showAllCategories ? "Show Less" : `Show More (${categories.length - 3})`}
            </button>
          )}
        </div>
      </div>

      <div className="mt-auto px-6 pt-4 border-t border-outline-variant/10">
        <div className="flex items-center gap-3 cursor-pointer py-2 overflow-hidden">
          <img
            src={user?.avatar || "https://ui-avatars.com/api/?name=User"}
            alt="User"
            className="w-8 h-8 rounded-full object-cover border border-outline-variant/20"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 truncate">
            <p className="text-sm font-medium leading-none">{user?.name || 'User'}</p>
            <p className="text-xs text-on-surface-variant mt-1">{user?.organizationName || 'Workspace'}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
