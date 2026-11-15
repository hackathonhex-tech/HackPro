import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('hackpro_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('hackpro_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('hackpro_user');
    }
  }, [user]);

  const login = (userData) => {
    // If passed a user object from the API response
    if (typeof userData === 'object' && userData !== null) {
      setUser(userData);
      return userData;
    }
    // Fallback if called with plain string
    const newUser = {
      name: userData.includes('@') ? userData.split('@')[0] : (userData || 'Host Organizer'),
      email: userData.includes('@') ? userData : '',
      role: 'Event Host / Administrator',
      institution: '',
      avatar: '/m.png',
    };
    setUser(newUser);
    return newUser;
  };

  const register = (userData) => {
    if (typeof userData === 'object' && userData !== null) {
      setUser(userData);
      return userData;
    }
    const newUser = {
      name: 'Event Host',
      email: '',
      role: 'Event Host / Administrator',
      institution: '',
      avatar: '/m.png',
    };
    setUser(newUser);
    return newUser;
  };

  const updateUser = (updatedFields) => {
    setUser((prev) => {
      const merged = { ...prev, ...updatedFields };
      return merged;
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
