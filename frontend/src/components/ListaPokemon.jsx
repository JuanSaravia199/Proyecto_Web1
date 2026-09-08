import { useState, useEffect } from 'react';
import TarjetaPokemon from './TarjetaPokemon';

function ListaPokemon() {
    const [pokemones, setPokemones] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [busqueda, setBusqueda] = useState('');

    useEffect(() => {
        async function obtenerPokemones() {
            try {
                const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
                if (!respuesta.ok) throw new Error('No se pudo obtener la lista de pokémon');
                const datos = await respuesta.json();
                setPokemones(datos.results);
            } catch (err) {
                setError(err.message);
            } finally {
                setCargando(false);
            }
        }
        obtenerPokemones();
    }, []);

    const pokemonesFiltrados = pokemones.filter((p) =>
        p.name.includes(busqueda.toLowerCase())
    );

    if (cargando) return <p>Cargando pokémon...</p>;
    if (error) return <p>Ocurrió un error: {error}</p>;

    return (
        <section style={{ marginTop: '3rem', borderTop: '2px solid #eee', paddingTop: '2rem' }}>
            <h2>Pokédex (Ejercicio Guiado Lab 5)</h2>
            <input 
                type="text" 
                placeholder="🔍 Buscar pokémon..." 
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                style={{ padding: '0.5rem', marginBottom: '1rem', width: '100%', maxWidth: '300px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {pokemonesFiltrados.map((p) => (
                    <TarjetaPokemon key={p.name} nombre={p.name} />
                ))}
            </div>
        </section>
    );
}

export default ListaPokemon;