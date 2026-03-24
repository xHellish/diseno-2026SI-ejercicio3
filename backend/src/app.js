import express from 'express';
import cors from 'cors';
import { conectarDB } from './config/database.js';
import amanteRoutes from './routes/amante.routes.js';
import { ejecutarSeed } from './seed/seed.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Rutas
app.use('/', amanteRoutes);

// Inicializar servidor
const iniciar = async () => {
  await conectarDB();
  await ejecutarSeed();
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  });
};

iniciar();
