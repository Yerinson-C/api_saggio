const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 🧠 Datos en memoria
let usuarios = [
  {
    nombre: "Juan",
    apellido: "Perez",
    identificacion: "123",
    edad: 30,
    ciudad: "Bogotá",
    empresa: "Google",
    cargo: "Developer",
    salario: 5000
  },
  {
    nombre: "Ana",
    apellido: "Gomez",
    identificacion: "456",
    edad: 28,
    ciudad: "Medellín",
    empresa: "Amazon",
    cargo: "Designer",
    salario: 4000
  }
];


// 📌 GET - todos los usuarios
app.get('/api/usuarios', (req, res) => {
  res.json(usuarios);
});


// 📌 GET - usuario por ID
app.get('/api/usuarios/:id', (req, res) => {
  const usuario = usuarios.find(u => u.identificacion === req.params.id);

  if (!usuario) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  res.json(usuario);
});


// 🚫 Bloquear otros métodos (opcional pero recomendado)
app.all('/api/usuarios', (req, res) => {
  res.status(405).json({ mensaje: "Método no permitido" });
});

app.all('/api/usuarios/:id', (req, res) => {
  res.status(405).json({ mensaje: "Método no permitido" });
});


// 🚀 Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});