# HJ6ABC · Identidad Visual de Marca para Redes Sociales
## Brief Creativo + Prompts para Generación con IA

> **Documento de referencia permanente.** Usar antes de crear cualquier activo visual — avatar, banner, thumbnail, post, story.

---

## 1. Concepto Central de Marca

### La idea: "Señal desde el Shack Nocturno"

La identidad visual de HJ6ABC nace de un momento específico y universal para cualquier radioaficionado serio: la estación operando de noche. No es nostalgia ni kitsch vintage. Es **la precisión de una persona que sabe exactamente lo que hace, trabajando en silencio cuando el mundo duerme y las bandas abren**.

Los elementos visuales que definen esta idea:

- El **ámbar** del VFO iluminado — calor, precisión, décadas de experiencia
- El **verde fósforo** de la pantalla del wattímetro o el osciloscopio — los datos, lo digital, lo técnico
- El **negro profundo** del panel del equipo — seriedad, no distracción
- La **forma de una onda** — el símbolo universal de la radio, que en HJ6ABC transiciona de analógica (sinusoide suave) a digital (onda cuadrada DMR)

### Lo que NO es esta marca

- No es retro kitsch ("válvulas de tubo + sepia + texturas de madera")
- No es preppers / survivalism / camouflage
- No es el youtuber de gadgets con thumbnails de cara sorprendida
- No es institucional / gobierno / ARRL estático

### Lo que SÍ es

- **Precisión técnica con calidez humana** — el Elmer, no el manual de instrucciones
- **Autoridad sin arrogancia** — 25+ años on-air, pero lo explica como si fuera la primera vez
- **Colombia sin folclore** — la geografía y la comunidad hispanohablante, sin estereotipos
- **Moderno que respeta lo clásico** — los mismos principios de física de siempre, con herramientas digitales actuales

---

## 2. Sistema de Color para Redes Sociales

### Paleta base (extraída del sistema "Shack Nocturna")

| Nombre | Hex | Uso en redes |
|--------|-----|-------------|
| **Panel Profundo** | `#0E0F12` | Fondo principal de posts, banner, avatar bg |
| **Panel Elevado** | `#181A1F` | Fondos secundarios, cards de texto |
| **Ámbar Principal** | `#F2A93B` | Elemento primario de marca, call-to-action, el "color HJ6ABC" |
| **Ámbar Intenso** | `#D97706` | Contorno, énfasis, versión día |
| **Ámbar Profundo** | `#92400E` | Sombras, bordes de acento |
| **Verde Fósforo** | `#7FBF6A` | Datos técnicos, etiquetas DMR, indicadores "live" |
| **Rojo Señal** | `#E2483D` | Alertas, emergencia, pilar VHF/EmComm |
| **Crema Cálido** | `#E8E2D4` | Texto principal sobre fondo oscuro |
| **Gris Tenue** | `#9A9588` | Texto secundario, metadatos |
| **Separador** | `#2A2D34` | Líneas divisoras, bordes sutiles |

### Combinaciones aprobadas para posts

```
Fondo oscuro + texto ámbar     →  Posts técnicos, datos de frecuencia
Fondo oscuro + texto verde     →  Contenido DMR, digital, BrandMeister
Fondo oscuro + acento rojo     →  EmComm, emergencias, alertas de propagación
Ámbar como fondo (solo thumbnails YouTube) + texto oscuro  →  Alta visibilidad
```

---

## 3. Anatomía del Símbolo de Marca

### Concepto del ícono: "La Transición"

Un símbolo de una sola onda que **empieza como sinusoide analógica** (izquierda, suave, curva) y **termina como onda cuadrada digital DMR** (derecha, escalonada, precisa). La transición ocurre en el centro.

Esto comunica:
- Los dos pilares técnicos (HF analógico + DMR digital)
- La evolución del operador (novato analógico → experto digital)
- La misión del sitio: llevar al usuario de un extremo al otro

El ícono es **monocromo funcionalmente** — funciona en ámbar sobre negro, en blanco sobre negro, o en negro sobre blanco. Nunca pierde legibilidad en tamaño pequeño (favicon 16px).

### Logotipo completo

