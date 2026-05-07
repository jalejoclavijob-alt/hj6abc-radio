# Setup en el PC sin restricciones de red

> Este documento es para continuar el desarrollo desde la máquina i5/24GB RAM
> (o cualquier PC donde `npmjs.org` no esté bloqueado).

---

## 1. Llevar el proyecto al otro PC

### Opción A — Copiar carpeta directamente (más rápido hoy)

Copia la carpeta completa `RADIOAFICIONADOS/` al otro PC.
**No copies `web/node_modules/`** — pesa ~200MB y se regenera con `npm install`.

Si usas pendrive o red local, excluye node_modules:

```bash
# Desde PowerShell en el PC actual — comprime sin node_modules
Compress-Archive -Path "C:\Users\jaclavijo\Desktop\RADIOAFICIONADOS" `
  -DestinationPath "C:\Users\jaclavijo\Desktop\RADIOAFICIONADOS_backup.zip" `
  -CompressionLevel Optimal
```

> Luego borra manualmente `web/node_modules/` del ZIP antes de moverlo,
> o simplemente ignóralo y bórralo en el otro PC antes del `npm install`.

### Opción B — Git + GitHub (recomendado para trabajo continuo)

```bash
# En el PC actual, dentro de RADIOAFICIONADOS/
git init
git add .
git commit -m "feat: proyecto web MPW1+MPW2 completo"

# Crear repo en GitHub (privado) y subir
git remote add origin https://github.com/TU_USUARIO/hj6abc-radio.git
git branch -M main
git push -u origin main
```

```bash
# En el otro PC — clonar el repo
git clone https://github.com/TU_USUARIO/hj6abc-radio.git
cd hj6abc-radio
```

---

## 2. Instalar dependencias

```bash
cd web
npm install
```

> El archivo `web/.npmrc` ya tiene configurado el mirror de respaldo
> (`registry.npmmirror.com`), pero en un PC sin bloqueos el registro
> oficial funcionará directamente.

Deberías ver algo como:
```
added 414 packages in Xs
```

---

## 3. Levantar el servidor de desarrollo

```bash
npm run dev
```

Abre el navegador en: **http://localhost:4321**

El servidor recarga automáticamente al guardar cualquier archivo.

---

## 4. Verificar que todo esté bien

Comprueba que estas rutas cargan sin error:

| URL | Qué debe verse |
|-----|----------------|
| http://localhost:4321/ | Home con hero, 3 pilares, 3 herramientas |
| http://localhost:4321/sobre-hj6abc/ | Página about en primera persona |

El theme switcher (arriba a la derecha) debe alternar entre modo **Día** (papel crema) y modo **Noche** (panel oscuro).

---

## 5. Estado actual y próximas tareas

Ya existe el cimiento Astro, `src/content.config.ts` y los 4 posts iniciales en `web/src/content/blog/`. Lo que hay que construir a continuación, en orden de prioridad:

### 5.1 BlogLayout + página listado `/blog/`

Layout con sidebar de tabla de contenidos (TOC), bio del autor al final y listado paginado/filtrable por categoría.

### 5.2 Revisar y publicar los 4 posts críticos

| URL | Keyword objetivo |
|-----|-----------------|
| `/blog/programar-baofeng-dm-1702-windows-11/` | cómo programar baofeng dm-1702 windows 11 |
| `/blog/error-radio-read-fail-baofeng-dm-1702/` | error radio read fail baofeng dm-1702 |
| `/blog/antena-dipolo-40-metros-medidas/` | antena dipolo 40 metros medidas |
| `/blog/codeplug-baofeng-dm-1702-colombia/` | codeplug baofeng dm-1702 colombia |

### 5.3 3 páginas hub de pilares

```
/pilares/hf-antenas/
/pilares/dmr-digital/
/pilares/vhf-emergencias/
```

### 5.4 Generador de codeplug DMR (`/herramientas/generador-codeplug-dmr/`)

Primera herramienta recomendada para validar venta de SKU001. Empezar con Colombia + Baofeng DM-1702 antes de expandir radios y países.

### 5.5 Calculadora de antenas (`/herramientas/calculadora-antenas/`)

JS puro, sin backend. Fórmulas ya documentadas en `STACK.md`.
Es la herramienta más fácil de construir y una buena segunda pieza de tráfico.

### 5.6 Páginas de productos (4 SKUs)

```
/productos/codeplugs-dmr/
/productos/planos-antenas/
/productos/guia-mintic/
/productos/pack-completo/
```

### 5.7 Páginas legales (boilerplate)

```
/legal/terminos/
/legal/privacidad/
/legal/devoluciones/
/legal/disclaimer-tecnico/
```

---

## 6. Pendiente del operador (no bloqueante por ahora)

- [ ] **Foto del operador** — 1 cuadrada y 1 horizontal en el shack.
      Formato: JPG de alta resolución. Se convierte a B/N en el sitio.
      Destino: `web/public/img/hj6abc-portrait.jpg` y `web/public/img/hj6abc-shack.jpg`

- [ ] **Dominio** — Registrar `hj6abc.com` en Namecheap, Cloudflare Registrar u otro registrador activo. Evaluar `hj6abc.radio` solo si el precio y requisitos son claros.

- [ ] **GitHub repo** — Crear repo privado `hj6abc-radio` y conectar a Vercel.

- [ ] **Vercel** — Conectar el repo GitHub. Deploy automático desde `main`.
      Variable de entorno: `SITE=https://hj6abc.com`

---

## 7. Comandos de referencia rápida

```bash
npm run dev          # Servidor local en localhost:4321
npm run build        # Build de producción en dist/
npm run preview      # Preview del build en localhost:4321
npm run typecheck    # Verificar tipos TypeScript
```

---

> **Nota:** el archivo `web/.npmrc` tiene configurado el mirror alternativo
> `registry.npmmirror.com` como fallback. En el PC sin bloqueos no afecta nada —
> si el registro oficial responde, lo usa; si no, cae al mirror.
