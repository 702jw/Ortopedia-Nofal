# Ortopedia Nofal — Sitio Web Clínico

Sitio web informativo y herramienta de pre-valoración vía WhatsApp para **Ortopedia Nofal** (Guadalupe, Zacatecas): laboratorio especializado en prótesis de extremidades, órtesis articuladas y plantillas ortopédicas a la medida.

## Características principales

- Catálogo filtrable de especialidades clínicas (Prótesis, Órtesis y Plantillas).
- Guía interactiva de padecimientos frecuentes que prellena el formulario de consulta.
- Galería de casos reales de consultorio y proceso de atención en 3 pasos.
- Generador de resumen clínico para envío directo por WhatsApp y sección de preguntas frecuentes.
- Configuración lista para encabezados de seguridad HTTP en Vercel (`vercel.json`) y Netlify/Cloudflare Pages (`public/_headers`).

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación y pruebas

```bash
npm test
npm run lint
npm run build
```

## Despliegue en Vercel

1. Sube este repositorio a GitHub.
2. En Vercel, selecciona **Add New... → Project** e importa el repositorio.
3. Vercel detectará automáticamente Vite (`npm run build` / directorio `dist`). Haz clic en **Deploy**.
