# Origen de la Bahía: relevamiento técnico de la web actual

Relevado el 2026-12-02 sobre https://www.origendelabahia.com.ar (es/en/pt).
Las evidencias están en `raw/` (HTML y DNS), `content/` (texto, metadatos y capturas de cada página), `engine/` (flujo del motor) y `scripts/` (Playwright para repetir las pruebas).

## 1. Arquitectura en una línea

Dominio (DNS en Cloudflare) → proxy de Cloudflare que reparte por ruta:
- **Web de marketing**: Next.js (App Router/RSC) del web-builder de Pxsol, alojado en Cloudflare Pages (`x-served-by: pages-next-proxy`, `x-build-id`, `x-fw4-deploy-tag`).
- **Motor, check-in y legales**: backend PHP de Pxsol (`x-served-by: cdn-proxy`, cookie `PHPSESSID`).

Todo se sirve bajo el mismo dominio `www`.

## 2. Infraestructura y DNS (NO TOCAR sin plan)

| Elemento | Valor | Nota |
|---|---|---|
| Registro | NIC.ar, titular CUIT 20174192228, vence **2027-09-19** | |
| Nameservers | grace / merlin `.ns.cloudflare.com` | Hay que confirmar a nombre de quién está la cuenta de Cloudflare: ¿del hotel o de Pxsol? |
| `@` y `www` | IPs de Cloudflare (proxied) | El dominio sin www redirige con 301 a `https://www.` |
| **Email (MX)** | `mail.origendelabahia.com.ar` (200.58.112.174) y `mx1.` (200.58.122.206) | Hosting de email **Hostmar**. Cualquier cambio en el DNS tiene que conservarlos |
| SPF | `v=spf1 include:spf.hostmar.com -all` | Sin DMARC |
| `ftp.` | 2800:6c0:2::44 | Hostmar |
| TLS / HSTS | TLS 1.3, HSTS `includeSubDomains` | |
| Alternativo del motor | `origendelabahia.reservadirecto.com` (200, mismo motor y check-in) | |

## 3. Rutas: quién sirve cada una

| Ruta | Backend | Función | ¿Se puede reemplazar? |
|---|---|---|---|
| `/`, `/habitaciones`, `/servicios`, `/promociones`, `/galeria`, `/contacto`, `/promos` | Next.js Pxsol | Marketing | **Sí (es lo que vamos a rehacer)** |
| `/en/*`, `/pt/*` | Next.js Pxsol | Versiones en inglés y portugués | Sí, mantener las mismas URLs |
| `/api/internal/comments/list` | Next.js Pxsol | Reseñas | Lo usa la web actual |
| `/lp.html` | PHP Pxsol + EngineBuilderX | **Motor de reservas** | **NO** |
| `/app/` (`/app/login`) | PHP/React Pxsol | **Check-in y cancelación online** (apellido + número de reserva) | **NO** |
| `/terms.php`, `/policies.php`, `/cookiespolicies.php` `?pos=OrigendelaBahia` | PHP Pxsol | Legales | NO, se enlazan |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Next.js Pxsol | SEO | Se regeneran en la web nueva |
| `/cdn-cgi/*` | Cloudflare | Protección de email, RUM | — |
| "Iniciar sesión" | → `https://app.reservadirecto.com/login` | Cuenta de usuario de Pxsol | Se enlaza |

## 4. Motor de reservas: cómo funciona hoy

Identificadores: `pos=OrigendelaBahia`, `ProductID=3512`, CompanyPos 1764, idiomas es/en/pt, moneda ARS (el selector ofrece USD, EUR, ARS y BRL).

**Buscador de la home** (componente React del web-builder):
1. `POST https://api-1-eb.pxsol.io/search/insert` (form-urlencoded) con `Start`, `End` (dd/mm/aaaa), `Nights`, `ProductID=3512`, `Pos`, `Lng`, `Currency`, `GroupsForm=1:2,,0` (habitaciones:adultos,edades de menores), `Code` (código promocional), `Source=Widget`, `Tag=www.origendelabahia.com.ar`, `Channel=2`, `Device`. El CORS es `*`.
2. La respuesta trae `SearchID` y `returnUrl`.
3. Redirige en la misma pestaña a `/lp.html?search=OK&pos=OrigendelaBahia&SearchID=…&cur=ARS&lng=es&Pid=3512&utm_source=www.origendelabahia.com.ar&tag=www.origendelabahia.com.ar`.

