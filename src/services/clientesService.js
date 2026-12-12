const SESSION_CLIENTES_KEY = "session_clientes_activos";
const SESSION_ELIMINADOS_KEY = "session_clientes_eliminados";

export async function obtenerClientesApi() {
  const respuesta = await fetch("https://fakestoreapi.com/users");
  if (!respuesta.ok) {
    throw new Error("Error al obtener clientes desde la API.");
  }
  return await respuesta.json();
}

export async function crearClienteApi(datosEstructurados) {
  const response = await fetch("https://fakestoreapi.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datosEstructurados),
  });

  if (!response.ok) {
    throw new Error("Error en la comunicación con el servidor.");
  }

  await response.json();

  const clientesActuales = leerClientesSesion() || [];
  const eliminadosActuales = leerEliminadosSesion() || [];
  const idsExistentes = [
    10,
    ...clientesActuales.map((c) => Number(c.id) || 0),
    ...eliminadosActuales.map((c) => Number(c.id) || 0),
  ];
  const siguienteId = Math.max(...idsExistentes) + 1;

  return {
    ...datosEstructurados,
    id: siguienteId,
  };
}

export async function eliminarClienteApi(id) {
  const respuesta = await fetch(`https://fakestoreapi.com/users/${id}`, {
    method: "DELETE",
  });

  if (!respuesta.ok) {
    throw new Error("Error al intentar eliminar el cliente");
  }

  return true;
}

export function leerClientesSesion() {
  const raw = sessionStorage.getItem(SESSION_CLIENTES_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function guardarClientesSesion(clientes) {
  sessionStorage.setItem(SESSION_CLIENTES_KEY, JSON.stringify(clientes));
}

export function leerEliminadosSesion() {
  const raw = sessionStorage.getItem(SESSION_ELIMINADOS_KEY);
  if (!raw) return [];
  const datos = JSON.parse(raw);
  return datos.map((item) =>
    typeof item === "number" ? { id: item, nombre: `ID ${item}` } : item
  );
}

export function guardarEliminadosSesion(eliminados) {
  sessionStorage.setItem(SESSION_ELIMINADOS_KEY, JSON.stringify(eliminados));
}