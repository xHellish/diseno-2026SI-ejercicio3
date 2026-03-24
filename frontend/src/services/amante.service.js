const API_URL = 'http://localhost:3000';

export const crearAmante = async (datosAmante) => {
  const response = await fetch(`${API_URL}/amantes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosAmante),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Error al crear el amante');
  }
  return response.json();
};

export const buscarAmantes = async (interes = '') => {
  const query = interes ? `?interes=${encodeURIComponent(interes)}` : '';
  const response = await fetch(`${API_URL}/amantes${query}`);
  if (!response.ok) throw new Error('Error al buscar amantes');
  return response.json();
};
