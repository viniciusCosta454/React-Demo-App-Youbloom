import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const AuthContext = createContext(null);
const LS_KEY = "demo_logged_in";

export function AuthProvider({ children }) {
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    setIsAuthed(localStorage.getItem(LS_KEY) === "true");
  }, []);

  const value = useMemo(
    () => ({
      isAuthed,
      login() {
        localStorage.setItem(LS_KEY, "true");
        setIsAuthed(true);
      },
      logout() {
        localStorage.removeItem(LS_KEY);
        setIsAuthed(false);
      },
    }),
    [isAuthed],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
