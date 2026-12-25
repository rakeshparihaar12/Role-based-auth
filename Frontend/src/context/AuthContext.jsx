import { Children, createContext, useContext, useState } from "react";

const AuthContext = createContext(null)

export const useAuth = () => {
    return useContext(AuthContext)

};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem('user')) || null
    )

    const [token, setToken] = useState(
        localStorage.getItem('token') || null
    )

    const login = (token, user) => {
  console.log("AuthContext token:", token);
  console.log("AuthContext user:", user);

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  console.log("Saved token:", localStorage.getItem("token"));
  console.log("Saved user:", localStorage.getItem("user"));

  setToken(token);
  setUser(user);
};

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    }

    const isAuthenticated = Boolean(token && user)

    return (
        <AuthContext.Provider
        value = {{user,token,login,logout,isAuthenticated}}
        >
         {children}
        </AuthContext.Provider>
    )
}