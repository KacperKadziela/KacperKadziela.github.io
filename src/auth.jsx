import { createContext, useCallback, useContext, useState } from "react";

export const USERNAME_PATTERN = "[a-zA-Z0-9]{4,32}";
export const USERNAME_HINT =
  "Nazwa użytkownika może zawierać od 4 do 32 znaków oraz nie może zawierać znaków specjalnych.";

export const PASSWORD_PATTERN = String.raw`^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z\d\s]).{10,32}$`;
export const PASSWORD_HINT =
  "Hasło może zawierać od 10 do 32 znaków, w tym co najmniej jedną wielką literę, małą literę, cyfrę oraz znak specjalny.";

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
