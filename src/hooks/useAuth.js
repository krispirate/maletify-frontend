// src/hooks/useAuth.js
//import { useContext } from "react";
import { useAuth as useAuthContext } from "../context/AuthContext";

// Este hook es simplemente un alias limpio
export const useAuth = () => {
  return useAuthContext();
};
