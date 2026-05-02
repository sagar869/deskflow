import React, { useState } from 'react';
import { Settings as SettingsIcon, User, Users, Shield, Bell, Moon, Sun, Trash2, Save, LogOut, CheckCircle2, ChevronRight, Globe, Lock, HardDrive, Cpu, Zap, Archive, BarChart3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { AddMemberModal } from './AddMemberModal';
import { TeamAssignmentModal } from './TeamAssignmentModal';
import { CreateTeamModal } from './CreateTeamModal';
import { GitHubImport } from './GitHubImport';


export const Settings: React.FC = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { projects, selectedProjectId, members, teams } = useTasks();
  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const [activeTab, setActiveTab] = useState('profile');
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
  const [isCreateTeamModalOpen, setIsCreateTeamModalOpen] = useState(false);
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
  const [workspaceName, setWorkspaceName] = useState(currentProject.name);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleClearData = () => {
    if (confirm('Authorize system-wide data purge? This action is irreversible.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const navItems = [
    { id: 'profile', icon: User, label: 'Personnel Profile' },
    { id: 'workspace', icon: Globe, label: 'Workspace' },
    { id: 'personnel', icon: Users, label: 'Administration' },
    { id: 'workflows', icon: Cpu, label: 'Workflows' },
    { id: 'integrations', icon: Archive, label: 'Integrations' },
    { id: 'appearance', icon: Zap, label: 'System Interface' },
    { id: 'danger', icon: Trash2, label: 'Emergency Archive' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <section className="bg-surface p-8 rounded-3xl border border-outline-variant shadow-sm space-y-8">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border border-outline-variant p-1 relative group bg-surface shadow-sm">
                <img src={user?.avatar} className="w-full h-full object-cover rounded-xl grayscale group-hover:grayscale-0 transition-grayscale" />
                <div className="absolute inset-0 bg-on-surface/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                  <span className="text-[10px] font-semibold text-surface tracking-wide uppercase">Update</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-on-surface tracking-tight">{user?.name}</h3>
                <p className="text-xs font-semibold text-primary uppercase tracking-wider mt-1">{user?.role} Clearance</p>
                <p className="text-sm text-on-surface-variant font-medium mt-1">{user?.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-outline-variant/60">
              <div className="space-y-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant ml-1">Archive Identity</label>
                <input 
                  defaultValue={user?.name}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-sm font-medium text-on-surface focus:ring-1 focus:ring-primary shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant ml-1">Encryption Designation</label>
                <input 
                  defaultValue={user?.role}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-sm font-medium text-on-surface opacity-50 cursor-not-allowed shadow-sm"
                  disabled
                />
              </div>
            </div>
          </section>
        );

      case 'workspace':
        return (
          <section className="bg-surface p-8 rounded-3xl border border-outline-variant shadow-sm space-y-8">
            <div className="flex items-center gap-3">
              <Globe className="text-on-surface-variant" size={20} />
              <h3 className="text-lg font-semibold tracking-tight text-on-surface">Workspace Configuration</h3>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant ml-1">Operational Branch Name</label>
                <input 
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-sm font-medium text-on-surface focus:ring-1 focus:ring-primary shadow-sm transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-surface-container rounded-2xl border border-outline-variant flex items-center justify-between group shadow-sm">
                  <div className="flex items-center gap-3">
                    <Shield className="text-on-surface-variant" size={16} />
                    <span className="text-xs font-semibold text-on-surface tracking-tight">Private Branch</span>
                  </div>
                  <div className="w-10 h-5 bg-primary/20 rounded-full relative cursor-pointer border border-primary/20">
                    <div className="absolute top-1 right-1 w-3 h-3 bg-primary rounded-full shadow-sm"></div>
                  </div>
                </div>
                <div className="p-4 bg-surface-container rounded-2xl border border-outline-variant flex items-center justify-between opacity-50 cursor-not-allowed shadow-sm">
                  <div className="flex items-center gap-3">
                    <HardDrive className="text-on-surface-variant" size={16} />
                    <span className="text-xs font-semibold text-on-surface tracking-tight">Asset Redundancy</span>
                  </div>
                  <div className="w-10 h-5 bg-surface-container-high rounded-full relative border border-outline-variant/60">
                    <div className="absolute top-1 left-1 w-3 h-3 bg-on-surface-variant rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'personnel':
        return (
          <section className="bg-surface p-8 rounded-3xl border border-outline-variant shadow-sm space-y-10">
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Users className="text-on-surface-variant" size={20} />
                  <h3 className="text-lg font-semibold tracking-tight text-on-surface">Personnel Directory</h3>
                </div>
                <button 
                  onClick={() => setIsMemberModalOpen(true)}
                  className="text-xs font-semibold bg-surface border border-outline-variant px-4 py-2 rounded-xl shadow-sm hover:bg-surface-container transition-all"
                >
                  Authorize Individual
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {members.filter(m => m.projectId === selectedProjectId).map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-4 bg-surface-container/50 rounded-2xl border border-outline-variant/60 group hover:border-outline transition-all shadow-sm">
                    <div className="flex items-center gap-4">
                      <img src={member.avatar} className="w-10 h-10 rounded-xl grayscale group-hover:grayscale-0 transition-all border border-outline-variant shadow-sm" />
                      <div>
                        <p className="text-sm font-semibold text-on-surface tracking-tight">{member.name}</p>
                        <p className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">{member.role}</p>
                      </div>
                    </div>
                    <button className="p-2 text-on-surface-variant hover:text-on-surface transition-all"><SettingsIcon size={16} /></button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-10 border-t border-outline-variant/60">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Globe className="text-on-surface-variant" size={20} />
                  <h3 className="text-lg font-semibold tracking-tight text-on-surface">Operational Teams</h3>
                </div>
                <button 
                  onClick={() => setIsCreateTeamModalOpen(true)}
                  className="text-xs font-semibold bg-primary text-on-primary px-4 py-2 rounded-xl shadow-sm hover:opacity-90 transition-all"
                >
                  Initialize Team
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {teams.filter(t => t.projectId === selectedProjectId).map((team) => (
                  <div key={team.id} className="p-6 bg-surface-container/50 rounded-2xl border border-outline-variant/60 flex flex-col gap-5 group hover:border-outline transition-all shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-base font-semibold text-on-surface tracking-tight">{team.name}</h4>
                        <p className="text-xs font-medium text-on-surface-variant mt-1.5 leading-relaxed">{team.description}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 bg-surface rounded-lg border border-outline-variant shadow-sm text-on-surface-variant hover:text-on-surface transition-all"><SettingsIcon size={16} /></button>
                        <button className="p-2 bg-surface rounded-lg border border-outline-variant shadow-sm text-on-surface-variant hover:text-error transition-all"><Trash2 size={16} /></button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-5 border-t border-outline-variant/40">
                      <div className="flex -space-x-2">
                        {team.members.map(memberId => {
                          const member = members.find(m => m.id === memberId);
                          return member ? (
                            <img key={memberId} src={member.avatar} className="w-8 h-8 rounded-lg border-2 border-surface shadow-sm grayscale group-hover:grayscale-0 transition-grayscale" />
                          ) : null;
                        })}
                        {team.members.length === 0 && <span className="text-xs font-medium text-on-surface-variant opacity-60">No Personnel Assigned</span>}
                      </div>
                      <button 
                        onClick={() => {
                          setSelectedTeamId(team.id);
                          setIsAssignmentModalOpen(true);
                        }}
                        className="text-xs font-semibold text-primary hover:opacity-80 transition-opacity"
                      >
                        Manage Assignments
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'workflows':
        return (
          <section className="bg-surface p-8 rounded-3xl border border-outline-variant shadow-sm space-y-8">
            <div className="flex items-center gap-3">
              <Cpu className="text-on-surface-variant" size={20} />
              <h3 className="text-lg font-semibold tracking-tight text-on-surface">Strategic Workflows</h3>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {['Standard Ops Cycle', 'Fast-Track Critical', 'Audit Preservation'].map((flow, i) => (
                <div key={i} className="p-5 bg-surface-container/50 rounded-2xl border border-outline-variant/60 flex items-center justify-between hover:border-outline transition-all shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-surface border border-outline-variant rounded-xl flex items-center justify-center text-on-surface shadow-sm">
                      <ChevronRight size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-on-surface tracking-tight">{flow}</p>
                      <p className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Active Status Protocol</p>
                    </div>
                  </div>
                  <button className="text-xs font-semibold text-primary hover:opacity-80 transition-opacity">Edit Protocol</button>
                </div>
              ))}
            </div>
          </section>
        );

      case 'integrations':
        return (
          <section className="bg-surface p-8 rounded-3xl border border-outline-variant shadow-sm space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Archive className="text-on-surface-variant" size={20} />
                <h3 className="text-lg font-semibold tracking-tight text-on-surface">External Sync Protocols</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3">
                <GitHubImport />
              </div>
              
              <div className="lg:col-span-2 space-y-4">
                <div className="p-6 bg-surface-container/50 rounded-3xl border border-outline-variant/60 flex flex-col items-center gap-4 group hover:border-outline transition-all cursor-pointer shadow-sm opacity-60 grayscale hover:grayscale-0">
                  <div className="w-12 h-12 bg-surface border border-outline-variant rounded-xl flex items-center justify-center text-on-surface-variant group-hover:text-on-surface shadow-sm transition-all">
                    <BarChart3 size={20} />
                  </div>
                  <p className="text-sm font-semibold text-on-surface tracking-tight uppercase">Slack Sync</p>
                  <span className="text-[10px] font-semibold text-on-surface-variant bg-surface border border-outline-variant/60 px-3 py-1.5 rounded-full shadow-sm">Offline</span>
                </div>
                
                <div className="p-6 bg-surface-container/50 rounded-3xl border border-outline-variant/60 flex flex-col items-center gap-4 group hover:border-outline transition-all cursor-pointer shadow-sm opacity-60 grayscale hover:grayscale-0">
                  <div className="w-12 h-12 bg-surface border border-outline-variant rounded-xl flex items-center justify-center text-on-surface-variant group-hover:text-on-surface shadow-sm transition-all">
                    <Globe size={20} />
                  </div>
                  <p className="text-sm font-semibold text-on-surface tracking-tight uppercase">Discord Flow</p>
                  <span className="text-[10px] font-semibold text-on-surface-variant bg-surface border border-outline-variant/60 px-3 py-1.5 rounded-full shadow-sm">Offline</span>
                </div>
              </div>
            </div>
          </section>
        );


      case 'appearance':
        return (
          <section className="bg-surface p-8 rounded-3xl border border-outline-variant shadow-sm space-y-8">
            <div className="flex items-center gap-3">
              <Zap className="text-on-surface-variant" size={20} />
              <h3 className="text-lg font-semibold tracking-tight text-on-surface">System Interface</h3>
            </div>
            
            <div className="flex items-center justify-between p-6 bg-surface-container/50 rounded-2xl border border-outline-variant/60 group hover:border-outline transition-all shadow-sm">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-surface border border-outline-variant shadow-sm text-on-surface transition-colors">
                  {theme === 'light' ? <Sun size={20} /> : <Moon size={20} />}
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">System Spectrum</p>
                  <p className="text-sm font-semibold text-on-surface mt-1">{theme === 'light' ? 'Light Mode' : 'Dark Mode'}</p>
                </div>
              </div>
              <button 
                onClick={toggleTheme}
                className="px-5 py-2.5 bg-surface hover:bg-surface-container border border-outline-variant rounded-xl text-xs font-semibold transition-all shadow-sm active:scale-95"
              >
                Toggle Theme
              </button>
            </div>
          </section>
        );

      case 'danger':
        return (
          <section className="bg-surface p-8 rounded-3xl border border-outline-variant shadow-sm space-y-8">
            <div className="flex items-center gap-3 text-red-600">
              <Trash2 size={22} />
              <h3 className="text-lg font-semibold tracking-tight">Core Deletion Protocols</h3>
            </div>
            <div className="p-8 bg-red-50 border border-red-200 rounded-2xl space-y-5">
              <p className="text-xs font-semibold text-red-700 leading-relaxed uppercase tracking-wider">Warning: Authorization of these protocols will result in total loss of archive integrity. This action is irreversible.</p>
              <button 
                onClick={handleClearData}
                className="flex items-center gap-2 text-xs font-semibold bg-red-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-red-200 hover:opacity-90 active:scale-95 transition-all"
              >
                Execute System Purge
              </button>
            </div>
          </section>
        );
      
      default: return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-32">
      <section className="flex flex-col gap-2">
        <nav className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-on-surface-variant tracking-wide">Main Control</span>
            <span className="w-1 h-1 rounded-full bg-outline"></span>
            <span className="text-xs font-semibold text-on-surface tracking-wide">System Administration</span>
        </nav>
        <h1 className="text-2xl font-semibold tracking-tight text-on-surface">Branch Settings</h1>
        <p className="text-sm font-medium text-on-surface-variant max-w-xl">Configure your DeskFlow branch, manage operational permissions, and tune system aesthetics.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-1 space-y-1.5">
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all border ${activeTab === item.id ? 'bg-surface-container text-on-surface border-outline-variant shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high border-transparent'}`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
          <div className="pt-6 space-y-4">
            <div className="h-px bg-outline-variant/60 w-full" />
            <button 
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-all border border-transparent"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-8 min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>

          <footer className="pt-8 flex border-t border-outline-variant/60 justify-end items-center">
            <button 
              onClick={handleSave}
              className="px-8 py-3 bg-primary text-on-primary rounded-xl text-xs font-semibold shadow-md flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all"
            >
              {isSaved ? <CheckCircle2 size={16} /> : <Save size={16} />}
              {isSaved ? 'Changes Saved' : 'Confirm Save'}
            </button>
          </footer>
        </div>
      </div>
      <AddMemberModal isOpen={isMemberModalOpen} onClose={() => setIsMemberModalOpen(false)} />
      {selectedTeamId && (
        <TeamAssignmentModal 
          isOpen={isAssignmentModalOpen} 
          onClose={() => setIsAssignmentModalOpen(false)} 
          teamId={selectedTeamId} 
        />
      )}
      <CreateTeamModal isOpen={isCreateTeamModalOpen} onClose={() => setIsCreateTeamModalOpen(false)} />
    </div>
  );
};
