import { useState, useEffect, useCallback, useMemo } from "react";
import {
  obtenerClientesApi,
  crearClienteApi,
  leerClientesSesion,
  guardarClientesSesion,
  leerEliminadosSesion,
  guardarEliminadosSesion,
} from "../services/clientesService";

export function useClientes() {
  const [clientes, setClientes] = useState(() => leerClientesSesion() || []);
  const [clientesEliminados, setClientesEliminados] = useState(() =>
    leerEliminadosSesion()
  );
  const [loading, setLoading] = useState(() => !leerClientesSesion());
  const [error, setError] = useState(null);
  const [ultimaActualizacion, setUltimaActualizacion] = useState("");

  const cargarClientes = useCallback(async (forzarApi = false) => {
    try {
      setLoading(true);
      setError(null);

      const enSesion = leerClientesSesion();
      if (enSesion && !forzarApi) {
        setClientes(enSesion);
        setUltimaActualizacion(new Date().toLocaleString("es-AR"));
        return;
      }

      const datos = await obtenerClientesApi();
      setClientes(datos);
      guardarClientesSesion(datos);
      setUltimaActualizacion(new Date().toLocaleString("es-AR"));
    } catch {
      setError("No se pudieron cargar los clientes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarClientes(false);
  }, [cargarClientes]);

  const agregarCliente = useCallback(async (datosEstructurados) => {
    const nuevoCliente = await crearClienteApi(datosEstructurados);
    setClientes((prev) => {
      const actualizada = [nuevoCliente, ...prev];
      guardarClientesSesion(actualizada);
      return actualizada;
    });
    setUltimaActualizacion(new Date().toLocaleString("es-AR"));
    return nuevoCliente;
  }, []);

  const marcarEliminado = useCallback((eliminado) => {
    if (!eliminado) return;
    setClientesEliminados((previos) => {
      const yaExiste = previos.some((item) => item.id === eliminado.id);
      if (yaExiste) return previos;
      const nuevaLista = [...previos, eliminado];
      guardarEliminadosSesion(nuevaLista);
      return nuevaLista;
    });
  }, []);

  const clientesActivos = useMemo(() => {
    const idsEliminados = new Set(clientesEliminados.map((item) => Number(item.id)));
    return clientes.filter((c) => !idsEliminados.has(Number(c.id)));
  }, [clientes, clientesEliminados]);

  const totalClientesActivos = clientesActivos.length;

  return {
    clientes,
    clientesActivos,
    clientesEliminados,
    totalClientesActivos,
    loading,
    error,
    ultimaActualizacion,
    cargarClientes,
    agregarCliente,
    marcarEliminado,
  };
}