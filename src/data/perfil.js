// Edita aquí tu semblanza.
export const perfil = {
  nombre: 'Alonso Azaid Cortés Solís',
  rol: 'Análisis de datos y cartografía',
  // Opcional: pon tu foto en public/img/ y escribe 'img/foto.jpg'. Déjalo vacío para no mostrarla.
  foto: '',
  // CV en PDF: guárdalo en public/ y escribe su nombre aquí. Déjalo vacío para ocultar el botón.
  cv: 'cv.pdf',

  // Cada elemento es un párrafo.
  semblanza: [
    'Especialista geoespacial con más de 10 años de experiencia transformando datos territoriales en insumos para la toma de decisiones, en proyectos de escala municipal, metropolitana, estatal y regional.',
  //  'Integro la ciencia de datos —Python, SQL, clustering, PCA, construcción de indicadores— con técnicas de análisis espacial como LISA, análisis multicriterio y análisis de redes, respaldado por una formación en Urbanismo y Ciencias de la Información Geoespacial que me permite leer el territorio detrás de los datos.',
  //  'He desarrollado pipelines de procesamiento para dashboards web y automatizado flujos cartográficos que sustituyen procesos manuales, resolviendo cuellos de botella técnicos en proyectos para gobierno, academia y organismos internacionales (UNODC, SEDATU/BID, UNAM). Sintetizo grandes volúmenes de información heterogénea en productos claros y accionables para quien toma decisiones.',
  ],

  // Cada elemento es una fila: área en negritas y su detalle.
  habilidades: [
    {
      area: 'Python',
      detalle: 'Análisis, automatización y procesamiento de datos geoespaciales (pandas, geoprocesamiento, PySAL, PyQGIS).',
    },
    {
      area: 'Ciencia de datos y estadística aplicada',
      detalle: 'Clustering (k-means, jerárquico), análisis de componentes principales (PCA), segmentación geodemográfica, construcción de índices e indicadores compuestos, modelos de regresión, análisis factorial y estadística descriptiva e inferencial.',
    },
    {
      area: 'Análisis espacial',
      detalle: 'Autocorrelación espacial (I de Moran, LISA), análisis multicriterio, space syntax, análisis de redes y accesibilidad, análisis de cobertura y áreas de servicio, detección de hot spots (Getis-Ord Gi*), interpolación espacial (IDW, kriging), regresión espacial (GWR) y análisis de idoneidad de sitio.',
    },
    {
      area: 'SIG',
      detalle: 'QGIS, automatización de flujos cartográficos, GeoServer, GeoNode.',
    },
    {
      area: 'SQL',
      detalle: 'Consultas y gestión de bases de datos relacionales y espaciales.',
    },
    {
      area: 'Visualización',
      detalle: 'Dashboards web, desarrollo web básico (HTML, CSS, JavaScript).',
    },
    {
      area: 'Git / GitHub',
      detalle: 'Control de versiones y trabajo colaborativo.',
    },
    {
      area: 'Excel',
      detalle: 'Análisis, depuración de datos y tablas dinámicas.',
    },
  ],

  enlaces: [
    { texto: 'GitHub', url: 'https://github.com/AlonsoCortes' },
    // { texto: 'LinkedIn', url: 'https://www.linkedin.com/in/...' },
    { texto: 'Correo', url: 'mailto:alonsocortes.urba@gmail.com' },
  ],
}
