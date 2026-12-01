# Landing de campaña · Caldén Elevaciones

Página de conversión para Google Ads, publicada en el mismo dominio pero **fuera del navbar** del sitio institucional.
Se usa como URL final de los anuncios y también puede encontrarse por búsqueda directa.

---

## 1. Archivos creados

| Archivo | Para qué sirve |
| --- | --- |
| `elevaciones-caba.html` | Landing de conversión (HTML + SEO + datos estructurados) |
| `css/landing.css` | Estilos propios de la landing (sin Bootstrap ni librerías externas) |
| `js/landing.js` | Formulario, atribución de campaña, conversiones, video y animaciones |
| `privacidad.html` | Política de privacidad (Google Ads la pide si el sitio recibe datos personales) |
| `assets/videos/landing-izaje-caba.mp4` | Video del hero optimizado: 16 s, 540×960, **1,1 MB** (antes 4 MB) |
| `assets/videos/Video para Landing.mp4` | Video original que enviaste (queda como fuente, no lo usa la página) |
| `assets/images/landing/javier-izador-calden.jpg` | Foto de Javier para la sección “Quiénes somos” |
| `assets/images/landing/maniobra-izaje-caba-poster.jpg` | Primer fotograma del video (poster, 720×1280) |
| `assets/images/landing/og-elevaciones-caba.jpg` | Imagen para compartir en WhatsApp/redes/Google (1200×630) |
| `assets/images/landing/equipo-izaje-profesional-caba.jpg` | Foto optimizada para la landing (900×1200) |
| `assets/images/landing/izaje-vidrios-mamparas-caba.jpg` | Foto optimizada para la landing (900×1200) |
| `assets/images/landing/izaje-perfiles-obra-caba.jpg` | Foto optimizada para la landing (900×1200) |
| `assets/images/landing/izaje-muebles-pesados-caba.jpg` | Foto optimizada (reserva, no se usa en la página) |
| `sitemap.xml` | Se agregaron la landing y la política de privacidad |

No se modificó `index.html`, `about.html`, `contact.html`, el navbar ni el pie del sitio institucional.

---

## 2. URL pública

- Producción: **https://caldenelevaciones.com/elevaciones-caba**
- También responde con la extensión: `https://caldenelevaciones.com/elevaciones-caba.html`
  (el `<link rel="canonical">` apunta a la versión sin `.html` para no duplicar contenido).
- El `.htaccess` del hosting ya tiene la regla que quita la extensión `.html`, así que la URL limpia funciona igual.

**¿Por qué no está en el navbar?** Porque es una página de campaña: si un visitante de Google Ads entra y ve el menú del sitio, se distrae y se va. La cabecera de la landing solo tiene logo, teléfono y botón de presupuesto.

---

## 3. Qué se tomó del sitio existente

### Branding
- **Logo:** `assets/images/Logo_Calden_elevaciones.png` (372×177).
- **Colores:** negro-verde `#151D12` (marca), verde `#165239` (acento/CTA), blanco y gris claro `#F6F6F2`.
- **Tipografías:** Bebas Neue (títulos) + Manrope (texto), las mismas del home.
- **Tono:** español rioplatense, directo, profesional.

### Dominio y contacto
- Dominio: `https://caldenelevaciones.com` (sin `www`, HTTPS).
- Teléfono: `11 2806-4699` → `tel:+541128064699`.
- WhatsApp: `https://wa.me/5491128064699`.
- Email: `info@caldenelevaciones.com`.
- Instagram: `@caldenelevaciones`.

### Argumentos reales del negocio (reutilizados, sin inventar datos)
- Grúa homologada y certificada, operada por personal capacitado.
- Alcance **132 m / 45 pisos** y **400 kg** por elevación.
- Seguro de accidentes personales, responsabilidad civil cuando el trabajo lo requiere.
- Cláusulas de no repetición a favor del consorcio.
- Personal de seguridad e higiene con ATS al día.
- Embalaje y protección de la pieza.
- Cobertura: CABA, GBA e interior de Buenos Aires.
- Presupuesto sin cargo; respuesta en menos de 2 horas (dato que ya usa `contact.html`).

