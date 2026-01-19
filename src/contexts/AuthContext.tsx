import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface User {
  name: string;
  email: string;
  loginId: string;
}

interface AuthContextType {
  user: User | null;
  login: (loginId: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Dummy credentials
const DUMMY_USERS = [
  { loginId: 'demo@passport.in', password: 'demo123', name: 'Rajesh Kumar', email: 'demo@passport.in' },
  { loginId: 'test@passport.in', password: 'test123', name: 'Priya Sharma', email: 'test@passport.in' },
  { loginId: 'user@passport.in', password: 'user123', name: 'Amit Patel', email: 'user@passport.in' },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('passportUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (loginId: string, password: string): boolean => {
    const foundUser = DUMMY_USERS.find(
      u => u.loginId === loginId && u.password === password
    );

    if (foundUser) {
      const userData = {
        name: foundUser.name,
        email: foundUser.email,
        loginId: foundUser.loginId,
      };
      setUser(userData);
      localStorage.setItem('passportUser', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('passportUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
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
