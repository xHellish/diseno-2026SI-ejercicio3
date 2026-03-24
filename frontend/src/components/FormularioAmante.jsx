import { useState } from 'react';
import { crearAmante } from '../services/amante.service.js';

export default function FormularioAmante({ onAmanteCreado }) {
  const [form, setForm] = useState({ nombre: '', edad: '', intereses: '' });
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(null);
    setCargando(true);
    try {
      const interesesArray = form.intereses
        .split(',')
        .map((i) => i.trim())
        .filter((i) => i.length > 0);

      const amante = await crearAmante({
        nombre: form.nombre,
        edad: Number(form.edad),
        intereses: interesesArray,
      });

      setMensaje({ tipo: 'success', texto: `¡${amante.nombre} fue registrado exitosamente! 💕` });
      setForm({ nombre: '', edad: '', intereses: '' });
      if (onAmanteCreado) onAmanteCreado(amante);
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message });
    } finally {
      setCargando(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          className="form-control"
          placeholder="Ej. Valentina"
          value={form.nombre}
          onChange={handleChange}
          maxLength={100}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="edad">Edad</label>
        <input
          id="edad"
          name="edad"
          type="number"
          className="form-control"
          placeholder="Ej. 25"
          value={form.edad}
          onChange={handleChange}
          min={18}
          max={120}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="intereses">Intereses</label>
        <input
          id="intereses"
          name="intereses"
          type="text"
          className="form-control"
          placeholder="Ej. música, viajes, lectura"
          value={form.intereses}
          onChange={handleChange}
          required
        />
        <p className="form-hint">Separa los intereses con comas.</p>
      </div>

      <button id="btn-registrar" type="submit" className="btn btn-primary" disabled={cargando}>
        {cargando ? <span className="spinner" /> : null}
        {cargando ? 'Registrando...' : 'Registrar Amante'}
      </button>

      {mensaje && (
        <div className={`alert alert-${mensaje.tipo === 'success' ? 'success' : 'error'}`}>
          {mensaje.texto}
        </div>
      )}
    </form>
  );
}
