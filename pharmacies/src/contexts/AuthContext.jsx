import { createContext, useContext, useState, useEffect } from "react";
import { UserRole } from "../constants/userRoles";
import { apiRequest, API_CONFIG } from "../config/api";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const result = await apiRequest(API_CONFIG.endpoints.login, {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (result.success && result.data && result.data.data) {
        const apiUserData = result.data.data;
        const token = result.data.token;

        const userData = {
          ...apiUserData,
          token: token,
          isAdmin: apiUserData.role === 'ADMIN' || apiUserData.role === UserRole.SUPER_ADMIN,
          role: apiUserData.role || UserRole.SUPER_ADMIN,
          permissions: ['pharmacy']
        };

        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        return { success: true };
      }

      return { success: false, error: result.error || "Login failed" };
    } catch (error) {
      console.error("Login error:", error);
      return { success: false, error: "Network error. Please try again." };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("superadmin");
    localStorage.removeItem("admin");
    localStorage.removeItem("team");
  };

  const updateUser = (updates) => {
    // Only update local user state (profile updates)
    // Password changes should be handled via API
    const { password, ...safeUpdates } = updates;
    const updatedUser = { ...user, ...safeUpdates };
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  const hasAccess = (section) => {
    if (!user) return false;

    // Check if user has access to pharmacy portal
    const hasPharmacyAccess = user.access_portals?.some(
      portal => portal.toUpperCase() === 'PHARMACY'
    );

    if (!hasPharmacyAccess) return false;

    // All users with pharmacy access have full access to all sections
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateUser,
        hasAccess,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
