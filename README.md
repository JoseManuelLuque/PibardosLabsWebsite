# Pibardos Labs — Dos amigos, un laboratorio y muchas ganas de probar

**[josemanuelluque.github.io/PibardosLabsWebsite](https://josemanuelluque.github.io/PibardosLabsWebsite/)**

Web oficial de **Pibardos Labs**: dos amigos a los que les gusta hacer cosas y probar hasta que salen. Webs, apps, IA y experimentos varios, sin oficina, sin corbatas y sin letra pequeña.

![Vista previa de Pibardos Labs](assets/img/og-image.png)

## Qué incluye

- **Identidad propia**: naranja Pibardos, tinta y crema, logotipo oficial «PIBARDOS LABS.» con regla naranja, tipografías autoalojadas (Chakra Petch, DM Sans, JetBrains Mono y Caveat) y **manual de marca** en `marca.html`.
- **Hero** con terminal animada, sello giratorio con el logo del dúo, pegatina y cifras del laboratorio.
- **Manifiesto** con los tres principios no negociables y la lista de «lo que sí / lo que no».
- **Qué hacemos** en una cuadrícula tipo *bento*: webs, apps, IA y «¿tu idea aquí?».
- **Proyectos** con portada ilustrada y enlaces a GitHub: **Tripply** y **CircleRush**.
- **Equipo**: Chemi ([GitHub](https://github.com/JoseManuelLuque)) y Pedro José Gracia Romera ([GitHub](https://github.com/PedroJoseG1)), cada uno con su retrato ilustrado a partir del logo.
- **Apóyanos**: sección `#apoyar` con el botón oficial de [Ko-fi](https://ko-fi.com/pibardoslabs), además de un botón flotante propio de Ko-fi en la esquina (sin iframes externos).
- **Contacto** con formulario que prepara un email (mailto) y botón para copiar la dirección.
- **Extras**: 404 personalizada, favicon e icono para iOS, manifest PWA con los iconos oficiales, imagen Open Graph, `robots.txt`, `sitemap.xml`, contenido visible sin JavaScript y soporte de `prefers-reduced-motion`.
- **Responsive** de verdad: probado en móvil, tablet y escritorio.

## Stack

HTML5 · CSS3 (a medida, sin frameworks) · JavaScript vanilla · Tipografías autoalojadas · GitHub Actions + GitHub Pages.

No hay build ni dependencias: lo que ves en el repositorio es lo que se publica.

## Estructura

```text
.
├─ index.html                  # Toda la web (una sola página)
├─ marca.html                  # Manual de marca: logo, colores, tipografías y tokens
├─ 404.html                    # Página de error personalizada
├─ manifest.webmanifest        # Manifest PWA con los iconos oficiales
├─ robots.txt / sitemap.xml    # SEO básico
├─ .nojekyll                   # Evita que GitHub Pages procese con Jekyll
├─ .github/workflows/
│  └─ deploy-pages.yml         # Despliegue automático a GitHub Pages
└─ assets/
   ├─ brand/                   # Kit de marca oficial (pack v2)
   │  ├─ pibardos-labs-logo-chakra-petch-1600.png   # Logo principal con nombre (alta resolución)
   │  ├─ pibardos-labs-logo-nombre-1024.png         # Logo principal con nombre
   │  ├─ pibardos-labs-logo-nombre-512.png
   │  ├─ pibardos-labs-logo-nombre-192.png
   │  ├─ pibardos-labs-icono-1024.png               # Icono solo caras
   │  ├─ pibardos-labs-icono-512.png
   │  ├─ pibardos-labs-icono-192.png
   │  ├─ pibardos-labs-avatar-gmail-1024.png        # Avatar Gmail solo caras
   │  ├─ pibardos-labs-avatar-gmail-letras-1024.png # Avatar Gmail con letras
   │  ├─ LEEME.txt
   │  └─ tokens.json                                # Colores, fuentes y radios para apps
   ├─ css/
   │  ├─ fonts.css             # @font-face de las tipografías locales
   │  ├─ brand.css             # Identidad: paleta naranja, neutros y tipografías
   │  └─ styles.css            # Estilos (componentes, responsive) sobre los tokens de marca
   ├─ fonts/                   # Chakra Petch, DM Sans, JetBrains Mono y Caveat (WOFF2)
   ├─ img/
   │  ├─ logo.png              # Símbolo del dúo (baldosa blanca con las dos caras)
   │  ├─ jose.png              # Retrato ilustrado de Chemi
   │  ├─ pedro.png             # Retrato ilustrado de Pedro José
   │  ├─ favicon.png           # Favicon derivado del símbolo
   │  ├─ apple-touch-icon.png  # Icono para iOS (180 × 180)
   │  └─ og-image.png          # Imagen al compartir en redes (1200 × 630)
   └─ js/
      └─ main.js               # Menú móvil, scroll, copiar email, formulario…
```

## Verla en local

Al ser estática, basta con abrir `index.html`, aunque es mejor servirla con cualquier servidor local para que rutas y fuentes se comporten igual que en producción:

```bash
# Opción 1: Python
python -m http.server 8080

# Opción 2: Node (si tienes npx)
npx serve .
```

Y entra en `http://localhost:8080`.

## Identidad de marca

La guía completa está en **[`marca.html`](marca.html)**. La fuente de verdad para la web es **`assets/css/brand.css`** y para el resto de apps está **`assets/brand/tokens.json`**. Si cambia la marca, se toca ahí y el resto lo hereda.

- **Naranja Pibardos**: `#e85d04` (color principal de marca, el del logotipo)
- **Naranja claro**: `#ff7a1a` (hover y acentos)
- **Naranja suave**: `#ffc38a` (fondos y detalles)
- **Naranja profundo**: `#b8410a` (texto naranja sobre papel, contraste AA)
- **Ámbar**: `#ffd166` (tercer tono cálido de la familia)
- **Neutros**: tinta `#0b0c10`, crema `#f3efe4`, papel `#f2eee3`

El logo principal es la versión con el nombre debajo: las dos caras en blanco y negro, la regla naranja y el wordmark **PIBARDOS LABS.** en mayúsculas con el punto final en naranja. Los archivos definitivos están en `assets/brand/`: logo principal con nombre (1600, 1024, 512 y 192 px), icono de solo caras (1024, 512 y 192 px) para avatares, favicon, manifest y tiendas, y los dos avatares de Gmail (solo caras y con letras).

Tipografías (autoalojadas en `assets/fonts/` y declaradas en `assets/css/fonts.css`, bajo SIL Open Font License):

- **Chakra Petch** — logotipo, wordmark y titulares
- **DM Sans** — textos
- **JetBrains Mono** — etiquetas, datos y terminal
- **Caveat** — notas manuscritas

## Cómo personalizarla

Casi todo el contenido está en `index.html`, comentado por secciones.

| Qué quieres cambiar | Dónde |
| --- | --- |
| Textos, titulares y secciones | `index.html` |
| Colores y tipografías de marca | `assets/css/brand.css` |
| Componentes, sombras y responsive | `assets/css/styles.css` |
| Proyectos destacados | Tarjetas `<article class="project">` en `index.html` (actualmente Tripply y CircleRush) |
| Fichas del equipo (retratos, bios, enlaces) | Tarjetas `<article class="team-card">` del bloque `#equipo` en `index.html`; los retratos son `assets/img/jose.png` y `assets/img/pedro.png` |
| Ko-fi | `https://ko-fi.com/pibardoslabs` — botón oficial en la sección `#apoyar`, botón flotante propio y enlaces en el footer (`index.html`) |
| Email de contacto | `pibardoslabs@gmail.com` — aparece en `index.html` (enlace, botón de copiar, `data-email` del formulario y pie) y en el mensaje de consola de `assets/js/main.js`. El email personal de Pedro está pendiente de confirmar (hay un comentario en su tarjeta) |
| Logo oficial y descargas | `assets/brand/` (pack v2: logo principal con nombre, iconos solo caras y avatares Gmail). El símbolo de la web es `assets/img/logo.png`; si lo cambias, regenera también `favicon.png`, `apple-touch-icon.png` y `og-image.png` |
| Manual de marca y tokens | `marca.html`, `assets/brand/tokens.json` y `assets/css/brand.css` |
| Imagen al compartir | Sustituye `assets/img/og-image.png` (ideal 1200 × 630) |
| Textos de la 404 | `404.html` |

> **Caché:** los HTML enlazan CSS, fuentes, JS e imágenes con `?v=20261229f` para saltar la caché del navegador. Si cambias alguno de esos archivos, sube esa versión en `index.html`, `marca.html` y `404.html`.

> **Nota:** `404.html` usa rutas absolutas con el prefijo `/PibardosLabsWebsite/` porque GitHub Pages la sirve para cualquier URL inexistente del proyecto. Si algún día cambias el nombre del repositorio o pones un dominio propio, actualiza esas rutas (y las URLs canónicas/Open Graph de `index.html`, `robots.txt` y `sitemap.xml`).

## Despliegue en GitHub Pages

El repositorio ya incluye el flujo de trabajo `.github/workflows/deploy-pages.yml`. Cada `push` a `main` (o un lanzamiento manual desde la pestaña **Actions**) publica la web automáticamente en:

**https://josemanuelluque.github.io/PibardosLabsWebsite/**

Requisitos (ya configurados en este repositorio):

1. En **Settings → Pages**, la fuente (*Source*) debe ser **GitHub Actions**. En este repositorio ya está activada; si algún día lo recreas o haces un *fork*, actívala antes de lanzar el workflow (el `GITHUB_TOKEN` del flujo no puede crear la página por su cuenta).
2. En **Settings → Actions → General**, que los flujos de trabajo tengan permiso para leer y escribir (el workflow ya declara `pages: write` e `id-token: write`).

Si alguna vez falla el despliegue, revisa la pestaña **Actions** del repositorio.

## Créditos

- Tipografías: [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch), [DM Sans](https://fonts.google.com/specimen/DM+Sans), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) y [Caveat](https://fonts.google.com/specimen/Caveat), autoalojadas en WOFF2 bajo SIL Open Font License (las licencias están en `assets/fonts/LICENSE-*.txt`).
- Logo: logotipo oficial de Pibardos Labs con las ilustraciones de los dos pibardos (Chemi y Pedro José), en `assets/brand/`; símbolo, retratos y favicon derivados del mismo.
- Ilustraciones, iconos y garabatos: SVG hechos a mano para este proyecto.
- Hecho con HTML, CSS y demasiado café por **Pibardos Labs** (o sea, por Chemi y Pedro José Gracia Romera).

---

© Pibardos Labs — Solo dos amigos probando cosas.
