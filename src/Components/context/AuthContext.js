import React, { createContext, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    navigate("/log");
  }, [navigate]);

  const isTokenExpired = (token) => {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const now = Math.floor(Date.now() / 1000);
      return payload.exp < now;
    } catch {
      return true;
    }
  };

  const scheduleLogout = (token) => {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const expiresIn = payload.exp * 1000 - Date.now();
    if (expiresIn > 0) {
      setTimeout(() => {
        alert("Session expired. Please log in again.");
        logout();
      }, expiresIn);
    } else {
      logout();
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && !isTokenExpired(token)) {
      setIsLoggedIn(true);
      scheduleLogout(token);
    } else {
      setIsLoggedIn(false);
    }
    setLoading(false);
  }, [logout]);

  const login = (token) => {
    localStorage.setItem("token", token);
    setIsLoggedIn(true);
    scheduleLogout(token);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout ,loading}}>
      {children}
    </AuthContext.Provider>
  );
};