```
[símbolo onda]  HJ6ABC
               · radio
```

- "HJ6ABC" en IBM Plex Serif, weight 700, tracking +0.05em
- "· radio" en JetBrains Mono, weight 400, size 55% del anterior, ámbar
- El punto medio es el mismo ámbar del acento

---

## 4. Prompts para Generación con IA

> Los prompts están escritos para **Midjourney v6** (primario) con versión adaptada para **DALL-E 3** / **Adobe Firefly**. Cada uno incluye parámetros de estilo para coherencia de marca.

---

### PROMPT A — Símbolo / Logotipo Vectorial

**Objetivo**: Generar el concepto del ícono "La Transición" para vectorizar en Illustrator/Figma.

**Midjourney v6:**
```
minimal vector logo design, single continuous waveform that transitions from smooth analog sine wave on the left to precise digital square wave on the right, the transition point glows, amber #F2A93B color on deep dark background #0E0F12, ultra-clean geometric lines, negative space design, technical precision aesthetic, no text, monochromatic amber palette, suitable for radio amateur brand, --style raw --ar 1:1 --v 6 --no gradients, shadows, 3d effects, textures
```

**DALL-E 3 / Firefly:**
```
Create a minimal vector logo concept for an amateur radio brand. The design shows a single waveform line that begins as a smooth sinusoidal analog wave on the left side and gradually transitions to a precise digital square wave on the right side. The waveform should glow in warm amber (#F2A93B) against a very dark near-black background (#0E0F12). Clean, geometric, technical aesthetic. No text. No gradients, no 3D effects, flat design. The symbol should be recognizable at 32x32 pixels.
```

---

### PROMPT B — Avatar / Foto de Perfil (Abstracto)

**Objetivo**: Icono de perfil cuadrado para YouTube, Instagram, Twitter/X, WhatsApp.
**Formato**: 1:1, funciona a 200px y a 40px.

**Midjourney v6:**
```
square profile icon for amateur radio operator brand, dark circular badge on dark background, amber glowing waveform symbol centered, deep space black background #0E0F12, warm amber phosphor glow effect #F2A93B, subtle green accent #7FBF6A in corner indicator dot, professional technical brand, clean minimal design, no human face, no text, radio frequency aesthetic, --style raw --ar 1:1 --v 6 --no photorealistic, noise, vintage filters
```

**Variante con indicativo visible:**
```
minimal dark tech badge design, circular emblem, "HJ6ABC" text in monospace font at bottom in amber, analog-to-digital waveform symbol at center glowing amber, deep black background, phosphor green small dot indicator top-right suggesting "active/online", radio operator technical brand identity, Colombia, --style raw --ar 1:1 --v 6
```

---

### PROMPT C — Banner de YouTube / Portada de Facebook

**Objetivo**: Imagen horizontal atmosférica que establezca el universo visual de la marca.
**Formato**: 2560×1440px (YouTube) / adaptable a 820×312 (Facebook).

**Midjourney v6:**
```
YouTube channel banner for amateur radio operator, ultra-wide cinematic, dark atmospheric shack at night, vintage radio equipment console in deep shadow, amber VFO display glowing warm, green phosphor oscilloscope screen visible, antenna wire silhouette against dark sky with ionospheric glow, Colombian highland landscape barely visible through window in background, left third empty dark for text overlay, extremely moody dramatic lighting, technical precision aesthetic, photorealistic, --style raw --ar 16:9 --v 6 --no people, faces, cluttered mess, retro kitsch, vintage filters
```

**Versión más abstracta (sin elementos fotorrealistas):**
```
wide horizontal banner design for radio communications brand, deep dark background #0E0F12, left side: abstract antenna tower geometric silhouette with signal waves radiating, right 2/3: empty dark space with subtle waveform grid texture, warm amber gradient glow from antenna element, small phosphor green data points scattered suggesting frequency data, clean modern technical aesthetic, Colombia highland skyline minimal, --style raw --ar 21:9 --v 6
```

---

### PROMPT D — Thumbnail de YouTube (Estilo Definido)

**Objetivo**: Plantilla visual consistente para todos los thumbnails del canal.
**Regla de marca**: Debe funcionar con el rostro del operador superpuesto en Photoshop/Canva posteriormente.

