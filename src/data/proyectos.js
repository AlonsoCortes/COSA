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
    titulo: 'Áreas de servicio potencial',
    descripcion: 'Análisis multicriterio para determinar áreas de servicio potencial para la dotación de infraestructura cicilista en la ciudad de Oaxaca',
    tipo: 'Metodología',
    imagen: 'img/oaxaca.jpg',
    url: 'https://alonsocortes.github.io/areasServicioPotencialOaxaca/',
    herramientas: ['Python', 'MapLibre', 'Qgis', 'INEGI'],
  },
  {
    titulo: 'Cobertura territorial de PILARES',
    descripcion: 'Cobertura territorial y poblacional de los Centros PILARES en la Ciudad de México',
    tipo: 'visualización',
    imagen: 'img/pilares.jpg',
    url: 'https://alonsocortes.github.io/CoberturaPilares/',
    herramientas: ['Python', 'MapLibre', 'QGIS', 'OSM'],
  },
  {
    titulo: 'Catalogo de infraestructura científica',
    descripcion: 'Geovisor de la distritrución de infraestructura científica en México',
    tipo: 'visualización',
    imagen: 'img/catalogo.jpg',
    url: 'https://alonsocortes.github.io/infraestructura-cientifica/',
    herramientas: ['Python', 'MapLibre'],
  }
]
