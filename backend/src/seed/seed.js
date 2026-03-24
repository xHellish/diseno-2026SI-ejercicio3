import { AmanteRepository } from '../repositories/amante.repository.js';

const amanteRepository = new AmanteRepository();

const seedAmantes = [
  { nombre: 'Valentina', edad: 25, intereses: ['lectura', 'viajes', 'cocina'] },
  { nombre: 'Sebastián', edad: 30, intereses: ['deportes', 'música', 'viajes'] },
  { nombre: 'Camila', edad: 22, intereses: ['arte', 'fotografía', 'lectura'] },
  { nombre: 'Andrés', edad: 28, intereses: ['tecnología', 'videojuegos', 'cocina'] },
  { nombre: 'Isabella', edad: 26, intereses: ['yoga', 'viajes', 'música'] },
];

export const ejecutarSeed = async () => {
  const total = await amanteRepository.contarDocumentos();
  if (total > 0) {
    console.log(`ℹ️  Seed omitido: la colección ya tiene ${total} documento(s).`);
    return;
  }
  await amanteRepository.insertarMuchos(seedAmantes);
  console.log(`🌱 Seed completado: se insertaron ${seedAmantes.length} amantes de prueba.`);
};
