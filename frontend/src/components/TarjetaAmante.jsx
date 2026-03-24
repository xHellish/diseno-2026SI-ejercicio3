export default function TarjetaAmante({ amante }) {
  const { nombre, edad, intereses } = amante;

  return (
    <div className="tarjeta-amante">
      <h3 className="tarjeta-nombre">{nombre}</h3>
      <p className="tarjeta-edad">✨ {edad} años</p>
      <div className="tarjeta-intereses">
        {intereses.map((interes, idx) => (
          <span key={idx} className="badge-interes">
            {interes}
          </span>
        ))}
      </div>
    </div>
  );
}
