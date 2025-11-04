import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);

  const login = (credentials) => {
    // This is a simple example. In a real application, you would validate
    // credentials against a backend server
    if (credentials.username === process.env.REACT_APP_ADMIN_USERNAME &&
        credentials.password === process.env.REACT_APP_ADMIN_PASSWORD) {
      setAdmin({ username: credentials.username });
      localStorage.setItem('adminAuth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setAdmin(null);
    localStorage.removeItem('adminAuth');
  };

  const value = {
    admin,
    login,
    logout,
    isAuthenticated: !!admin
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};