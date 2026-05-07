# BOTTLENECKS.md — Cuellos de Botella, Riesgos y Mitigaciones

## Matriz de Riesgos

Cada cuello de botella está clasificado por impacto (CRÍTICO / ALTO / MEDIO) y probabilidad.

---

## CB1: Dependencia de un Solo Talento On-Camera

| Atributo | Detalle |
|----------|---------|
| **Impacto** | CRÍTICO |
| **Probabilidad** | Media |
| **Descripción** | Todo el activo de credibilidad y audiencia reside en una sola persona (HJ6ABC, 54 años). Enfermedad, desánimo, conflicto interpersonal o retiro paraliza el 100% del ingreso por contenido de video. |

**Vectores de fallo**:
- Enfermedad o problema de salud del operador
- Burn-out por la carga de producir contenido consistentemente
- Desalineación estratégica entre el operador y el productor ejecutivo
- El operador pierde interés en el proyecto

**Mitigaciones**:
1. **Crear IP independiente del rostro**: Las herramientas web (calculadora, semáforo, codeplug generator) generan tráfico y valor sin necesidad de video nuevo. Priorizar su desarrollo.
2. **Grabar contenido en lote (batch recording)**: En días de alta energía, grabar 3-4 videos de una sola sesión. Crea buffer de 2-3 semanas de publicación.
3. **Documentar el know-how**: Manual de producción que permita a un tercero editar y publicar si el operador solo graba el raw footage.
4. **Diversificar formatos**: Posts de blog, PDFs, y herramientas web no requieren presencia on-camera. Si el operador se ausenta 1 mes, el blog y las herramientas siguen generando.
5. **Acuerdo escrito entre las partes**: Definir roles, expectativas de dedicación, y reparto de ingresos para prevenir conflictos.

---

## CB2: Velocidad de Producción de Contenido

| Atributo | Detalle |
|----------|---------|
| **Impacto** | CRÍTICO |
| **Probabilidad** | Alta |
| **Descripción** | YouTube premia consistencia, pero 1-2 videos/semana puede ser irreal al inicio. La fricción técnica de grabación, edición, SEO y publicación amenaza la cadencia sostenible. |

**Vectores de fallo**:
- La edición de un video de 10 minutos toma 4-6 horas sin optimizar
- La transcripción y adaptación a blog añade 2-3 horas más
- El operador tiene disponibilidad limitada para grabar

**Mitigaciones**:
1. **Separación estricta de roles**: El operador SOLO graba (30-60 min/sesión). El productor ejecutivo edita, publica, SEO-optimiza, y adapta a blog.
2. **Templates de edición en DaVinci Resolve**: Intro/outro pre-fabricados, lower thirds, transiciones estándar. Reducen edición de 6h a 2h.
3. **Descript para cortes automáticos**: Elimina silencios, genera transcripción automática, permite edición por texto.
4. **IA para borradores de blog**: Transcripción → Claude/Codex → borrador 80% → revisión humana. Reduce adaptación a blog, pero siempre requiere validación técnica del operador.
5. **Pipeline de automatización n8n**: YouTube upload → trigger n8n → genera metadatos, thumbnails con plantilla, publica en redes.
6. **Cadencia sostenible**: Empezar con 1 video/semana (no 2). Escalar solo cuando el pipeline esté optimizado.

---

## CB3: Tamaño del Mercado Hispano

| Atributo | Detalle |
|----------|---------|
| **Impacto** | ALTO |
| **Probabilidad** | Certeza |
| **Descripción** | La comunidad hispanohablante activa de radioaficionados es una fracción pequeña del total global. Las cifras disponibles son estimativas y deben tratarse como hipótesis, no como base contable. El TAM limita el techo de ingresos si el proyecto se queda solo en español y solo en productos de bajo ticket. |

**Mitigaciones**:
1. **Contenido bilingüe desde el mes 6**: Subtítulos en inglés (YouTube auto-translate + revisión humana). Las herramientas web en inglés.
2. **Precio en USD**: Atrae compradores de España (€), EEUU ($), y otros mercados con mayor poder adquisitivo.
3. **SEO en inglés para herramientas**: La calculadora de antenas, el semáforo NOAA y el codeplug generator pueden servir a la audiencia global sin traducir video.
4. **Aceptar el techo inicial**: $1,200-$1,600 USD/mes a 12 meses sería un buen escenario para un proyecto validado, no una garantía. No necesita reemplazar un salario completo para ser rentable.

