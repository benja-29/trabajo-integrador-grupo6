import { useEffect, useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Alert,
  Button,
  Box,
  Modal,
} from "@mui/material";
import FormularioAltaCliente from "../Components/common/FormularioAltaCliente";
import { AdminContext } from "../context/AdminContext";

const ListaClientes = () => {
  const {
    clientesActivos,
    loading,
    error,
    ultimaActualizacion,
    marcarEliminado,
  } = useContext(AdminContext);

  const [clientesFiltrados, setClientesFiltrados] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.eliminado) {
      marcarEliminado(location.state.eliminado);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.state, location.pathname, marcarEliminado, navigate]);

  useEffect(() => {
    const resultado = clientesActivos.filter(
      (cliente) =>
        cliente.name?.lastname?.toLowerCase().includes(busqueda.toLowerCase()) ||
        cliente.address?.city?.toLowerCase().includes(busqueda.toLowerCase())
    );
    setClientesFiltrados(resultado);
  }, [busqueda, clientesActivos]);

  const handleClienteCreado = () => {
    setModalOpen(false);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="70vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Lista de Clientes
          </Typography>
          <Typography variant="body2">
            Última actualización: {ultimaActualizacion}
          </Typography>
        </Box>
        <Button variant="contained" color="success" onClick={() => setModalOpen(true)}>
          Nuevo Cliente
        </Button>
      </Box>

      <TextField
        fullWidth
        label="Buscar por apellido o ciudad"
        variant="outlined"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        sx={{ mb: 3 }}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nombre Completo</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Teléfono</TableCell>
              <TableCell>Ciudad</TableCell>
              <TableCell>Acción</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {clientesFiltrados.map((cliente) => (
              <TableRow key={cliente.id}>
                <TableCell>{cliente.id}</TableCell>
                <TableCell>
                  {cliente.name?.firstname} {cliente.name?.lastname}
                </TableCell>
                <TableCell>{cliente.email}</TableCell>
                <TableCell>{cliente.phone}</TableCell>
                <TableCell>{cliente.address?.city}</TableCell>
                <TableCell>
                  <Button component={Link} to={`/clientes/${cliente.id}`} variant="contained">
                    Ver Detalle
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        aria-labelledby="modal-alta-cliente"
        aria-describedby="modal-formulario-alta"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "90%", sm: 600 },
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
            maxHeight: "90vh",
            overflowY: "auto",
          }}
        >
          <Typography
            id="modal-alta-cliente"
            variant="h5"
            sx={{ mb: 2, fontWeight: "bold", color: "#1a237e" }}
          >
            Alta de Nuevo Cliente
          </Typography>
          <FormularioAltaCliente onClienteCreado={handleClienteCreado} />
        </Box>
      </Modal>
    </Container>
  );
};

export default ListaClientes;