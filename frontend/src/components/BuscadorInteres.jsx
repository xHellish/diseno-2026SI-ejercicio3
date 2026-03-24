import { useState } from 'react';
import { buscarAmantes } from '../services/amante.service.js';

export default function BuscadorInteres({ onResultados }) {
  const [interes, setInteres] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const handleBuscar = async (e) => {
    e.preventDefault();
    setError(null);
    setCargando(true);
    try {
      const resultados = await buscarAmantes(interes.trim());
      onResultados(resultados, interes.trim() || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const handleVerTodos = async () => {
    setError(null);
    setInteres('');
    setCargando(true);
    try {
      const resultados = await buscarAmantes('');
      onResultados(resultados, null);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <form onSubmit={handleBuscar} noValidate>
      <div className="search-row">
        <div className="form-group">
          <label htmlFor="interes">Interés</label>
          <input
            id="interes"
            type="text"
            className="form-control"
            placeholder="Ej. viajes, música, arte..."
            value={interes}
            onChange={(e) => setInteres(e.target.value)}
          />
        </div>
        <button id="btn-buscar" type="submit" className="btn btn-secondary" disabled={cargando}>
          {cargando ? <span className="spinner" /> : null}
          {cargando ? 'Buscando...' : 'Buscar'}
        </button>
      </div>

      <div style={{ marginTop: '0.75rem' }}>
        <button
          id="btn-ver-todos"
          type="button"
          className="btn btn-primary"
          disabled={cargando}
          onClick={handleVerTodos}
          style={{ fontSize: '0.82rem', padding: '0.5rem 1rem' }}
        >
          Ver todos
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
    </form>
  );
}