---

## CB4: Regulación Comercial (Parte 97.113 / MinTIC)

| Atributo | Detalle |
|----------|---------|
| **Impacto** | ALTO |
| **Probabilidad** | Media |
| **Descripción** | Cualquier mención comercial durante transmisiones on-air puede constituir una infracción sancionable. La comunidad de radioaficionados es especialmente vigilante y denunciante. |

**Mitigaciones**:
1. **Protocolo escrito de separación on-air/off-air** (ver REGULATORY.md)
2. **Checklist pre-transmisión** obligatorio antes de cada sesión
3. **Post-producción de videos**: Si una mención comercial escapa durante una grabación on-air, cortarla antes de publicar
4. **Auditoría semestral del log de operaciones**: Verificar que ninguna QSO registrada contenga actividad comercial
5. **Asesoría legal preventiva**: Si los ingresos superan $500/mes, consultar abogado especializado en telecomunicaciones

---

## CB5: Pasarelas de Pago para Colombia

| Atributo | Detalle |
|----------|---------|
| **Impacto** | ALTO |
| **Probabilidad** | Alta |
| **Descripción** | Stripe no debe asumirse como disponible para el flujo operativo colombiano. PayPal, Wise, Gumroad, Lemon Squeezy y ePayco cambian disponibilidad, comisiones, verificación y rutas de retiro. |

**Mitigaciones**:
1. **Evaluar Lemon Squeezy**: Prioridad por merchant of record y soporte amplio, pero validar cuenta, checkout, webhook y payout antes de depender de él.
2. **Hotmart**: Plataforma brasileña con fuerte presencia en Latam. Buena para infoproductos. Comisión más alta pero retiros en COP directos.
3. **Wise / PayPal / banco local**: Validar disponibilidad exacta de recepción y retiro para Colombia antes de publicar checkout.
4. **Plan B: estructura formal colombiana**: Si los volúmenes justifican ($500+/mes), consultar contador sobre persona natural, régimen tributario o SAS; no asumir que SAS resuelve Stripe.
5. **Probar la pasarela ANTES de tener tráfico**: Hacer una transacción de prueba de $1 USD en la semana 3, no en la semana 12.

---

## CB6: Ciclo Largo hasta Primera Venta

| Atributo | Detalle |
|----------|---------|
| **Impacto** | ALTO |
| **Probabilidad** | Alta |
| **Descripción** | El modelo de contenido orgánico requiere entre 6-12 meses de acumulación de audiencia antes de que los ingresos sean consistentes. Riesgo de abandono por burn-out o desmotivación. |

**Mitigaciones**:
1. **MVP vendible desde la semana 4**: Pack de codeplugs DMR a $19 USD, con opción de cupón piloto si el mercado lo exige. No necesita audiencia masiva. Se puede vender directamente en grupos de WhatsApp de radioaficionados locales.
2. **Consultoría 1:1 antes de tener gran audiencia**: Se puede ofrecer en clubes locales de radioafición desde el día 1.
3. **Ventas directas por canales no escalables**: WhatsApp personal, clubes de radio locales, QRZ.com. No son escalables pero validan la demanda.
4. **Hito de motivación**: Definir "$50 USD en los primeros 60 días" como primer hito. Es alcanzable y psicológicamente importante.
5. **Inversión baja**: El costo operativo es ~$50/mes. No hay presión financiera para que "funcione rápido".

---

## CB7: Actualización de Codeplugs y Herramientas

| Atributo | Detalle |
|----------|---------|
| **Impacto** | MEDIO |
| **Probabilidad** | Alta |
| **Descripción** | La API de BrandMeister y los repetidores activos cambian con frecuencia. Un codeplug desactualizado destruye la reputación técnica. El scraper NOAA puede romperse si cambian el DOM o la API. |

**Mitigaciones**:
1. **Automatización BrandMeister**: Script Python cron semanal que regenera codeplugs. Los clientes de pago reciben updates automáticos por email.
2. **Versionado con fecha**: Cada codeplug tiene fecha de corte visible ("Actualizado: 2025-12-01"). Transparencia total.
3. **Tests automáticos para scrapers**: pytest verificando que el shape del response de NOAA no haya cambiado. Si falla → alerta Telegram.
4. **UptimeRobot**: Monitoreo cada 5 min de las 3 herramientas web.
5. **Commitment público**: "Actualizaciones gratuitas por 1 año" como argumento de venta.

