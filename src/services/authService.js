const USERS_KEY = "app_registered_users";

const DEFAULT_USERS = [
  {
    id: 1,
    nombre: "Admin Demo",
    usuario: "admin",
    password: "123",
    sector: "Gerencia",
  },
];

export function obtenerUsuarios() {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) {
    localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  }
  try {
    return JSON.parse(raw);
  } catch {
    return DEFAULT_USERS;
  }
}

export function registrarUsuario({ nombre, usuario, password, sector }) {
  const usuarios = obtenerUsuarios();
  const existe = usuarios.some(
    (u) => u.usuario.toLowerCase() === usuario.trim().toLowerCase()
  );

  if (existe) {
    throw new Error("Ese nombre de usuario ya existe.");
  }

  const nuevoUsuario = {
    id: Date.now(),
    nombre: nombre.trim(),
    usuario: usuario.trim(),
    password,
    sector,
  };

  const actualizada = [...usuarios, nuevoUsuario];
  localStorage.setItem(USERS_KEY, JSON.stringify(actualizada));
  return {
    id: nuevoUsuario.id,
    nombre: nuevoUsuario.nombre,
    usuario: nuevoUsuario.usuario,
    sector: nuevoUsuario.sector,
  };
}

export function autenticarUsuario({ usuario, password, sector }) {
  const usuarios = obtenerUsuarios();
  const encontrado = usuarios.find(
    (u) =>
      u.usuario.toLowerCase() === usuario.trim().toLowerCase() &&
      u.password === password
  );

  if (!encontrado) {
    throw new Error("Usuario o contraseña incorrectos.");
  }

  if (sector && encontrado.sector !== sector) {
    throw new Error(`El usuario pertenece al sector ${encontrado.sector}, no a ${sector}.`);
  }

  return {
    id: encontrado.id,
    nombre: encontrado.nombre,
    usuario: encontrado.usuario,
    sector: encontrado.sector,
  };
}