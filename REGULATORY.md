# REGULATORY.md — Cumplimiento Regulatorio y Protocolo de Operación

## Marco Regulatorio Aplicable

### Colombia — MinTIC / ANE
- **Ley 1341 de 2009**: Marco general de TIC, incluye servicio de radioaficionado
- **Decreto 1078 de 2015 / Decreto 963 de 2009 compilado**: Marco vigente para categorías, distintivos y bandas del servicio de radioaficionado
- **Categorías de licencia**: Segunda o de Novicio (indicativo HJ), Primera o de Experto (indicativo HK), y Categoría Avanzada (indicativo HK)
- **Indicativo del proyecto**: HJ6ABC → actualmente asociado a categoría Segunda/Novicio, con narrativa de progresión hacia Primera/Experto (HK)
- **Bandas autorizadas HJ / Segunda**: acceso a VHF/UHF y a segmentos específicos de HF (incluye 160m, 80m parcial, 40m, 15m y 10m según tipos de emisión autorizados). No presentar HJ como "sin HF"; presentar como HF con restricciones.
- **Bandas autorizadas HK / Primera y Avanzada**: acceso más amplio a las bandas atribuidas al servicio, de acuerdo con la categoría y condiciones técnicas vigentes

### Internacional — ITU / FCC Parte 97
- **ITU Radio Regulations Article 25**: Marco internacional del servicio de aficionados
- **FCC Part 97.113 (referencia)**: Prohibición de transmisiones con interés pecuniario en bandas de aficionado
- **Equivalente colombiano**: El marco MinTIC define el servicio de radioaficionado como actividad técnica/personal no comercial. Mantener separación absoluta entre operación on-air y actividad comercial digital.

## Regla de Separación Comercial — PROTOCOLO DETALLADO

### LO QUE ESTÁ PROHIBIDO EN TRANSMISIONES ON-AIR

Cuando se presiona el PTT (Push-To-Talk) en cualquier banda de aficionados:

**NUNCA mencionar**:
- URL de sitio web (ni siquiera "visítennos en...")
- Nombre del canal de YouTube
- Discord, Patreon, o cualquier plataforma de pago
- Precios de productos
- "Compren", "adquieran", "suscríbanse"
- Cualquier referencia a actividad comercial

**SÍ es aceptable en transmisiones**:
- Identificación reglamentaria: "HJ6ABC, Bogotá, Colombia"
- Contenido técnico puro: "Estoy operando con un dipolo casero en 40 metros"
- Intercambio de reportes de señal estándar (RST)
- Participación en nets y concursos
- Experimentación técnica legítima

### LO QUE ESTÁ PERMITIDO EN PLATAFORMAS DIGITALES

En YouTube, Blog, Discord, correo electrónico, redes sociales:
- Promoción completa de productos y servicios
- Links a pasarelas de pago
- Precios y ofertas
- Call-to-action de venta
- Monetización por AdSense en YouTube
- Contenido patrocinado (si aplica en el futuro)

### ZONA GRIS — QRZ.com

QRZ.com es una base de datos de indicativos de radioaficionados. La biografía del indicativo es visible para toda la comunidad.

**Uso aceptable**: Incluir en la biografía de HJ6ABC:
- Link al blog personal (sin lenguaje de venta directo)
- Link al canal de YouTube (presentado como "contenido técnico")
- Mención de que el operador comparte herramientas gratuitas
- Foto de la estación

**Uso NO aceptable**: 
- "Compra mis codeplugs en [URL]"
- Precios de productos
- Banners publicitarios
- Lenguaje de venta directo

**Template de biografía QRZ.com recomendado**:
```
HJ6ABC — Bogotá, Colombia
Operador de HF (Kenwood TS-140S) y DMR (Baofeng DM-1702).
Interesado en DX, antenas caseras y modos digitales.
Comparto herramientas y tutoriales técnicos en:
🌐 Blog: [url-del-blog]
📺 YouTube: [url-del-canal]
73 de HJ6ABC
```

## Checklist Pre-Transmisión (Cumplimiento)

Antes de CADA sesión de operación en bandas de aficionado:

