import { createContext, useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import api from "../services/api";

const AdminAuthContext = createContext(null);

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(false);

  const location = useLocation();

  // Check existing admin session
  const checkAdmin = async () => {
    try {
      setLoading(true);

      const response = await api.get("/auth/me");

      setAdmin(response.data.admin);
      return response.data.admin;
    } catch (error) {
      setAdmin(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Login admin
  const login = async (credentials) => {
    const response = await api.post("/auth/login", credentials);

    setAdmin(response.data.admin);

    return response.data;
  };

  // Logout admin
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setAdmin(null);
    }
  };

  // Check session only on admin routes
  useEffect(() => {
    const isAdminRoute =
      location.pathname === "/secure-admin-login" ||
      location.pathname.startsWith("/admin");

    if (isAdminRoute) {
      checkAdmin();
    } else {
      setLoading(false);
    }
  }, [location.pathname]);

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        loading,
        isAuthenticated: Boolean(admin),
        login,
        logout,
        checkAdmin,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider");
  }

  return context;
};
