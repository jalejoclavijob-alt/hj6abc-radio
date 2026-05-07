# HJ6ABC · radio — Web

Sitio web oficial del proyecto de radioafición técnica en español.

## Setup inicial

```bash
# Instalar dependencias (requiere acceso a registry.npmjs.org)
npm install

# Servidor de desarrollo local
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview

# Typecheck
npm run typecheck
```

## Stack

| Capa | Tecnología |
|------|------------|
| Framework | Astro 5.x (SSG) |
| Estilos | Tailwind CSS 4 |
| Hosting | Vercel |
| Fuentes | IBM Plex Sans/Serif + JetBrains Mono (self-hosted) |
| SEO | astro-seo + @astrojs/sitemap |

## Estructura

```
src/
├── styles/
│   └── global.css          # Tokens CSS + Tailwind 4 config
├── layouts/
│   ├── BaseLayout.astro    # <html>, <head>, SEO, theme script
│   └── PageLayout.astro    # Header + main + Footer
├── components/
│   ├── Header.astro
│   ├── Footer.astro
│   ├── ThemeSwitcher.astro
│   ├── Button.astro
│   ├── Card.astro
│   ├── Callout.astro
│   ├── BandTag.astro
│   ├── SpecRow.astro
│   ├── Newsletter.astro
│   └── ProductCTA.astro
└── pages/
    ├── index.astro
    └── sobre-hj6abc.astro
```

## Tema "Shack Nocturna"

El sitio tiene dos modos visuales que el usuario puede alternar:

- **Modo Día** (`data-theme="day"`): Papel envejecido `#F4EFE6`, tinta oscura, acento ámbar. Estilo manual técnico ARRL.
- **Modo Noche** (`data-theme="night"`): Panel oscuro `#0E0F12`, fósforo verde `#7FBF6A`, ámbar cálido. Estilo panel de operación.

El tema se persiste en `localStorage` y respeta `prefers-color-scheme`. El script de inicialización está inline en `<head>` para evitar FOUC.

## Variables de entorno

Crear `.env` en la raíz del proyecto:

```
PUBLIC_PLAUSIBLE_DOMAIN=hj6abc.com
PUBLIC_GA4_ID=G-XXXXXXXXXX
```

## Deploy

Conectar el repo GitHub a Vercel. El deploy es automático desde `main`.
Configurar `SITE` en `astro.config.mjs` con el dominio final.
