import { useState } from 'react';
import './App.css';
import FormularioAmante from './components/FormularioAmante.jsx';
import BuscadorInteres from './components/BuscadorInteres.jsx';
import ListaAmantes from './components/ListaAmantes.jsx';

export default function App() {
  const [amantes, setAmantes] = useState(null);
  const [filtroBusqueda, setFiltroBusqueda] = useState(null);

  const handleResultados = (resultados, filtro) => {
    setAmantes(resultados);
    setFiltroBusqueda(filtro);
  };

  const handleAmanteCreado = (nuevoAmante) => {
    // Si hay una lista cargada, agregar el nuevo amante al principio
    if (amantes !== null) {
      setAmantes([nuevoAmante, ...amantes]);
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-badge">Encuentra Tu Amor</div>
        <h1>Amante Ideal 💕</h1>
        <p>Registra perfiles y encuentra candidatos según intereses compartidos.</p>
      </header>

      {/* Main */}
      <main className="app-main">
        {/* Formulario de registro */}
        <section className="section-card" aria-labelledby="titulo-form">
          <h2 id="titulo-form" className="section-title">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"/>
            </svg>
            Registrar Nuevo Amante
          </h2>
          <FormularioAmante onAmanteCreado={handleAmanteCreado} />
        </section>

        {/* Buscador */}
        <section className="section-card" aria-labelledby="titulo-buscar">
          <h2 id="titulo-buscar" className="section-title">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
            </svg>
            Buscar por Interés
          </h2>
          <BuscadorInteres onResultados={handleResultados} />
        </section>

        {/* Resultados */}
        <section className="section-card" aria-labelledby="titulo-resultados">
          <h2 id="titulo-resultados" className="section-title">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
            </svg>
            Resultados
          </h2>
          <ListaAmantes amantes={amantes} filtroBusqueda={filtroBusqueda} />
        </section>
      </main>
    </div>
  );
}
