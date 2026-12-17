"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { apiClient, AuthUser, Tokens } from "./api";

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check auth on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = apiClient.getAccessToken();
      if (!token) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      // Restore user from localStorage
      if (typeof window !== "undefined") {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
          try {
            setUser(JSON.parse(savedUser) as AuthUser);
          } catch (e) {
            console.error("Failed to parse saved user:", e);
            setUser(null);
            apiClient.clearTokens();
          }
        }
      }
      
      setIsLoading(false);
    } catch (error: any) {
      console.error("checkAuth error:", error);
      setUser(null);
      apiClient.clearTokens();
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await apiClient.login(email, password);
      if (response.data) {
        // response.data contains both tokens and user info
        const { access_token, refresh_token, ...userData } = response.data as any;
        apiClient.setTokens(access_token, refresh_token);
        
        // Fetch full user data from /auth/me if missing id
        let finalUserData = userData;
        if (!userData.id) {
          try {
            const meResponse = await apiClient.getCurrentUser();
            if (meResponse.data) {
              finalUserData = meResponse.data;
            }
          } catch (err) {
            console.warn("Failed to fetch user from /auth/me:", err);
          }
        }
        
        // Save user data to localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("user", JSON.stringify(finalUserData));
        }
        setUser(finalUserData as AuthUser);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await apiClient.logout();
    } catch (error) {
      // Clear tokens even if logout request fails
      apiClient.clearTokens();
    } finally {
      setUser(null);
      // Clear user from localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("user");
      }
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
