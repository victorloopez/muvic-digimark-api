// Importación de dependencias
const express = require("express");
const cors = require("cors");

// Creación de la aplicación
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

/*
========================================
📌 DATOS SIMULADOS (SIN BASE DE DATOS)
Empresa: Muvic DigiMark
========================================
*/

// Lista de clientes registrados
let clientes = [];

// Lista de servicios ofrecidos por la empresa
let servicios = [
  { id: 1, nombre: "Diseño web" },
  { id: 2, nombre: "Marketing digital" },
  { id: 3, nombre: "Desarrollo de software" }
];

/*
========================================
📌 RUTA PRINCIPAL
Muestra mensaje de funcionamiento de la API
========================================
*/
app.get("/", (req, res) => {
  res.send("API Muvic DigiMark funcionando 🚀");
});

/*
========================================
📌 SERVICIO: REGISTRAR CLIENTE
========================================
*/
app.post("/api/clientes", (req, res) => {
  const { nombre, correo } = req.body;

  // Validación de datos
  if (!nombre || !correo) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  // Guardar cliente en memoria
  clientes.push({ nombre, correo });

  res.json({ message: "Cliente registrado correctamente" });
});

/*
========================================
📌 SERVICIO: CONSULTAR SERVICIOS
========================================
*/
app.get("/api/servicios", (req, res) => {
  res.json(servicios);
});

/*
========================================
📌 SERVICIO: SOLICITAR SERVICIO
========================================
*/
app.post("/api/solicitar", (req, res) => {
  const { nombreCliente, servicioId } = req.body;

  // Buscar servicio por ID
  const servicio = servicios.find(s => s.id === servicioId);

  // Validación si no existe
  if (!servicio) {
    return res.status(404).json({ message: "Servicio no encontrado" });
  }

  // Respuesta de solicitud
  res.json({
    message: "Solicitud enviada correctamente",
    cliente: nombreCliente,
    servicio: servicio.nombre
  });
});

/*
========================================
📌 INICIO DEL SERVIDOR
========================================
*/
app.listen(4000, () => {
  console.log("Servidor corriendo en http://localhost:4000");
});