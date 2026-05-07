# DEPLOY_VERCEL.md - Publicar HJ6ABC en Vercel gratis

## Decision

Usar **Vercel Free** para comenzar.

Por que:

- La web es Astro estatico.
- El build genera HTML/CSS/JS en `web/dist`.
- Vercel incluye HTTPS, CDN global y deploy automatico desde GitHub.
- El costo inicial es 0 USD.

---

## Estado del proyecto

Ya quedo configurado:

- `vercel.json` en la raiz del proyecto.
- Build command: `cd web && ASTRO_TELEMETRY_DISABLED=1 npm run build`.
- Install command: `cd web && npm ci`.
- Output directory: `web/dist`.
- `.gitignore` raiz para no subir `node_modules`, `dist`, `.astro`, `.env` ni `.vercel`.

---

## Pasos para publicar

### 1. Crear repo en GitHub

Nombre sugerido:

```text
hj6abc-radio
```

Puede ser privado al inicio.

### 2. Subir este proyecto al repo

Desde la carpeta raiz `RADIOAFICIONADOS`:

```bash
git init
git add .
git commit -m "chore: preparar deploy inicial en vercel"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/hj6abc-radio.git
git push -u origin main
```

Si Git pide nombre/correo:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```

### 3. Importar en Vercel

1. Entrar a https://vercel.com
2. Crear cuenta o iniciar sesion con GitHub.
3. Click en **Add New Project**.
4. Seleccionar el repo `hj6abc-radio`.
5. Vercel debe leer `vercel.json`.
6. Confirmar:
   - Install Command: `cd web && npm ci`
   - Build Command: `cd web && ASTRO_TELEMETRY_DISABLED=1 npm run build`
   - Output Directory: `web/dist`
7. Click en **Deploy**.

### 4. Verificar despues del deploy

Abrir la URL temporal de Vercel y revisar:

- Home carga.
- Blog carga.
- Herramientas cargan.
- `https://URL/sitemap-index.xml` existe.
- `https://URL/robots.txt` existe.

### 5. Dominio final

Dominio inicial elegido: `hj6abc.lat`.

1. En Vercel: Project Settings -> Domains.
2. Agregar `hj6abc.lat`.
3. Agregar tambien `www.hj6abc.lat` y elegir cual sera el dominio principal.
3. Apuntar DNS segun instrucciones de Vercel.
4. Confirmar que Astro mantiene `site: 'https://hj6abc.lat'` en `web/astro.config.mjs`.

---

## Nota

El hosting gratis sirve perfecto para:

- Web.
- Blog.
- SEO.
- Herramientas frontend.
- Landings.

Mas adelante, si el generador DMR consulta APIs reales o usa base de datos, se puede agregar:

- Supabase.
- FastAPI en VPS.
- Serverless functions.
- n8n.
