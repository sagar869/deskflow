import React from 'react';
import { MessageSquare, Phone, MoreVertical, Plus, Users, Bolt, TrendingUp, Mail, ShieldAlert, Trash2, ShieldCheck, UserCog } from 'lucide-react';
import { motion } from 'motion/react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';

export const Team: React.FC = () => {
  const { members, selectedProjectId, projects, addMember, removeMember } = useTasks();
  const { user: currentUser } = useAuth();

  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];
  const projectMembers = members.filter(m => m.projectId === selectedProjectId);
  const onlineCount = projectMembers.filter(m => m.online).length;

  const isAdmin = currentUser?.role === 'Admin' || currentUser?.role === 'Manager';

  const handleAddMember = () => {
    const name = prompt('Personnel Identity:');
    if (!name) return;
    const role = prompt('Assigned Designation:', 'Developer');
    
    addMember({
      name,
      role: role || 'Developer',
      type: 'Developer',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff`,
      online: true
    });
  };

  return (
    <div className="flex flex-col gap-10 pb-32">
      <section className="flex flex-col gap-2">
        <nav className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-on-surface-variant">{currentProject?.name}</span>
            <span className="w-1 h-1 rounded-full bg-outline"></span>
            <span className="text-xs font-semibold text-on-surface">Personnel Management</span>
        </nav>
        <div className="flex justify-between items-end">
          <h1 className="text-2xl font-semibold tracking-tight text-on-surface">{currentProject?.name} Team</h1>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3 bg-surface px-4 py-2 rounded-xl border border-outline-variant shadow-sm">
              <div className={`p-1.5 rounded-lg border shadow-sm ${isAdmin ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container text-on-surface-variant border-outline-variant'}`}>
                {isAdmin ? <ShieldCheck size={16} /> : <UserCog size={16} />}
              </div>
              <div>
                <p className="text-[10px] font-medium text-on-surface-variant leading-none mb-1 uppercase tracking-wider">Clearance Level</p>
                <p className="text-xs font-semibold text-on-surface tracking-tight">{currentUser?.role}</p>
              </div>
            </div>
            <button 
              onClick={handleAddMember}
              className="bg-primary text-on-primary px-5 py-2.5 rounded-xl text-xs font-semibold shadow-sm hover:opacity-90 active:scale-95 transition-all flex items-center gap-2"
            >
              <Plus size={16} strokeWidth={2.5} />
              Add Member
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface p-6 rounded-2xl flex flex-col justify-between border border-outline-variant shadow-sm transition-all hover:border-outline cursor-default h-36">
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">Active Operators</span>
            <Users className="text-on-surface opacity-80" size={18} />
          </div>
          <div className="mt-auto">
            <span className="text-3xl font-semibold tracking-tight text-on-surface">{projectMembers.length.toString().padStart(2, '0')}</span>
            <span className="text-[10px] font-medium text-on-surface-variant block mt-1 tracking-wide">Authorized for {currentProject?.name}</span>
          </div>
        </div>
        
        <div className="bg-surface p-6 rounded-2xl flex flex-col justify-between border border-outline-variant shadow-sm transition-all hover:border-outline cursor-default h-36">
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">Live Syncs</span>
            <Bolt className="text-tertiary" size={18} fill="currentColor" />
          </div>
          <div className="mt-auto">
            <span className="text-3xl font-semibold tracking-tight text-on-surface">{onlineCount.toString().padStart(2, '0')}</span>
            <span className="text-[10px] font-medium text-on-surface-variant block mt-1 tracking-wide">Active operational pulse</span>
          </div>
        </div>
        
        <div className="bg-surface p-6 rounded-2xl flex flex-col justify-between border border-outline-variant shadow-sm transition-all hover:border-outline cursor-default h-36">
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">Project Velocity</span>
            <TrendingUp className="text-secondary" size={18} />
          </div>
          <div className="mt-auto">
            <span className="text-3xl font-semibold tracking-tight text-on-surface">94.2%</span>
            <span className="text-[10px] font-medium text-on-surface-variant block mt-1 tracking-wide">System throughput index</span>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div 
          onClick={handleAddMember}
          className="border border-dashed border-outline-variant/60 flex flex-col items-center justify-center p-8 bg-surface-container/30 hover:bg-surface-container transition-all cursor-pointer group rounded-2xl min-h-[240px] shadow-sm transform hover:scale-[0.99]"
        >
          <div className="w-12 h-12 rounded-xl bg-surface border border-outline-variant flex items-center justify-center mb-5 group-hover:border-outline shadow-sm transition-colors">
            <Plus className="text-on-surface-variant group-hover:text-on-surface transition-colors" size={24} />
          </div>
          <span className="text-sm font-semibold text-on-surface-variant group-hover:text-on-surface transition-colors text-center leading-snug px-4">Authorize New<br/>Personnel</span>
        </div>

        {projectMembers.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-surface p-5 rounded-2xl flex flex-col gap-6 relative group overflow-hidden border border-outline-variant shadow-sm hover:border-outline transition-all min-h-[240px]"
          >
            <div className="absolute top-0 right-0 p-4 flex gap-2 items-center">
              {member.online && <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-sm shadow-green-500/50"></div>}
              <span className={`text-[9px] px-2 py-0.5 font-medium rounded-md border ${member.type === 'Admin' ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container text-on-surface-variant border-outline-variant'}`}>
                {member.type}
              </span>
            </div>
            
            {isAdmin && member.id !== 'M1' && (
              <button 
                onClick={() => { if(confirm('Revoke personnel clearance?')) removeMember(member.id); }}
                className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 p-2 bg-surface border border-outline-variant shadow-sm text-on-surface-variant hover:text-error hover:border-error/30 transition-all rounded-lg"
              >
                <Trash2 size={16} />
              </button>
            )}

            <div className="flex flex-col items-start gap-4 mt-2">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface border border-outline-variant shadow-sm group-hover:border-outline transition-all duration-300">
                <img src={member.avatar} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 min-w-0 pr-8">
                <h3 className="font-semibold text-on-surface truncate tracking-tight text-base mb-1">{member.name}</h3>
                <p className="text-xs text-on-surface-variant font-medium tracking-wide flex items-center gap-1.5"><Mail size={12} className="opacity-70" /> operator_access</p>
                <p className="text-[11px] text-on-surface font-semibold mt-2 px-2 py-0.5 bg-surface-container inline-block rounded-md border border-outline-variant/60">{member.role}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-auto">
              <button className="bg-surface-container hover:bg-surface border border-transparent hover:border-outline-variant text-[10px] font-semibold py-2.5 uppercase tracking-wider flex items-center justify-center gap-2 transition-all rounded-lg text-on-surface-variant hover:text-on-surface shadow-sm">
                <MessageSquare size={14} /> Send Sync
              </button>
              <button className="bg-surface-container hover:bg-surface border border-transparent hover:border-outline-variant text-[10px] font-semibold py-2.5 uppercase tracking-wider flex items-center justify-center gap-2 transition-all rounded-lg text-on-surface-variant hover:text-on-surface shadow-sm">
                <Phone size={14} /> Voice
              </button>
            </div>
          </motion.div>
        ))}
      </section>

      {projectMembers.length === 0 && (
        <div className="py-24 text-center bg-surface/50 rounded-2xl border border-dashed border-outline-variant/60 shadow-sm flex flex-col items-center justify-center">
          <ShieldAlert className="text-on-surface-variant mb-4 opacity-40" size={48} />
          <p className="text-on-surface font-semibold text-lg tracking-tight mb-1">DeskFlow Personnel Clear</p>
          <button onClick={handleAddMember} className="mt-2 text-primary font-medium text-sm hover:opacity-80 transition-opacity">Authorize First Operator</button>
        </div>
      )}
    </div>
  );
};
