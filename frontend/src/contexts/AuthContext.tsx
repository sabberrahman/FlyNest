import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  loginAsGuest: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo credentials
export const DEMO_EMAIL = 'demo@devnest.com';
export const DEMO_PASSWORD = 'devnest123';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('devnest_user');
    const token = localStorage.getItem('devnest_token');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const newUser: User = {
        email,
        name: 'Demo User',
        isGuest: false,
      };
      setUser(newUser);
      localStorage.setItem('devnest_user', JSON.stringify(newUser));
      localStorage.setItem('devnest_token', 'fake_jwt_token_' + Date.now());
      return true;
    }
    return false;
  };

  const loginAsGuest = () => {
    const guestUser: User = {
      email: 'guest@devnest.com',
      name: 'Guest User',
      isGuest: true,
    };
    setUser(guestUser);
    localStorage.setItem('devnest_user', JSON.stringify(guestUser));
    localStorage.setItem('devnest_token', 'guest_token_' + Date.now());
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('devnest_user');
    localStorage.removeItem('devnest_token');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, loginAsGuest, logout }}>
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
