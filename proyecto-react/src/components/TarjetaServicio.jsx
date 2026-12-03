
function TarjetaServicio({ titulo, descripcion, icono }) {
    return (
        <article className="tarjeta-servicio" style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem', borderRadius: '8px', flex: '1', minWidth: '200px' }}>
            <span className="tarjeta-servicio_icono" style={{ fontSize: '2rem' }}>{icono}</span>
            <h3>{titulo}</h3>
            <p>{descripcion}</p>
        </article>
    );
}

export default TarjetaServicio;