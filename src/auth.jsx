import { createContext, useCallback, useContext, useState } from "react";

const KEY = "auth";
const AuthContext = createContext(null);

function readStored() {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStored);

  const login = useCallback((name) => {
    try {
      sessionStorage.setItem(KEY, name);
    } catch {

    }
    setUser(name);
  }, []);

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem(KEY);
    } catch {

    }
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
