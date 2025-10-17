import React, { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode"; // Note: different import for jwt-decode v4+

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);

  // Function to decode token and set user
  const decodeAndSetUser = (jwtToken) => {
    try {
      const decoded = jwtDecode(jwtToken);
      setUser(decoded);
    } catch (error) {
      console.error("Error decoding token:", error);
      setUser(null);
    }
  };

  const login = (jwtToken) => {
    localStorage.setItem("token", jwtToken);
    setToken(jwtToken);
    decodeAndSetUser(jwtToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
  };

  // Decode user on initial load
  useEffect(() => {
    if (token) {
      decodeAndSetUser(token);
    }
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};