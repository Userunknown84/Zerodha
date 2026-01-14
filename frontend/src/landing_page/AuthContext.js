import { createContext, useState, useEffect } from "react";
import { useCookies } from "react-cookie";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [cookies] = useCookies(["token"]);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      if (!cookies.token) return setIsAuth(false);
      try {
        const { data } = await axios.post(
          "http://localhost:3002/userVerification",
          {},
          { withCredentials: true }
        );
        setIsAuth(data.status);
      } catch {
        setIsAuth(false);
      }
    };
    checkAuth();
  }, [cookies]);

  return (
    <AuthContext.Provider value={{ isAuth, setIsAuth }}>
      {children}
    </AuthContext.Provider>
  );
};
