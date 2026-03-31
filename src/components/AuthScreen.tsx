import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { Zap, Shield, Rocket, Lock, Mail, User } from 'lucide-react';

export const AuthScreen: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const { login, signup } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      await login(email, password);
    } else {
      await signup(name, email, password);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6 relative overflow-hidden selection:bg-primary/20">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-surface via-surface-container/20 to-surface -z-10"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/2 rounded-full blur-[100px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-tertiary/2 rounded-full blur-[100px] -z-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md bg-surface p-10 rounded-[2.5rem] border border-outline-variant shadow-2xl relative"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-on-surface rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-on-surface/5">
            <Zap className="text-surface" size={32} />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-on-surface">DeskFlow</h1>
          <p className="text-on-surface-variant text-xs font-medium mt-2 tracking-wide">Strategic Product Management</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            {!isLogin && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2"
              >
                <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant ml-1">Full Name</label>
                <div className="relative group">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-on-surface transition-colors" />
                  <input
                    required
                    placeholder="Marcus Thorne"
                    className="w-full bg-surface-container-high border border-transparent focus:border-outline-variant focus:bg-surface rounded-xl pl-12 pr-4 py-3 text-sm font-medium transition-all focus:ring-4 focus:ring-on-surface/5 text-on-surface outline-none"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-2">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant ml-1">Archive Address</label>
            <div className="relative group">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-on-surface transition-colors" />
              <input
                required
                type="email"
                placeholder="operator@flowdesk.io"
                className="w-full bg-surface-container-high border border-transparent focus:border-outline-variant focus:bg-surface rounded-xl pl-12 pr-4 py-3 text-sm font-medium transition-all focus:ring-4 focus:ring-on-surface/5 text-on-surface outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant ml-1">Security Key</label>
            <div className="relative group">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-on-surface transition-colors" />
              <input
                required
                type="password"
                placeholder="••••••••"
                className="w-full bg-surface-container-high border border-transparent focus:border-outline-variant focus:bg-surface rounded-xl pl-12 pr-4 py-3 text-sm font-medium transition-all focus:ring-4 focus:ring-on-surface/5 text-on-surface outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-on-surface text-surface py-4 rounded-2xl font-semibold text-sm shadow-xl shadow-on-surface/10 hover:opacity-90 active:scale-[0.98] transition-all mt-4"
          >
            {isLogin ? 'Initiate Session' : 'Create Operator Profile'}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-outline-variant/60 text-center">
          <p className="text-sm text-on-surface-variant font-medium">
            {isLogin ? "New to the platform?" : "Already a member?"}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-on-surface font-semibold ml-2 hover:opacity-70 transition-opacity"
            >
              {isLogin ? 'Register Personnel' : 'Sign In'}
            </button>
          </p>
        </div>

        <div className="flex justify-center gap-6 mt-8 opacity-20 hover:opacity-40 transition-opacity">
          <Shield size={20} />
          <Rocket size={20} />
          <Zap size={20} />
        </div>
      </motion.div>
    </div>
  );
};
