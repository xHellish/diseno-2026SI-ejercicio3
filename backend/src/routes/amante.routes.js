import { Router } from 'express';
import { AmanteController } from '../controllers/amante.controller.js';

const router = Router();
const amanteController = new AmanteController();

router.post('/amantes', (req, res) => amanteController.crearAmante(req, res));
router.get('/amantes', (req, res) => amanteController.buscarAmantes(req, res));

export default router;
