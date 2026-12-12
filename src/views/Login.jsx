import { useState, useContext, useEffect } from "react";
import { AdminContext } from "../context/AdminContext";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Paper,
  TextField,
  Button,
  MenuItem,
  Typography,
  Box,
  Alert,
  Link as MuiLink,
} from "@mui/material";

const Login = () => {
  const { admin, loginAdmin, registerAdmin, authError, setAuthError, authLoading } =
    useContext(AdminContext);
  const [modoRegistro, setModoRegistro] = useState(false);
  const [nombre, setNombre] = useState("");
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [sector, setSector] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (admin) {
      navigate("/dashboard");
    }
  }, [admin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!usuario.trim() || !password || !sector) return;

    if (modoRegistro) {
      if (!nombre.trim()) return;
      const res = await registerAdmin({ nombre, usuario, password, sector });
      if (res.ok) navigate("/dashboard");
    } else {
      const res = await loginAdmin({ usuario, password, sector });
      if (res.ok) navigate("/dashboard");
    }
  };

  const alternarModo = (e) => {
    e.preventDefault();
    setAuthError("");
    setModoRegistro((prev) => !prev);
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ marginTop: 8, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Paper elevation={3} sx={{ padding: 4, width: "100%" }}>
          <Typography component="h1" variant="h5" align="center" gutterBottom>
            {modoRegistro ? "Crear Usuario" : "Ingreso al Sistema"}
          </Typography>

          {authError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {authError}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            {modoRegistro && (
              <TextField
                margin="normal"
                required
                fullWidth
                label="Nombre Completo"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            )}

            <TextField
              margin="normal"
              required
              fullWidth
              label="Usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
            />

            <TextField
              margin="normal"
              required
              fullWidth
              type="password"
              label="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <TextField
              select
              margin="normal"
              required
              fullWidth
              label="Sector de la Empresa"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
            >
              <MenuItem value="Soporte">Soporte</MenuItem>
              <MenuItem value="Gerencia">Gerencia</MenuItem>
            </TextField>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={authLoading}
              sx={{ mt: 3, mb: 2 }}
            >
              {authLoading
                ? "Procesando..."
                : modoRegistro
                ? "Registrarse e Ingresar"
                : "Ingresar"}
            </Button>

            <Box textAlign="center">
              <MuiLink href="#" variant="body2" onClick={alternarModo}>
                {modoRegistro
                  ? "¿Ya tenés cuenta? Iniciá sesión"
                  : "¿No tenés cuenta? Crear usuario"}
              </MuiLink>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;