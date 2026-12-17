# Portafolio

Portafolio de visualizaciones de datos y mapas, hecho con Vite + React y publicado en GitHub Pages.

https://alonsocortes.github.io/COSA/

## Desarrollo

```bash
npm install
npm run dev
```

## Editar contenido

- **Semblanza:** `src/data/perfil.js`
- **Proyectos (tarjetas):** `src/data/proyectos.js`
- **Imágenes:** colócalas en `public/img/` y refiérelas como `img/archivo.png`

## Publicación

Cada `push` a `main` construye y publica el sitio con GitHub Actions
(`.github/workflows/deploy.yml`). En GitHub, ve a **Settings → Pages** y en
**Source** elige **GitHub Actions** (solo la primera vez).

Si cambias el nombre del repositorio, actualiza `base` en `vite.config.js`.
