// Copia y pega esto en PanelFavoritos.jsx
import { useState, useEffect } from "react";

const CLAVE_STORAGE = "proy_fav";

function PanelFavoritos({ elementos }) {
    const [favoritos, setFavoritos] = useState(() => {
        const guardados = localStorage.getItem(CLAVE_STORAGE);
        return guardados ? JSON.parse(guardados) : [];
    });

    useEffect(() => {
        localStorage.setItem(CLAVE_STORAGE, JSON.stringify(favoritos));
    }, [favoritos]);

    function alternarFavorito(id) {
        if (favoritos.includes(id)) {
            setFavoritos(favoritos.filter(favId => favId !== id));
        } else {
            setFavoritos([...favoritos, id]);
        }
    }

    return (
        <section className="panel-favoritos" style={{ marginTop: '2rem', padding: '1rem', borderTop: '2px solid #ccc' }}>
            <h3>Panel de Favoritos</h3>
            <p>Favoritos seleccionados: <strong>{favoritos.length}</strong></p>
            
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {elementos && elementos.map((el) => {
                    const esFavorito = favoritos.includes(el.id);
                    return (
                        <div 
                            key={el.id} 
                            className={`favorito ${esFavorito ? 'favorito--activo' : ''}`}
                            style={{ padding: '1rem', border: '1px solid #aaa', backgroundColor: esFavorito ? '#fff3cd' : '#f8f9fa', borderRadius: '5px' }}
                        >
                            <p style={{ margin: '0 0 10px 0' }}>{el.nombre}</p>
                            <button onClick={() => alternarFavorito(el.id)}>
                                {esFavorito ? '★ Quitar' : '☆ Marcar'}
                            </button>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default PanelFavoritos;