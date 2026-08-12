import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import AuthContext from "./AuthContext";
import api from "../services/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        return null;
      }

      return JSON.parse(storedUser);
    } catch (error) {
      console.error("Failed to parse stored user:", error);

      localStorage.removeItem("user");

      return null;
    }
  });

  const [loading, setLoading] = useState(true);

  const clearSession = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
  }, []);

  const saveSession = useCallback((userData, authToken) => {
    if (authToken) {
      localStorage.setItem("token", authToken);
    }

    if (userData) {
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setUser(null);
      return null;
    }

    try {
      const response = await api.get("/auth/me");
      const data = response?.data || {};

      const userData =
        data.user ||
        data.data?.user ||
        data.data ||
        data;

      if (
        userData &&
        typeof userData === "object" &&
        !Array.isArray(userData)
      ) {
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
        return userData;
      }

      return user;
    } catch (error) {
      const status = error?.response?.status;

      if (status === 401) {
        clearSession();
        return null;
      }

      return user;
    }
  }, [clearSession, user]);

  useEffect(() => {
    let cancelled = false;

    const initializeAuth = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        if (!cancelled) {
          setUser(null);
          setLoading(false);
        }
        return;
      }

      try {
        await refreshUser();
      } catch (error) {
        console.error("Authentication initialization failed:", error);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    initializeAuth();

    return () => {
      cancelled = true;
    };
  }, [refreshUser]);

  const login = useCallback(
    async (credentials) => {
      const response = await api.post("/auth/login", credentials);
      const data = response?.data || {};

      const authToken =
        data.token ||
        data.accessToken ||
        data.jwt ||
        data.data?.token;

      // This backend returns user fields at the TOP LEVEL of the
      // response (_id, username, email, role, xp, level, token) —
      // not nested under "user". Build the object from those fields
      // if no nested "user" key is present.
      const userData =
        data.user ||
        data.data?.user || {
          _id: data._id,
          username: data.username,
          email: data.email,
          role: data.role,
          xp: data.xp,
          level: data.level,
        };

      if (!authToken) {
        throw new Error(
          "Login succeeded but no authentication token was returned by the server."
        );
      }

      saveSession(userData, authToken);

      return response;
    },
    [saveSession]
  );

  const register = useCallback(
    async (registrationData) => {
      const response = await api.post("/auth/register", registrationData);
      const data = response?.data || {};

      const authToken =
        data.token ||
        data.accessToken ||
        data.jwt ||
        data.data?.token;

      const userData =
        data.user ||
        data.data?.user || {
          _id: data._id,
          username: data.username,
          email: data.email,
          role: data.role,
          xp: data.xp,
          level: data.level,
        };

      if (authToken) {
        saveSession(userData, authToken);
      }

      return response;
    },
    [saveSession]
  );

  const logout = useCallback(async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.warn("Logout request failed:", error);
    } finally {
      clearSession();
    }
  }, [clearSession]);

  const value = useMemo(
    () => ({
      user,
      setUser,
      loading,
      isLoading: loading,
      isAuthenticated: Boolean(user && localStorage.getItem("token")),
      login,
      register,
      logout,
      refreshUser,
      clearSession,
    }),
    [user, loading, login, register, logout, refreshUser, clearSession]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}