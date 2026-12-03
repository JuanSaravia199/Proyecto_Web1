import ListaServicios from './components/ListaServicios';
import PanelFavoritos from './components/PanelFavoritos';

function App() {
  // prueba que demuestra el panel de favoritos tenga algo que mostrar
  const opcionesContacto = [
    { id: 'c1', nombre: 'Email: Juan_Sarava@proyecto.com' },
    { id: 'c2', nombre: 'Teléfono: +56 9 1234 5678' },
    { id: 'c3', nombre: 'Formulario Web' }
  ];

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Laboratorio 4: Proyecto en React</h1>
      
      {/* Ejercicio 1 */}
      <ListaServicios />

      {/* Ejercicio 2 */}
      <PanelFavoritos elementos={opcionesContacto} />
    </div>
  );
}

export default App;