### Reseñas de Google (ficha real del cliente)
- Ficha: **Caldén Elevaciones – Izajes y Mudanzas en Altura en CABA y GBA**.
- Puntaje: **5,0** con **45 reseñas** (dato tomado de Google, diciembre 2026).
- La landing muestra 5 reseñas textuales reales (Carla Liberman, Leonardo Scinto, Sonia Botindari, Valentina D.Q. y Fernando Calcagni) con el puntaje y un enlace a la ficha.
- Enlace usado: `https://share.google/wEXv50BejuiPZjrkJ` (el que enviaste).
- **No se agregó `aggregateRating` al schema**: Google no muestra estrellas para reseñas auto-publicadas y su política desaconseja usar reseñas de Google como si fueran propias en los datos estructurados. El puntaje se muestra en pantalla, con atribución y enlace a la ficha, que es la forma correcta.
- Al actualizarse la cantidad de reseñas, hay que editar el número en `elevaciones-caba.html` (buscar “45 reseñas”) y en el badge del hero.


---

## 4. SEO implementado

### Metadatos principales
| Etiqueta | Valor |
| --- | --- |
| `title` | `Subir muebles por el balcón en CABA \| Presupuesto gratis` (56 caracteres) |
| `description` | 146 caracteres, con beneficio + oferta |
| `canonical` | `https://caldenelevaciones.com/elevaciones-caba` |
| `robots` | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` |
| `hreflang` | `es-ar` |

### SEO geolocalizado (el sitio institucional no lo tenía)
```html
<meta name="geo.region" content="AR-C">
<meta name="geo.placename" content="Ciudad Autónoma de Buenos Aires, CABA, Argentina">
<meta name="geo.position" content="-34.6037;-58.3816">
<meta name="ICBM" content="-34.6037, -58.3816">
```
Además, la página nombra barrios de CABA y localidades del GBA en la sección de cobertura, lo que refuerza la relevancia local.

### Open Graph / Twitter
Imagen `og-elevaciones-caba.jpg` (1200×630), título, descripción, `og:locale=es_AR` y `og:site_name`.

### Datos estructurados (JSON-LD, un solo `@graph`)
1. `LocalBusiness` + `HomeAndConstructionBusiness` (teléfono, email, geo, `areaServed`, `sameAs`).
2. `Service` con `provider` y `offers` (“Presupuesto sin cargo”).
3. `WebPage` con imagen principal y `inLanguage: es-ar`.
4. `VideoObject` del video de la maniobra (duración `PT31S`, poster, `contentUrl`).
5. `FAQPage` con las 8 preguntas frecuentes **visibles** en la página (mismo texto, requisito de Google).

### Rastreo
- `robots.txt` ya permite todo el sitio: la landing es indexable.
- `sitemap.xml`: se agregó la landing (prioridad 0.8) y privacidad (0.3).

> **Decisión comercial:** la página queda indexable porque pediste que también aparezca si alguien la busca. Si en algún momento preferís reservarla solo para Ads (para no competir con el home), cambiá en el `<head>` el `meta robots` por `noindex, follow` y quitá la URL del `sitemap.xml`.

---

## 5. Estructura de conversión

1. **Hero**: el video de la maniobra va como **fondo a pantalla completa** (desktop y mobile), oscurecido con un degradado para que el texto se lea. Título en cuatro líneas —“Subimos muebles, / materiales de construcción, / y todo **por el balcón** / en CABA y GBA · hasta **400 kg**”—, dos CTA, badge de Google (5,0 · 45 reseñas) y métricas de credibilidad (en mobile se ocultan las métricas porque los números ya están en el título y en el texto). Controles de play/pausa y sonido en la esquina inferior.
2. **Franja de materiales**: refuerza la palabra clave y muestra amplitud de servicio.
3. **Formulario corto** (4 campos obligatorios) pegado al primer scroll: es el objetivo principal de la campaña.
4. **Dolor**: las 4 situaciones que traen consultas (no entra, el consorcio no autoriza, riesgo de rotura, obra frenada) + frase de resolución.
5. **Trabajos reales**: 3 fotos del sitio con pie descriptivo.
6. **Quiénes somos**: foto de Javier + relato de la empresa (+3 años, equipo propio, trato directo). Responde “¿quién está detrás?” antes de que el visitante se lo pregunte.
7. **Cómo trabajamos**: 4 pasos, incluido el envío de documentación al consorcio (objeción nº 1).
8. **Qué subimos**: 12 categorías con CTA secundario a WhatsApp.
9. **Respaldo y seguridad**: checklist de seguros/ATS + botón “Pedir presupuesto + documentación”.
10. **Reseñas de Google**: puntaje 5,0, 45 reseñas y 5 opiniones reales en un **carrusel continuo en loop** (las tarjetas se desplazan solas, se detienen al pasar el mouse y tienen botón “Pausar/Reanudar”), más enlace a la ficha.
11. **Cobertura del servicio**: listado CABA / GBA / Interior con barrios y localidades + **mapa de Google** embebido (`#cobertura`).
12. **FAQ**: 8 preguntas que frenan la compra (precio, seguridad, consorcio, plazos, lluvia).
13. **CTA final** + teléfono clickeable.
14. **Footer liviano** con enlaces al sitio y a privacidad.

