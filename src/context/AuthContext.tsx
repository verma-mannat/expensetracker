import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-hot-toast";

export interface User {
  id: string;
  name: string;
  email: string;
  currency: string;
  monthlyIncome: number;
  avatar: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  fetchProfile: (authToken: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = "http://localhost:5000/api";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("finwise_token"));
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (authToken: string) => {
    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      const resData = await response.json();
      if (resData.success && resData.user) {
        setUser(resData.user);
      } else {
        // Token is invalid/expired
        logout();
      }
    } catch (error) {
      console.error("Error fetching user profile:", error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProfile(token);
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const resData = await response.json();

      if (!response.ok || !resData.success) {
        toast.error(resData.message || "Login failed");
        return false;
      }

      localStorage.setItem("finwise_token", resData.token);
      setToken(resData.token);
      setUser(resData.user);
      toast.success(resData.message || "Welcome back! 👋");
      return true;
    } catch (error) {
      console.error("Login request error:", error);
      toast.error("Network error. Make sure the backend server is running.");
      return false;
    }
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const resData = await response.json();

      if (!response.ok || !resData.success) {
        toast.error(resData.message || "Registration failed");
        return false;
      }

      localStorage.setItem("finwise_token", resData.token);
      setToken(resData.token);
      setUser(resData.user);
      toast.success(resData.message || "Account created! Welcome! 🎉");
      return true;
    } catch (error) {
      console.error("Registration request error:", error);
      toast.error("Network error. Make sure the backend server is running.");
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("finwise_token");
    setToken(null);
    setUser(null);
    toast.success("Logged out successfully");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!token && !!user,
        login,
        register,
        logout,
        fetchProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
