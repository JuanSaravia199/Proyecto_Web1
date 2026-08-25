// Copia y pega esto en ListaServicios.jsx
import TarjetaServicio from "./TarjetaServicio";

const servicios = [
    { id: 1, icono: "🌐", titulo: "Desarrollo Web", descripcion: "Sitios rápidos y responsivos." },
    { id: 2, icono: "📱", titulo: "Diseño UI/UX", descripcion: "Interfaces intuitivas." },
    { id: 3, icono: "🚀", titulo: "SEO", descripcion: "Posicionamiento en buscadores." },
    { id: 4, icono: "🔒", titulo: "Seguridad", descripcion: "Protección de datos." }
];

function ListaServicios() {
    if (servicios.length === 0) {
        return <p>No hay servicios disponibles en este momento.</p>;
    }

    return (
        <section className="lista-servicios">
            <h2>Nuestros Servicios</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {servicios.map((servicio) => (
                    <TarjetaServicio 
                        key={servicio.id} 
                        titulo={servicio.titulo} 
                        descripcion={servicio.descripcion} 
                        icono={servicio.icono} 
                    />
                ))}
            </div>
        </section>
    );
}

export default ListaServicios;