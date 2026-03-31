import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './components/Dashboard';
import { Boards } from './components/Boards';
import { Backlog } from './components/Backlog';
import { Team } from './components/Team';
import { Analytics } from './components/Analytics';
import { Archives } from './components/Archives';
import { Settings } from './components/Settings';
import { TaskDetail } from './components/TaskDetail';
import { CategoriesManage } from './components/CategoriesManage';
import { ProjectsManage } from './components/ProjectsManage';
import { AuthScreen } from './components/AuthScreen';
import { CreateTaskModal } from './components/CreateTaskModal';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { TaskProvider, useTasks } from './context/TaskContext';
import { AuthProvider, useAuth } from './context/AuthContext';

function MainLayout() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { isAuthenticated, user, logout } = useAuth();
  const { isCreateModalOpen, closeCreateModal } = useTasks();

  if (!isAuthenticated) return <AuthScreen />;

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'projects': return <ProjectsManage />;
      case 'boards': return <Boards />;
      case 'backlog': return <Backlog />;
      case 'team': return <Team />;
      case 'reports': return <Analytics />;
      case 'archives': return <Archives />;
      case 'settings': return <Settings />;
      case 'categories-manage': return <CategoriesManage setActiveTab={setActiveTab} />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-surface flex selection:bg-primary/30">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col ml-64">
        <TopBar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 pt-24 pb-12 px-8 overflow-y-auto no-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="max-w-[1600px] mx-auto"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <TaskDetail />
      <CreateTaskModal isOpen={isCreateModalOpen} onClose={closeCreateModal} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <TaskProvider>
          <MainLayout />
        </TaskProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
