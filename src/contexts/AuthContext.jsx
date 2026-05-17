import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../lib/api";

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("road_buddy_user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      } catch (error) {
        console.error("Error parsing stored user:", error);
        localStorage.removeItem("road_buddy_user");
      }
    }
    setLoading(false);
  }, []);

  const signIn = async (email, password) => {
    try {
      setLoading(true);
      const data = await api.login(email, password);

      setUser(data.user);
      localStorage.setItem("road_buddy_user", JSON.stringify(data.user));
      // In a real app, also store data.token in localStorage or cookie

      return { error: null };
    } catch (error) {
      return { error: { message: error.message || "Login failed" } };
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email, password, fullName, phone) => {
    try {
      setLoading(true);
      const data = await api.signup(email, password, fullName, phone);

      setUser(data.user);
      localStorage.setItem("road_buddy_user", JSON.stringify(data.user));

      return { error: null };
    } catch (error) {
      return { error: { message: error.message || "Signup failed" } };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setLoading(true);
      setUser(null);
      localStorage.removeItem("road_buddy_user");
      return { error: null };
    } catch (error) {
      return { error: { message: error.message || "Logout failed" } };
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
