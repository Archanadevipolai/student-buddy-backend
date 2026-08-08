import { createContext } from "react";

/** Context objects live apart from their providers so fast refresh stays intact. */
export const AuthContext = createContext(null);
export const UIContext = createContext(null);
export const ToastContext = createContext(null);