- [ ] ¿Estoy identificándome correctamente con mi indicativo? (HJ6ABC al inicio y cada 10 minutos)
- [ ] ¿Estoy operando dentro de las bandas autorizadas para mi categoría?
- [ ] ¿La grabación del video (si es para YouTube) NO incluirá ninguna mención comercial durante las transmisiones?
- [ ] ¿Mi log de contactos está actualizado y disponible para inspección?
- [ ] ¿La potencia de transmisión es la mínima necesaria para el contacto?

## Riesgos Regulatorios y Mitigación

### Riesgo 1: Mención accidental durante transmisión
- **Probabilidad**: Media (especialmente en streams en vivo)
- **Consecuencia**: Posible queja ante el MinTIC, sanción administrativa
- **Mitigación**: Protocolo escrito. Si ocurre accidentalmente, corregir inmediatamente al aire: "Disculpen la mención fuera de lugar". En post-producción, cortar la mención antes de publicar.

### Riesgo 2: Denuncia ante el MinTIC por operadores celosos
- **Probabilidad**: Media-alta (la comunidad es vigilante)
- **Consecuencia**: Investigación administrativa
- **Mitigación**: Mantener separación absoluta. Documentar todo. El blog y las herramientas existen independientemente de la licencia de radioaficionado.

### Riesgo 3: Contenido educativo confundido con asesoría profesional
- **Probabilidad**: Baja
- **Consecuencia**: Responsabilidad civil si alguien se lesiona construyendo una antena
- **Mitigación**: Disclaimer en todos los productos y contenido: "Este material es educativo. La construcción de antenas involucra riesgos eléctricos. El usuario asume toda responsabilidad."

### Riesgo 4: Tributario — DIAN
- **Probabilidad**: Baja inicialmente, crece con los ingresos
- **Consecuencia**: Obligaciones de IVA y renta sobre ingresos digitales
- **Mitigación**: Al superar el umbral de ~$1,500 USD/mes, consultar con contador. Los ingresos digitales en USD están sujetos a retención en la fuente. Registrar actividad económica apropiada ante la DIAN. Considerar SAS si los volúmenes lo justifican.

## Disclaimers Obligatorios

### En todos los productos de pago (footer del PDF/landing page):
```
Disclaimer: Este material tiene fines exclusivamente educativos y no constituye 
asesoría profesional de ingeniería ni reemplaza la formación regulatoria oficial 
del MinTIC. La construcción de antenas y la manipulación de equipos electrónicos 
conllevan riesgos inherentes. El usuario es responsable de verificar la legalidad 
de la operación de equipos de radio en su jurisdicción y de cumplir con las 
regulaciones locales de seguridad eléctrica. HJ6ABC Radio no se hace responsable 
por daños derivados del uso de este material.
```

### En la página de venta (términos y condiciones):
```
Política de devolución: Devolución completa dentro de los primeros 7 días 
posteriores a la compra si el producto no cumple con la descripción. 
Contactar a [email de soporte].

Impuestos: Los precios no incluyen impuestos locales que puedan aplicar 
según la jurisdicción del comprador.
```

## Protección de Propiedad Intelectual

### Lo que SÍ podemos proteger:
- Textos originales (guías, posts de blog) — derechos de autor automáticos
- Diseño gráfico de planos de antenas — derechos de autor
- Software de las herramientas web — derechos de autor sobre el código
- Marca "HJ6ABC Radio" — registrable ante la SIC (Colombia)

### Lo que NO podemos proteger:
- Fórmulas de cálculo de antenas (dominio público / ciencia)
- Datos de repetidoras DMR (son de BrandMeister, datos abiertos)
- Frecuencias y bandas (reguladas por ITU/MinTIC)
- El formato codeplug (especificación del fabricante)

### Licencia de uso recomendada para productos:
- **Infoproductos**: Licencia personal no transferible. Prohibida la redistribución.
- **Codeplugs**: Licencia personal. Los datos subyacentes son públicos; la curación y empaquetado son el valor añadido.
- **Herramientas web**: Uso gratuito, código fuente no publicado.
