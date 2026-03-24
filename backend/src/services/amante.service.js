import { AmanteRepository } from '../repositories/amante.repository.js';

const amanteRepository = new AmanteRepository();

export class AmanteService {
  async crearAmante(crearAmanteDTO) {
    const amante = await amanteRepository.crear({
      nombre: crearAmanteDTO.nombre,
      edad: crearAmanteDTO.edad,
      intereses: crearAmanteDTO.intereses,
    });
    return amante;
  }

  async buscarPorInteres(interes) {
    if (!interes || interes.trim().length === 0) {
      const error = new Error('El interés no puede estar vacío');
      error.statusCode = 400;
      throw error;
    }
    return await amanteRepository.buscarPorInteres(interes.trim().toLowerCase());
  }

  async obtenerTodos() {
    return await amanteRepository.obtenerTodos();
  }
}