---

## CB8: Barreras Técnicas del Vibe Coding

| Atributo | Detalle |
|----------|---------|
| **Impacto** | MEDIO |
| **Probabilidad** | Media |
| **Descripción** | Las herramientas web requieren mantenimiento continuo. El productor ejecutivo desarrolla con IA, lo que acelera el desarrollo pero puede crear deuda técnica si no se documenta. |

**Mitigaciones**:
1. **Documentación obligatoria**: Cada herramienta tiene un TOOL.md con: endpoint, lógica de negocio, dependencias, tests.
2. **Stack minimal**: No sobreingeniería. Calculadora en JS puro (sin framework). Scraper en Python con requests+BeautifulSoup. FastAPI para el backend.
3. **Despliegue simple**: Astro.js genera static → Vercel free tier. FastAPI → Docker en Hetzner. Sin Kubernetes, sin microservicios.
4. **Claude Code para debug**: Cuando algo se rompe, la sesión de IA tiene el contexto completo en los .md files para diagnosticar rápido.
5. **Límite de scope**: Máximo 3 herramientas web en los primeros 6 meses. No añadir más hasta que las 3 existentes estén estables.

---

## CB9: Competencia de Canales Anglosajones

| Atributo | Detalle |
|----------|---------|
| **Impacto** | MEDIO |
| **Probabilidad** | Baja a corto plazo |
| **Descripción** | Ham Radio Crash Course (280K subs), HamRadioConcepts (120K subs) y ARRL tienen décadas de ventaja. Si alguno decide producir contenido en español o si YouTube mejora su doblaje automático, parte de la ventaja competitiva desaparece. |

**Mitigaciones**:
1. **Localización profunda**: No basta con hablar español. Los codeplugs son para Colombia/Latam, los exámenes son del MinTIC, las regulaciones son locales. Un canal gringo doblado no reemplaza eso.
2. **Herramientas web como moat**: La calculadora, el semáforo y el codeplug generator son activos técnicos que un canal de video no tiene.
3. **Velocidad de monopolio**: Ser el primero en ocupar las keywords SEO en español crea una ventaja compuesta difícil de desplazar.
4. **Comunidad como lock-in**: La membresía Discord crea switching cost. Si el miembro ya paga $8/mes y conoce a la comunidad, no se va por un canal nuevo.

---

## CB10 — NUEVO ⚠️: KC5HWB ya lanzó "Ham Radio En Español"

| Atributo | Detalle |
|----------|---------|
| **Impacto** | ALTO |
| **Probabilidad** | Certeza (ya ocurrió) |
| **Descripción** | Jason Johnston (KC5HWB), operador del canal "Ham Radio 2.0" con 120K suscriptores en inglés, ya ha lanzado un canal secundario en español intentando capturar el mercado latinoamericano. Tiene respaldo algorítmico, producción profesional y tracción inicial por derrame de su canal principal. |

**Por qué no es un competidor imbatible** (análisis honesto):
- KC5HWB difícilmente tendrá profundidad inmediata en regulación MinTIC, trámite RABCA, contexto tributario colombiano y redes DMR locales. Sus tutoriales regulatorios tenderán a ser genéricos para Colombia.
- Sus codeplugs serán para repetidoras de EEUU, no de Colombia/Latam. No tiene el contexto local.
- No puede simular auténticamente la figura del "Elmer" latinoamericano — la audiencia lo percibirá como gringo traducido.
- Su ventaja es la inercia algorítmica. La nuestra es la autenticidad cultural y técnica local.

**Mitigaciones específicas por esta amenaza**:
1. **Urgencia de publicación**: MP2 (producción del primer video) debe ejecutarse en la **semana 1**, no en la semana 3. Cada semana de retraso permite que KC5HWB indexe más keywords.
2. **Ocupar keywords específicas de Colombia antes**: Priorizar "codeplug dmr colombia", "examen mintic radioaficionado", "repetidoras dmr bogotá" — keywords que KC5HWB nunca podrá rankear con autoridad.
3. **Publicar el primer video esta semana**: El video #1 sobre Baofeng DM-1702 + Windows 11 + "Radio read Fail!" captura el pain point más buscado. KC5HWB probablemente no tiene ese video en español.
4. **Construir la comunidad local rápido**: Discord con operadores colombianos y latinoamericanos crea un moat que una traducción nunca podrá replicar.
