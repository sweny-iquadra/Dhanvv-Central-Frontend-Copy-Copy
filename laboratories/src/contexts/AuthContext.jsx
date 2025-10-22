import { createContext, useContext, useState, useEffect } from 'react';
import { systemUsers } from '../data/labData';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('labPortalUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = (username, password) => {
    const foundUser = systemUsers.find(
      u => u.username === username && u.password === password
    );

    if (foundUser) {
      const userWithoutPassword = { ...foundUser };
      delete userWithoutPassword.password;
      setUser(userWithoutPassword);
      localStorage.setItem('labPortalUser', JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('labPortalUser');
    localStorage.removeItem('selectedLab');
  };

  const updateUser = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('labPortalUser', JSON.stringify(updatedUser));
  };

  const verifyPassword = (password) => {
    const foundUser = systemUsers.find(
      u => u.username === user?.username && u.password === password
    );
    return !!foundUser;
  };

  const hasAccess = (module) => {
    if (!user) return false;
    if (user.isAdmin) return true;
    if (user.labPermissions && Object.keys(user.labPermissions).length > 0) {
      return Object.values(user.labPermissions).some(
        perm => perm[module]?.read === true
      );
    }
    return false;
  };

  const canPerformAction = (module, action, labId = null) => {
    if (!user) return false;
    if (user.isAdmin) return true;

    if (labId && user.labPermissions?.[labId]) {
      return user.labPermissions[labId][module]?.[action] === true;
    }

    return false;
  };

  const value = {
    user,
    isLoading,
    login,
    logout,
    updateUser,
    verifyPassword,
    hasAccess,
    canPerformAction
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