Elementos de fricción cero:
- Barra fija en mobile con “Presupuesto gratis” + “WhatsApp” (se oculta mientras el formulario está en pantalla).
- Botón flotante de WhatsApp en desktop.
- Todos los enlaces de WhatsApp abren con mensaje preescrito.

---

## 6. Formulario

**Campos:** Nombre*, WhatsApp*, ¿Qué necesitás subir?*, Pisos*, Zona o barrio*, Detalle (opcional).
Se eliminaron email, tipo de proyecto, material cerrado y peso obligatorio para bajar la fricción (el sitio institucional pide 7 campos obligatorios).

**Al enviar, el formulario abre WhatsApp** con la consulta ya escrita (nombre, WhatsApp, qué necesita subir, pisos, zona y detalle). El visitante solo revisa y toca “enviar”.

- La apertura se hace con un click real sobre un enlace durante el gesto del usuario, así el navegador no la bloquea como pop-up.
- Si el navegador no abre la app, el panel de éxito muestra el botón “Abrir WhatsApp” con el mismo mensaje precargado.
- El botón del formulario dice **“Pedir presupuesto por WhatsApp”**, para que el visitante sepa qué va a pasar.

**Registro del lead (respaldo):** en paralelo y sin bloquear la pantalla, los datos se envían al mismo Google Apps Script del sitio (`js/gs.js`), con tres niveles de respaldo:

1. `fetch` directo al Apps Script (con `Content-Type: text/plain` para evitar el preflight CORS y `keepalive` para que el envío sobreviva al cambio de app).
2. Reintento a través de `corsproxy.io` (igual criterio que el sitio actual).
3. `FormSubmit` por email a `info@caldenelevaciones.com`.

Así el lead queda registrado en la planilla **aunque el visitante no llegue a enviar el mensaje** en WhatsApp, y si los tres canales fallan la conversación ya está abierta en WhatsApp: el lead no se pierde.

**Columnas que se envían a la planilla:** las mismas que ya usa el sitio (`name`, `phone`, `email`, `projectType`, `material`, `floors`, `weight`, `location`, `message`, `timestamp`) más campos nuevos de campaña: `material_label`, `floors_label`, `landing`, `landing_variant`, `gclid`, `wbraid`, `gbraid`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `page`, `referrer`.

- En `projectType` la landing envía `campaña-ads`, así podés filtrar en la planilla qué filas vienen de la campaña.
- Si preferís una planilla separada, cambiá `formEndpoint` en `js/landing.js`.

**Anti-spam:** campo trampa oculto (`empresa`) + validación en el navegador.

**Atribución:** `gclid`, `wbraid`, `gbraid` y todos los UTM se capturan de la URL, se guardan en `sessionStorage` y se envían con cada consulta. Fundamental para saber qué palabra clave generó cada lead.

---

## 7. Configurar Google Ads (conversiones)

Abrí `js/landing.js` y completá **solo** el objeto `CALDEN_CONFIG`:

```js
googleAds: {
    conversionId: 'AW-XXXXXXXXX',   // tu ID de conversión
    leadLabel: 'XXXXXXXXXXXXXXXX',  // etiqueta "Envío de formulario"
    whatsappLabel: 'XXXXXXXXXXXXXXXX', // etiqueta "Clic en WhatsApp"
    phoneLabel: '',                 // opcional
    leadValue: 0,                   // valor por lead en ARS (opcional)
    sendPhone: false
}
```

Mientras esos campos estén vacíos **no se carga ningún script de medición**: la página no pierde velocidad.

