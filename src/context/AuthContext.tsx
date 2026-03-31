import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Developer' | 'Viewer';
  avatar: string;
  organizationId: string;
  organizationName: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('kinetic-auth');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email: string, _password: string) => {
    // Basic dynamic login for testing
    const dynamicUser: User = {
      id: 'U' + Math.random().toString(36).substr(2, 5),
      name: email.split('@')[0],
      email: email,
      role: 'Admin',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=random`,
      organizationId: 'ORG-1',
      organizationName: 'Global Intelligence Corp'
    };
    setUser(dynamicUser);
    localStorage.setItem('kinetic-auth', JSON.stringify(dynamicUser));
    return true;
  };

  const signup = async (name: string, email: string, _password: string) => {
    const mockUser: User = {
      id: 'U' + Math.random().toString(36).substr(2, 9),
      name,
      email,
      role: 'Admin',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
      organizationId: 'ORG-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
      organizationName: `${name.split(' ')[0]}'s Workspace`
    };
    setUser(mockUser);
    localStorage.setItem('kinetic-auth', JSON.stringify(mockUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('kinetic-auth');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