**Enlace directo (deep link) probado y funcionando**: `/lp.html?pos=OrigendelaBahia&checkin=AAAA-MM-DD&checkout=AAAA-MM-DD&cur=ARS&lng=es&ProductID=3512`. El motor crea el `SearchID` por su cuenta. Otros parámetros documentados: `GroupsForm`, `cur`, `lng`.

**Página `lp.html`**: carga `https://ebx-widget.pxsol.com/engine.es.js` (custom element EngineBuilderX), la configuración desde `ebx-config.pxsol.com` y los datos desde `api-1-eb-web.pxsol.io` y `ebx-public-api.pxsol.com`. Tiene 4 pasos: elegir departamento → reserva y extras → checkout → gracias. Ya muestra "Mejor tarifa garantizada" y "Booking, Airbnb o Expedia puede costar hasta un 30% más". El botón "Volver a la web" lleva a `https://www.origendelabahia.com.ar/`.

**Botones de la web actual**: "Reservar" y el popup "Ver tarifas" van a `/lp.html` (misma pestaña). "Check-in online" va a `/app/` (pestaña nueva).

## 5. Medición (todo hay que mantenerlo)

| ID | Dónde | Quién |
|---|---|---|
| **GTM-PRK999B6** | Web y motor (configurado en Pxsol como GTM del hotel) | Hotel |
| GTM-TPTNCNX | Web y check-in | Probablemente Pxsol |
| **AW-1028619328** | Web, motor y check-in. Etiqueta de conversión `ctTYCPvcy6YBEMD4veoD` y de búsqueda `8S_uCLfXy6YBEMD4veoD` (en el motor) | Google Ads del hotel |
| AW-18553926848 | Web, cargado desde GTM | Hay que averiguar de quién es |
| GA4 G-SYSQR6EL6E, G-WXGY2Y0EHL, G-ENDTSVCQ6Y, G-5H9FF2E3LS | Web, cargadas desde GTM | Hay que verificar cuáles son del hotel |
| UA-142143215-1, UA-34517567-10 | Configuración del motor y del check-in | Universal Analytics, ya discontinuado (no mide nada) |
| Meta Pixel | **No hay** (`FacebookPixelID` vacío) | |
| Cloudflare Web Analytics (RUM) | Web | Cloudflare |
| `web-builder-api.pxsol.com/metrics/events` | Web | Métricas internas de Pxsol |

Cookies: `_ga*`, `_gcl_au`, `IDE` (doubleclick). No hay banner de consentimiento, solo un aviso en el footer.

## 6. Datos que la web consume (APIs públicas de Pxsol)

- `api-2-web-prod.pxsol.com/api/pos/info/OrigendelaBahia`: datos del punto de venta.
- `api-2-web-prod.pxsol.com/api/product/info/3512`: ficha del hotel (de acá sale el texto con `[BR]`).
- `/api/internal/comments/list?product_id=3512&score=80&limit=10&page=1`: **reseñas. Promedio 89%, 1.164 reseñas** (servicio 9,39 · edificio 9,33 · staff 9,58 · ubicación 9,36 · limpieza 9,27 · precio/calidad 9,04). Hoy no se muestra el promedio.
- `ebx-public-api.pxsol.com/public/pos/info?pos=OrigendelaBahia&fields=@engine-full`: configuración completa del motor.
- `px-chat-widget-prod.pxsol.com/company-widget/apiKey/OrigendelaBahia`: chat (responde 204, no está activo).

## 7. Stack del front actual

- Next.js con React Server Components, `next/image` (`/_next/image`), CSS Modules.
- Fuentes de Google: **Google Sans** (texto) y **Pinyon Script** (títulos cursivos). El motor usa Montserrat y Parisienne.
- Color primario `#314874`.
- Imágenes en `files-p.pxsol.com/1764/...` y `files-public-web.s3.us-west-2.amazonaws.com/1764/...`.
- Componentes: Header con barra superior (Check-in online, moneda ARS, Iniciar sesión), buscador fijo, popup (`PopupManager`, aparece en cada carga y en todas las páginas), botón flotante de WhatsApp (`api.whatsapp.com/send?phone=5492944517196`), carrusel de reseñas, footer.
- No hay formulario de contacto. El mapa es un iframe de Google Maps.
- JSON-LD: WebSite, Hotel y Organization (en las páginas internas suma uno más).

## 8. Contenido (inventario)

