import { useState, useEffect } from 'react';
import ListaPokemon from './components/ListaPokemon';

function App() {
    const [datos, setDatos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function obtenerDatos() {
            try {
                const respuesta = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
                if (!respuesta.ok) throw new Error('Error al conectar con la API de prueba');
                const data = await respuesta.json();
                setDatos(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setCargando(false);
            }
        }
        obtenerDatos();
    }, []);

    return (
        <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
            <h1>Inicio - Proyecto Capstone</h1>
            
            {/* Sección de Datos de Prueba */}
            <div>
                <h2>Datos de prueba cargados</h2>
                {cargando && <p>Cargando datos del proyecto...</p>}
                {error && <p>Ocurrió un error: {error}</p>}
                {!cargando && !error && datos.map((item) => (
                    <article key={item.id} style={{ borderBottom: '1px solid #ccc', marginBottom: '1rem', paddingBottom: '1rem' }}>
                        <h3 style={{ textTransform: 'capitalize' }}>{item.title}</h3>
                        <p>{item.body}</p>
                    </article>
                ))}
            </div>

            {/* Sección del Ejercicio de Pokémon */}
            <ListaPokemon />
            
        </div>
    );
}

export default App;