// Cada objeto es una tarjeta.
// - imagen: ruta dentro de public/ (p. ej. 'img/mi-mapa.png'). Si está vacía se muestra un recuadro neutro.
// - url: enlace al proyecto (otro repo publicado, Observable, una página en public/, etc.).
// - tipo: 'mapa' o 'visualización' (se muestra como etiqueta y sirve para filtrar).
export const proyectos = [
  {
    titulo: 'Proyecto de ejemplo: mapa',
    descripcion: 'Descripción breve de qué muestra el mapa y con qué datos.',
    tipo: 'mapa',
    imagen: '',
    url: '#',
    herramientas: ['MapLibre', 'QGIS'],
  },
  {
    titulo: 'Proyecto de ejemplo: visualización',
    descripcion: 'Descripción breve de la visualización y la pregunta que responde.',
    tipo: 'visualización',
    imagen: '',
    url: '#',
    herramientas: ['D3', 'Python'],
  },
]