Textos completos en `content/*.json` y capturas en `content/*.png`.
- **Habitaciones (4)**: Loft (2 adultos, 38 m²), Departamento de 1 dormitorio (4 adultos, 60 m², vista a la bahía), Cabaña de 2 dormitorios (5 adultos, 75 m²), Depto. 1 dormitorio en Dúplex (2 adultos).
- **Servicios**: wifi, desayuno en el departamento (solo en los deptos dentro del complejo), estacionamiento gratuito y cubierto en los de 2 y 3 ambientes, vigilancia nocturna, ropa blanca, piscina climatizada al aire libre, personal de 8 a 22 h (emergencias 24 h), BBQ, SPA y gimnasio, masajes (con cargo), solárium, sala de juegos, jacuzzi y sauna sin cargo (con turno de 60 min), accesibilidad (consultar).
- **Distancias (página de contacto)**: **Playa Bahía Manzano a 50 m**, Sendero Río Bonito a 300 m, Centro de Villa La Angostura a 4,5 km, Catamarán al Bosque de Arrayanes a 6 km, Cerro Bayo a 8 km, Aeropuerto de Bariloche a 70 km.
- **Promo vigente**: Bonus Night (4 noches o más = 1 de regalo, del 13/07 al 20/12/2026, solo reservas directas, seña del 40% y saldo en efectivo al check-in, no acumulable).
- **Contacto**: teléfono +54 294 482-7263, WhatsApp +54 9 294 451 7196, reservas@origendelabahia.com.ar, Los Fresnos 108, Q8407 Puerto Manzano. Instagram @origendelabahia, Fa
cebook origen.delabahia.3.
- **Coordenadas**: -40.8002222, -71.5992234.

## 9. Errores detectados en la web actual

1. El WhatsApp del footer usa `tel:https://wa.me/...` y no funciona.
2. Se ve el texto "[BR]" en la home (viene de `texto_oferta` en el sistema).
3. El canonical, el hreflang y el sitemap apuntan a `https://origendelabahia.com.ar` sin www, que redirige con 301.
4. Las descripciones para Google son genéricas ("Home - Página de inicio", "Habitaciones", etc.). La home no tiene H1. `/promos` está duplicada.
5. El popup aparece en cada carga y en todas las páginas, y no coincide con la promo (no dice que pide mínimo 4 noches y agrega el SPA).
6. Las reseñas muestran tarjetas vacías y una queja. El promedio de 89% con 1.164 reseñas no aparece.
7. El teléfono es inconsistente: `llms.txt` y la ficha del hotel dicen +54 294 451 7196, y la web dice +54 294 482-7263.
8. Google Analytics Universal sigue configurado en el motor (no mide nada). No hay Meta Pixel.

## 10. Requisitos para que la web nueva no rompa nada

1. **Motor sin cambios**: "Reservar" y el buscador terminan en `https://www.origendelabahia.com.ar/lp.html` con los mismos parámetros. Opciones: (a) el mismo `POST search/insert` y la redirección a `returnUrl`, igual que hoy; (b) el deep link `checkin/checkout`. Las dos están probadas.
2. **`/lp.html`, `/app/*`, `/*.php`, `/cdn-cgi/*` siguen en Pxsol.** Si la web nueva toma el dominio, se necesita un enrutamiento por rutas (por ejemplo un Worker de Cloudflare: páginas de marketing → web nueva, todo lo demás → Pxsol), o acordar con Pxsol un subdominio (`reservas.`). **Hay que confirmar con Pxsol cuál es el origen del motor antes de tocar el DNS.**
3. **Email**: los registros MX, SPF y `mail.`, `mx1.`, `ftp.` de Hostmar quedan intactos.
4. **Medición**: cargar GTM-PRK999B6 (y conservar lo que el hotel tenga en GA4 y Google Ads AW-1028619328) en la web nueva, para no perder remarketing ni el registro de conversiones.
5. **SEO**: mantener las mismas URLs (`/habitaciones`, `/servicios`, `/promociones`, `/galeria`, `/contacto`, y `/en/...` y `/pt/...`), redirigir `/promos` a `/promociones`, usar canonical con www y subir el sitemap nuevo a Search Console.
6. **Idiomas**: es, en, pt.
7. **Enlaces que se mantienen**: Check-in online (`/app/`), Iniciar sesión (`app.reservadirecto.com/login`), legales `.php?pos=OrigendelaBahia`, WhatsApp, Instagram, Facebook.
8. **Vuelta atrás**: hasta validar una reserva de prueba de principio a fin, la web de Pxsol tiene que poder volver a activarse en minutos.