### Eventos que ya dispara la página
| Evento | Cuándo | Conversión de Ads |
| --- | --- | --- |
| `generate_lead` | Formulario enviado (abre WhatsApp + registra en planilla) | sí (`leadLabel`) |
| `whatsapp_redirect` | Redirección del formulario a WhatsApp | no (solo dataLayer) |
| `whatsapp_click` | Clic en cualquier botón de WhatsApp | sí (`whatsappLabel`) |
| `phone_click` | Clic en el teléfono | opcional (`phoneLabel`) |
| `cta_form_click` | Clic en un botón que lleva al formulario | no (solo dataLayer) |
| `google_reviews_click` | Clic en el badge o en “Ver todas en Google” | no (solo dataLayer) |
| `form_start` | Primer foco en el formulario | no (micro-conversión) |
| `video_play` | Reproducción del video | no |
| `form_error` | Falló la validación o la red | no |

Todos los eventos se empujan también a `window.dataLayer`, así que funcionan con **GTM/GA4** aunque no uses el ID de Ads. Si usás GTM, cargá `gtmId` y esa vía reemplaza al `gtag` directo.

### Pasos sugeridos en la cuenta de Ads
1. Crear dos acciones de conversión: *Formulario landing* (categoría “Enviar formulario de contacto”) y *WhatsApp* (categoría “Contacto”). En ambas: **una conversión por clic**.
2. Copiar el ID y las etiquetas al objeto de configuración.
3. En cada grupo de anuncios, URL final:
   `https://caldenelevaciones.com/elevaciones-caba`
   Con parámetro final (opcional):
   `https://caldenelevaciones.com/elevaciones-caba?utm_source=google&utm_medium=cpc&utm_campaign=izaje-caba&utm_term={keyword}`
   (Google reemplaza `{keyword}` y agrega `gclid` automáticamente.)
4. Activar **extensiones de llamada** con el `11 2806-4699` y horario comercial.
5. Extensión de texto destacado: “Presupuesto sin cargo”, “Hasta 45 pisos”, “Grúa homologada”, “Cobertura CABA y GBA”.
6. Extensiones de enlace: “Ver maniobras” → `#que-subimos` no sirve como URL final de extensión (Google pide URL absoluta); usar `https://caldenelevaciones.com/elevaciones-caba#que-subimos`.

### Keywords de partida (intención transaccional)
```
subir muebles por el balcón
subir muebles por balcón caba
cuánto cuesta subir un sillón por el balcón
mudanza por balcón precio
izaje de muebles caba
subir tina por el balcón
subir jacuzzi por balcón
grúa para muebles caba
elevaciones en altura caba
subir vidrios por el balcón
subir materiales por el balcón obra
```

### Negativas recomendadas
```
gratis · curso · alquiler de grúa · autoelevador · plataforma telescópica
trabajo · empleo · curriculum · opiniones · que significa
```

> Para la landing conviene un grupo de anuncios por tema (muebles / tinas y jacuzzis / vidrios / obra) y anuncios RSA que repitan “por el balcón” + “CABA”.

---

## 8. Checklist antes de publicar

- [ ] Subir `elevaciones-caba.html`, `privacidad.html`, `css/landing.css`, `js/landing.js` y la carpeta `assets/images/landing/`.
- [ ] Verificar que el video esté en `assets/videos/landing-izaje-caba.mp4` (1,1 MB; si lo cambiás, actualizá el `<source>` y el poster).
- [ ] Abrir `https://caldenelevaciones.com/elevaciones-caba` en el celular y en desktop.
- [ ] Enviar una consulta de prueba y confirmar que la fila llega a la planilla **y** que se ve el mensaje de éxito.
- [ ] Cargar el ID de conversión de Ads en `js/landing.js` y probar con Google Tag Assistant.
- [ ] Dar de alta la URL en Search Console (Inspección de URL → Solicitar indexación) y reenviar el sitemap.
- [ ] En Ads: URL final apuntando a la landing, extensiones de llamada y texto destacado cargadas.
- [ ] Revisar en Ads la “Experiencia en la página de destino” (debe quedar por encima del promedio; la página pesa ~0 dependencias externas más allá de las fuentes).

---

## 9. Rendimiento (por qué esta landing es liviana)

