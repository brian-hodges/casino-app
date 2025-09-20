import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: number;
  username: string;
  email: string;
  balance: number;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateBalance: (amount: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users data
const mockUsers: User[] = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@royalcasino.com',
    balance: 50000,
    isAdmin: true
  },
  {
    id: 2,
    username: 'player1',
    email: 'player1@example.com',
    balance: 2500,
    isAdmin: false
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    const savedUser = localStorage.getItem('casino_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);
  
  const login = async (username: string, password: string) => {
    // Mock authentication
    const foundUser = mockUsers.find(u => u.username === username);
    if (foundUser && (password === 'admin123' || password === 'password')) {
      setUser(foundUser);
      localStorage.setItem('casino_user', JSON.stringify(foundUser));
    } else {
      throw new Error('Invalid credentials');
    }
  };
  
  const register = async (username: string, email: string, password: string) => {
    // Mock registration
    const newUser: User = {
      id: mockUsers.length + 1,
      username,
      email,
      balance: 1000, // Welcome bonus
      isAdmin: false
    };
    mockUsers.push(newUser);
    setUser(newUser);
    localStorage.setItem('casino_user', JSON.stringify(newUser));
  };
  
  const logout = () => {
    setUser(null);
    localStorage.removeItem('casino_user');
  };
  
  const updateBalance = (amount: number) => {
    if (user) {
      const updatedUser = { ...user, balance: user.balance + amount };
      setUser(updatedUser);
      localStorage.setItem('casino_user', JSON.stringify(updatedUser));
    }
  };
  
  return (
    <AuthContext.Provider value={{
      user,
      isAdmin: user?.isAdmin || false,
      login,
      register,
      logout,
      updateBalance
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};