**Midjourney v6:**
```
YouTube thumbnail background template, left half: deep dark panel background with bold amber waveform graphic and technical frequency data overlay in JetBrains Mono font style, right half: reserved empty dark space for human portrait photo compositing, bottom third: amber colored band for title text area, technical radio amateur channel aesthetic, high contrast, readable at small size, professional broadcast quality, --style raw --ar 16:9 --v 6 --no text, people, faces in generated image
```

**Sistema de color por pilar temático:**
- HF & Antenas → reemplazar `amber` por `warm amber #D97706`
- Modos Digitales DMR → reemplazar `amber` por `phosphor green #7FBF6A`
- VHF & Emergencias → reemplazar `amber` por `signal red #E2483D`

---

### PROMPT E — Post de Instagram / Facebook (1:1 Educativo)

**Objetivo**: Plantilla para posts de tipo "dato técnico", "fórmula", "tip rápido".

**Midjourney v6:**
```
square social media post template design, dark background #0E0F12, centered technical diagram area with clean white lines on dark background, amber accent border left side, top: small amber waveform icon, bottom: monospace font style text area in warm cream color, professional technical educational content aesthetic for radio engineering, minimal, clean, high legibility, --style raw --ar 1:1 --v 6 --no photos, people, decorative elements
```

**Variante para "dato de propagación":**
```
square Instagram post design, dark space aesthetic, large phosphor green number or data point centered, subtle waveform background texture, "PROPAGACIÓN HF" label in amber monospace at top, atmospheric dark background with faint ionosphere globe map, technical data visualization aesthetic, clean modern, --style raw --ar 1:1 --v 6
```

---

### PROMPT F — Historia / Reels (9:16 Vertical)

**Objetivo**: Formato vertical para Instagram Stories, TikTok intro cards, YouTube Shorts.

**Midjourney v6:**
```
vertical mobile story template 9:16, radio operator shack aesthetic, top third: atmospheric dark header with amber glowing call sign area, middle section: large dark content area with subtle antenna geometry lines, bottom quarter: amber gradient CTA button area, clean modern technical brand, deep dark palette, phosphor glow accents, --style raw --ar 9:16 --v 6 --no people, busy backgrounds, gradients that overpower
```

---

### PROMPT G — Portada de Producto Digital (para Gumroad/LemonSqueezy)

**Objetivo**: Mock-up de "caja digital" para cada SKU en la página de ventas.

**Para SKU001 — Codeplugs DMR:**
```
digital product mockup, floating tablet/device screen showing DMR frequency table spreadsheet, dark screen with amber and green data, "CODEPLUGS DMR COLOMBIA" title in clean monospace font, professional digital download product image, dark background with amber glow, technical precision aesthetic, isometric perspective, --style raw --ar 4:3 --v 6
```

**Para SKU002 — Planos de Antenas:**
```
digital product mockup, floating A3 technical drawing document, clean engineering blueprint aesthetic with antenna dipole diagram, dark background, amber blueprint lines on dark paper, "PLANOS DE ANTENAS HF/VHF" label, professional PDF product visualization, isometric angle, technical precision, --style raw --ar 4:3 --v 6
```

**Para SKU003 — Guía MinTIC:**
```
digital product mockup, floating study guide booklet, professional technical manual aesthetic, dark cover with Colombian flag colors used very subtly, "GUÍA EXAMEN MINTIC" in clean serif font, amber accent stripe, 120+ pages thick appearance, study cards visible in background, --style raw --ar 4:3 --v 6
```

---

## 5. Foto de Perfil del Operador (Fotografía Real)

### Brief para la sesión fotográfica

El operador HJ6ABC necesita **1 foto principal** para usar como avatar personal. Esta foto coexistirá con los elementos gráficos de marca.

**Instrucciones de producción:**

