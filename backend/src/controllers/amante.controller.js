import { CrearAmanteDTO } from '../dtos/crear-amante.dto.js';
import { AmanteService } from '../services/amante.service.js';

const amanteService = new AmanteService();

export class AmanteController {
  async crearAmante(req, res) {
    try {
      const dto = new CrearAmanteDTO(req.body);
      const amante = await amanteService.crearAmante(dto);
      return res.status(201).json(amante);
    } catch (error) {
      return res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  async buscarAmantes(req, res) {
    try {
      const { interes } = req.query;
      let amantes;
      if (interes) {
        amantes = await amanteService.buscarPorInteres(interes.toLowerCase());
      } else {
        amantes = await amanteService.obtenerTodos();
      }
      return res.status(200).json(amantes);
    } catch (error) {
      return res.status(error.statusCode || 500).json({ error: error.message });
    }
  }
}
