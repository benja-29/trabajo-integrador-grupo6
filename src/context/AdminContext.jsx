import { createContext } from "react";
import { useAuth } from "../hooks/useAuth";
import { useClientes } from "../hooks/useClientes";

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const auth = useAuth();
  const clientesData = useClientes();

  return (
    <AdminContext.Provider
      value={{
        ...auth,
        ...clientesData,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};