```
ILUMINACIÓN:
- Principal: luz ámbar/naranja lateral desde la derecha (simular la luz del VFO)
  Temperatura de color: 2700K–3200K
- Relleno: luz fría muy suave desde la izquierda (0.3 de intensidad relativa)
- Sin luz de fondo — dejar hombro y cabeza fundir con el fondo oscuro

FONDO:
- Negro o gris muy oscuro (#0E0F12 si es digital)
- Opcional: rack de equipos desenfocado al fondo (f/1.8–2.8 bokeh fuerte)
- Sin elementos distractores visibles

ENCUADRE:
- Plano americano o busto (cabeza + hombros + parte del pecho)
- Ligero 3/4 — no frontal directo
- Espacio negativo a la izquierda del sujeto (para composición de logo)

VESTIMENTA:
- Camisa oscura (negro, azul marino, gris oscuro)
- Sin logos de otras marcas
- Opcional: audífonos de monitoring o micrófono de estudio visible en frame

EXPRESIÓN:
- Concentrado, no sonriendo forzado
- La mirada ligeramente hacia cámara pero con intención técnica
- La pose del Elmer que sabe, no del vendedor que convence

POST-PROCESADO:
- Grano de película sutil (ISO 800 simulado)
- Lift de sombras mínimo — mantener zonas muy oscuras
- Temperatura: ligeramente más cálida que captura
- Sin filtros instagrameables, sin preset de "vintage"
```

---

### Prompt alternativo si se usa IA para generar el avatar del operador

> ⚠️ Usar solo si no hay sesión fotográfica disponible. Siempre preferir foto real para credibilidad.

**Midjourney v6:**
```
professional portrait of a 54-year-old Colombian man, amateur radio operator, illuminated by warm amber VFO display glow from the right, dark background with bokeh of radio equipment, serious but approachable expression, slight 3/4 angle, technical operator aesthetic, photorealistic, cinematic lighting, --style raw --ar 1:1 --v 6 --no smiling, suits, cluttered background, vintage filters
```

---

## 6. Guía de Aplicación en Cada Red

| Red | Avatar | Banner | Post principal | Historia |
|-----|--------|--------|---------------|----------|
| **YouTube** | Logo símbolo sobre fondo oscuro | PROMPT C (2560×1440) | Thumbnail PROMPT D | — |
| **Instagram** | Logo símbolo | — | PROMPT E (1:1) | PROMPT F (9:16) |
| **Facebook Página** | Logo símbolo | PROMPT C (820×312) | PROMPT E | PROMPT F |
| **Twitter/X** | Logo símbolo | PROMPT C (1500×500) | Texto + PROMPT E | — |
| **QRZ.com** | Foto del operador (BRIEF fotografía) | — | — | — |
| **WhatsApp/Discord** | Logo símbolo | — | — | — |

---

## 7. Lo que Hace Coherente la Marca (Checklist)

Antes de publicar cualquier activo visual, verificar:

- [ ] El fondo principal es oscuro (`#0E0F12` o `#181A1F`)
- [ ] Hay al menos un elemento en ámbar (`#F2A93B`) — el color de marca
- [ ] La tipografía es IBM Plex Serif (títulos) o JetBrains Mono (datos)
- [ ] No hay filtros vintage, texturas de papel, o tonos sepia
- [ ] No hay elementos de "preppers" / militares / supervivencia
- [ ] El diseño funciona en blanco y negro (prueba de legibilidad)
- [ ] El diseño funciona a 40×40px (prueba de avatar)
- [ ] El tono visual es "ingeniero nocturno", no "coleccionista de radios antiguas"

---

## 8. Herramientas Recomendadas para Producción

| Tarea | Herramienta | Notas |
|-------|-------------|-------|
| Generar conceptos con IA | Midjourney v6 | Prompts de este documento |
| Vectorizar el ícono | Adobe Illustrator / Inkscape | A partir del concepto generado |
| Diseñar posts / thumbnails | Canva Pro o Adobe Express | Crear plantilla maestra con la paleta |
| Editar foto del operador | Lightroom / Darktable | Brief de fotografía sección 5 |
| Mock-ups de productos | Smartmockups.com | Superponer pantallas sobre dispositivos |
| Compresión para web | Squoosh.app | WebP, sin pérdida visible |

---

*Documento creado: Mayo 2026 — Proyecto HJ6ABC · radio*
*Actualizar cuando cambie el sistema de diseño web o cuando se validen los assets con la audiencia.*
