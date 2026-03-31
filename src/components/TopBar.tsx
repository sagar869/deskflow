import React, { useState } from 'react';
import { Search, Bell, HelpCircle, Settings as SettingsIcon, Plus, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useTasks } from '../context/TaskContext';
import { ProjectSwitcher } from './ProjectSwitcher';

interface TopBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ activeTab, setActiveTab }) => {
  const { theme, toggleTheme } = useTheme();
  const { searchQuery, setSearchQuery, openCreateModal } = useTasks();

  return (
    <>
      <header className="fixed top-0 left-64 right-0 z-40 bg-surface/70 backdrop-blur-md border-b border-outline-variant/10 flex justify-between items-center h-16 px-8">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-6">
            <span className="text-xl font-bold tracking-tight text-on-surface leading-none">DeskFlow</span>
            <ProjectSwitcher />
          </div>
          <div className="hidden xl:flex items-center gap-8 font-medium tracking-tight">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`pb-1 transition-all duration-300 text-xs font-semibold uppercase tracking-wider ${activeTab === 'dashboard' ? 'text-on-surface border-b-2 border-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
            >Dashboard</button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`pb-1 transition-all duration-300 text-xs font-semibold uppercase tracking-wider ${activeTab === 'reports' ? 'text-on-surface border-b-2 border-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
            >Analytics</button>
            <button
              onClick={() => setActiveTab('archives')}
              className={`pb-1 transition-all duration-300 text-xs font-semibold uppercase tracking-wider ${activeTab === 'archives' ? 'text-on-surface border-b-2 border-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
            >Archives</button>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative hidden lg:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant z-10" size={16} />
            <input
              className="premium-input w-72 pl-10 pr-4 !rounded-full !bg-surface-container-high focus:!bg-surface-container border border-transparent focus:border-outline-variant transition-all font-medium text-sm"
              placeholder="Search workspaces..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="text-on-surface-variant hover:bg-surface-container-high p-2 rounded-full transition-all duration-300 cursor-pointer active:scale-[0.98]"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button className="text-on-surface-variant hover:bg-surface-container-high p-2 rounded-full transition-all duration-300 cursor-pointer active:scale-[0.98]">
              <Bell size={20} />
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`p-2 rounded-full transition-all duration-300 cursor-pointer active:scale-[0.98] ${activeTab === 'settings' ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
            >
              <SettingsIcon size={20} />
            </button>
            <button
              onClick={() => openCreateModal()}
              className="premium-btn premium-btn-primary"
            >
              <Plus size={16} />
              New Directive
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
