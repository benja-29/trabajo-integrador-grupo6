import { useState, useEffect, useCallback } from "react";
import { autenticarUsuario, registrarUsuario } from "../services/authService";

const SESSION_ADMIN_KEY = "admin_session";

export function useAuth() {
  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem(SESSION_ADMIN_KEY);
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    if (admin) {
      localStorage.setItem(SESSION_ADMIN_KEY, JSON.stringify(admin));
    } else {
      localStorage.removeItem(SESSION_ADMIN_KEY);
    }
  }, [admin]);

  const loginAdmin = useCallback(async (credenciales) => {
    setAuthLoading(true);
    setAuthError("");
    try {
      const sesion = autenticarUsuario(credenciales);
      setAdmin(sesion);
      return { ok: true, data: sesion };
    } catch (err) {
      const mensaje = err.message || "Error al iniciar sesión.";
      setAuthError(mensaje);
      return { ok: false, error: mensaje };
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const registerAdmin = useCallback(async (datosRegistro) => {
    setAuthLoading(true);
    setAuthError("");
    try {
      const nuevo = registrarUsuario(datosRegistro);
      setAdmin(nuevo);
      return { ok: true, data: nuevo };
    } catch (err) {
      const mensaje = err.message || "No se pudo crear el usuario.";
      setAuthError(mensaje);
      return { ok: false, error: mensaje };
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logoutAdmin = useCallback(() => {
    setAuthError("");
    setAdmin(null);
  }, []);

  return {
    admin,
    authError,
    authLoading,
    setAuthError,
    loginAdmin,
    registerAdmin,
    logoutAdmin,
  };
}