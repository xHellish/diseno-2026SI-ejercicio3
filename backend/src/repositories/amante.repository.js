import { Amante } from '../models/amante.model.js';

export class AmanteRepository {
  async crear(datosAmante) {
    const amante = new Amante(datosAmante);
    return await amante.save();
  }

  async buscarPorInteres(interes) {
    return await Amante.find({ intereses: interes }).sort({ createdAt: -1 });
  }

  async obtenerTodos() {
    return await Amante.find().sort({ createdAt: -1 });
  }

  async contarDocumentos() {
    return await Amante.countDocuments();
  }

  async insertarMuchos(amantes) {
    return await Amante.insertMany(amantes);
  }
}
