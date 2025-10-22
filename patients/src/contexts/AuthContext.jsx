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

// Only users with 'patients' permission
const dummyUsers = [
  {
    id: 1,
    username: 'superadmin',
    password: 'admin123',
    name: 'Super Admin',
    role: 'Super Admin',
    permissions: ['patients'],
    isAdmin: true
  },
  {
    id: 2,
    username: 'patientadmin',
    password: 'admin123',
    name: 'Patient Admin',
    role: 'Patient Admin',
    permissions: ['patients'],
    isAdmin: true
  },
  {
    id: 3,
    username: 'patientuser',
    password: 'admin123',
    name: 'Patient User',
    role: 'Patient User',
    permissions: ['patients'],
    isAdmin: false
  }
];
