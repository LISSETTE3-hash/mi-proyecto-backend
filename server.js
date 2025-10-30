const express = require('express');
const cors = require('cors');
const usuariosRoutes = require('./routes/usuarios');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Ruta raíz para probar que el servidor funciona
app.get('/', (req, res) => {
  res.send('Servidor backend funcionando 🚀');
});

// Rutas de usuarios
app.use('/usuarios', usuariosRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
