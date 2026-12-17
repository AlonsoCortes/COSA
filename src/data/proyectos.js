// Cada objeto es una tarjeta.
// - imagen: ruta dentro de public/ (p. ej. 'img/mi-mapa.png'). Si está vacía se muestra un recuadro neutro.
// - url: enlace al proyecto (otro repo publicado, Observable, una página en public/, etc.).
// - tipo: 'mapa' o 'visualización' (se muestra como etiqueta y sirve para filtrar).
export const proyectos = [
  {
    titulo: 'Asignación de rutas',
    descripcion: 'Asignación de rutas a partir de encuesta de movilidad simulada',
    tipo: 'metodología',
    imagen: 'img/asignacionRutas.jpg',
    url: 'https://alonsocortes.github.io/asignacionRutas/',
    herramientas: ['Python','MapLibre', 'QGIS', 'OSM'],
  },
  {
    // titulo: 'Proyecto de ejemplo: visualización',
    // descripcion: 'Descripción breve de la visualización y la pregunta que responde.',
    // tipo: 'visualización',
    // imagen: '',
    // url: '#',
    // herramientas: ['D3', 'Python'],
  },
]
