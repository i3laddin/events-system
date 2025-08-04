'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { getMe, logoutMe } from '@/lib/auth';

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuth = async () => {
    try {
      await getMe();
      setIsAuthenticated(true);
    } catch (error) {
      setIsAuthenticated(false); 
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await logoutMe();
      setIsAuthenticated(false);
      window.location.href = '/login';
    } catch (error) {
      setIsAuthenticated(false);
      window.location.href = '/login';
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, checkAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
} 