- Sin Bootstrap, sin AOS, sin Font Awesome: **CSS propio (~45 KB)** e iconos SVG inline.
- Única dependencia externa: Google Fonts (Bebas Neue + Manrope) con `preconnect`.
- **Primera pantalla: ~1,3 MB** (66 KB HTML + 45 KB CSS + 28 KB JS + 46 KB poster + 1,1 MB de video). Antes el video solo pesaba 4 MB.
- El video se reencodeó a **16 s, 540×960, sin audio y con `faststart`**: mismo contenido (izado + entrega en el balcón) en 1,1 MB.
- El mapa de cobertura usa `loading="lazy"`: solo se descarga cuando el visitante baja hasta esa sección.
- El video de fondo arranca **automáticamente, silenciado y en loop** al ingresar (atributo `autoplay` + `play()` inmediato desde JS, sin esperar al evento `load`).
- Si el navegador bloquea el autoplay (ahorro de energía, política de datos o iOS), se reintenta cuando el video tiene datos y con el primer gesto del usuario.
- Se pausa al cambiar de pestaña o cuando el hero sale de pantalla, y **retoma al volver** (salvo que el usuario lo haya pausado con el botón).
- Botones de play/pausa y sonido siempre disponibles (el video arranca silenciado).
- Imágenes con `width`/`height` explícitos, `loading="lazy"` y `decoding="async"` para evitar saltos de layout.
- Respeta `prefers-reduced-motion`.

---

## 10. Cambios frecuentes

| Quiero cambiar… | Dónde |
| --- | --- |
| Teléfono / WhatsApp | Buscar `541128064699` y `1128064699` en `elevaciones-caba.html`, `privacidad.html` y `js/landing.js` |
| Textos del hero | `<h1>` y `.hero-lead` en `elevaciones-caba.html` |
| Video | Reemplazar `assets/videos/landing-izaje-caba.mp4` (y el poster en `assets/images/landing/`). Conviene reencodearlo: 16 s, 540×960, sin audio, CRF 34 |
| Colores | Variables `:root` al inicio de `css/landing.css` |
| **Editaste `css/landing.css` o `js/landing.js`** | **Subí la versión en `elevaciones-caba.html`: `?v=3` → `?v=4` (en el `<link>` del CSS y en el `<script>`). Si no, los navegadores siguen usando la copia vieja en caché y la página se ve rota.** |
| Destino del formulario | `CALDEN_CONFIG.formEndpoint` en `js/landing.js` |
| Mostrar/ocultar el formulario largo | Sección `#presupuesto` de `elevaciones-caba.html` |
| Indexar o no la página | `meta robots` del `<head>` + `sitemap.xml` |

---

## 11. Observaciones sobre el sitio actual (detectadas en la auditoría)

1. **No tenía meta tags geográficos** (`geo.region`, `geo.position`, `ICBM`). La landing los incorpora; conviene sumarlos también a `index.html` y `contact.html`.
2. **El formulario de contacto pide 7 campos obligatorios** (incluido email y peso). En la landing se redujo a 4 para maximizar conversión.
3. **El `.htaccess` incluye una regla anti-hotlinking** que bloquea `.css` y `.js` cuando el `Referer` no es el dominio. Si algún día el sitio se muda a un hosting Apache, esa regla puede romper la carga de estilos en visitas que llegan desde Google. Hoy no aplica porque el sitio se publica en GitHub Pages (que ignora `.htaccess`).
4. **El video del hero del home es vertical (576×1024)** y se usa como fondo de escritorio; se ve recortado. No es parte del alcance de esta landing, pero vale corregirlo con una versión horizontal.
5. **No existía página de privacidad.** Se creó `privacidad.html` porque Google Ads la exige cuando el sitio recolecta datos personales.
6. El `sitemap.xml` tenía `lastmod` a futuro (2026-04-06); se mantuvo el criterio existente y las URLs nuevas usan la fecha de publicación.
7. **Teléfono en Google:** la ficha de Google muestra **011 2313-8990**, pero el número correcto de la empresa es **11 2806-4699** (el que usa el sitio y la landing). Hay que corregirlo en la ficha de Google Business para que coincida con la extensión de llamada de Ads.
8. La ficha de Google figura en **Calle & Perú, C1040** (Monserrat) y con **54 fotos**: vale sumar esas fotos a la landing más adelante si querés más prueba visual.

---

*Documento generado junto con la landing. Última actualización: diciembre de 2026.*
