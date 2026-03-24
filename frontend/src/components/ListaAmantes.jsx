import TarjetaAmante from './TarjetaAmante.jsx';

export default function ListaAmantes({ amantes, filtroBusqueda }) {
  if (amantes === null) {
    return (
      <div className="lista-vacia">
        <p>🔍</p>
        <p>Usa el buscador para encontrar amantes por interés,<br />o pulsa <strong>Ver todos</strong> para verlos todos.</p>
      </div>
    );
  }

  if (amantes.length === 0) {
    return (
      <div className="lista-vacia">
        <p>💔</p>
        <p>
          {filtroBusqueda
            ? `No se encontraron amantes con el interés "${filtroBusqueda}".`
            : 'No hay amantes registrados aún.'}
        </p>
      </div>
    );
  }

  return (
    <div>
      {filtroBusqueda && (
        <p style={{ color: 'var(--texto-secundario)', fontSize: '0.85rem', marginBottom: '1rem' }}>
          {amantes.length} resultado{amantes.length !== 1 ? 's' : ''} para &quot;{filtroBusqueda}&quot;
        </p>
      )}
      <div className="lista-amantes">
        {amantes.map((amante) => (
          <TarjetaAmante key={amante._id} amante={amante} />
        ))}
      </div>
    </div>
  );
}
