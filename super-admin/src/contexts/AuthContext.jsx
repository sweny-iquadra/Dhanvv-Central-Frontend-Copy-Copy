import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (username, password) => {
    const foundUser = dummyUsers.find(
      u => u.username === username && u.password === password
    );
    
    if (foundUser) {
      const userWithoutPassword = { ...foundUser };
      delete userWithoutPassword.password;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const hasAccess = (section) => {
    if (!user) return false;
    return user.permissions.includes(section);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, hasAccess }}>
      {children}
    </AuthContext.Provider>
  );
};

// Only users with Super Admin permissions
const dummyUsers = [
  {
    id: 1,
    username: 'superadmin',
    password: 'admin123',
    name: 'John Smith',
    role: 'Super Admin',
    permissions: ['superAdmin', 'dashboard', 'users', 'logs', 'settings', 'tickets', 'payments'],
    isAdmin: true
  },
  {
    id: 2,
    username: 'sectionadmin',
    password: 'admin123',
    name: 'Sarah Johnson',
    role: 'Section Admin',
    permissions: ['superAdmin', 'dashboard', 'users', 'logs', 'settings', 'tickets', 'payments'],
    isAdmin: true
  },
  {
    id: 3,
    username: 'sectionuser',
    password: 'admin123',
    name: 'Mike Davis',
    role: 'Section User',
    permissions: ['superAdmin', 'dashboard', 'logs', 'settings', 'tickets'],
    isAdmin: false
  }
];
