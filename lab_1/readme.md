# Laboratorio 1 - Landing Page

## Integrante
- Juan Rafael Saravia Campos

## Descripción

Landing Page desarrollada utilizando HTML5, CSS3 y Flexbox como parte del Laboratorio N°1 de Desarrollo de Aplicaciones Web.

## Tecnologías

- HTML5
- CSS3
- Flexbox
- Git
- GitHub

## Captura

(Agregar una captura de pantalla aquí)
# Laboratorio 2: Diseño Responsivo

En este laboratorio se transformó la landing page para que sea completamente responsiva aplicando la estrategia **Mobile-First**. 

- Se utilizó **CSS Grid** (`grid-template-areas`) para el layout principal.
- Se definieron breakpoints para Tablet (`768px`) y Escritorio (`1024px`).
- Se integró el framework **Bootstrap 5** exclusivamente en la sección de Contacto para estilizar el formulario de manera rápida y eficiente, sin afectar el Grid general.


## Arquitectura y Consumo de API (Laboratorio 5)
* **Mapa de componentes:** `App` (Inicio) -> Renderiza lista de artículos y componentes de Pokémon.
* **API utilizada:** JSONPlaceholder y PokéAPI.
* **Manejo de peticiones:** Se implementaron los estados `cargando`, `error` y `datos` mediante `useState` y `useEffect`.