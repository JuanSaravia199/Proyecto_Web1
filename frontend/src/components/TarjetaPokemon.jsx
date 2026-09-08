import { useState, useEffect } from 'react';

function TarjetaPokemon({ nombre }) {
    const [detalle, setDetalle] = useState(null);

    useEffect(() => {
        fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
            .then((res) => res.json())
            .then((data) => setDetalle(data));
    }, [nombre]);

    if (!detalle) return <div style={{ padding: '1rem', border: '1px solid #ccc', margin: '0.5rem' }}>Cargando...</div>;

    return (
        <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '0.5rem', borderRadius: '8px', textAlign: 'center', minWidth: '150px', backgroundColor: '#f9f9f9' }}>
            <img src={detalle.sprites.front_default} alt={nombre} />
            <h3 style={{ textTransform: 'capitalize', margin: '0.5rem 0' }}>{nombre}</h3>
            <p style={{ margin: 0, color: '#666' }}>Tipo: {detalle.types.map((t) => t.type.name).join(', ')}</p>
        </div>
    );
}

export default TarjetaPokemon;