# Pibardos Labs — La empresa no empresa

**[josemanuelluque.github.io/PibardosLabsWebsite](https://josemanuelluque.github.io/PibardosLabsWebsite/)**

Web oficial de **Pibardos Labs**, el laboratorio creativo de dos amigos que hace cosas de empresa sin ser una empresa: webs, apps, bots, IA y experimentos varios. Sin oficina, sin corbatas y sin letra pequeña.

![Vista previa de Pibardos Labs](assets/img/og-image.png)

## Qué incluye

- **Hero** con terminal animada, sello giratorio con el logo del dúo, pegatina y cifras del laboratorio.
- **Manifiesto** con los tres principios no negociables y la lista de «lo que sí / lo que no».
- **Qué hacemos** en una cuadrícula tipo *bento*: webs, apps, bots, IA y «¿tu idea aquí?».
- **Proyectos** reales con portada ilustrada y enlaces a GitHub (CircleRush, AlphaBot2_App, GameSphere y BillGuard).
- **Equipo**: José Manuel Luque y Pedro José Gracia Romera, cada uno con su retrato.
- **Contacto** con formulario que prepara un email (mailto) y botón para copiar la dirección.
- **Extras**: 404 personalizada, favicon e icono para iOS, imagen Open Graph, `robots.txt`, `sitemap.xml`, contenido visible sin JavaScript y soporte de `prefers-reduced-motion`.
- **Responsive** de verdad: probado en móvil, tablet y escritorio.

## Stack

HTML5 · CSS3 (a medida, sin frameworks) · JavaScript vanilla · Tipografías autoalojadas · GitHub Actions + GitHub Pages.

No hay build ni dependencias: lo que ves en el repositorio es lo que se publica.

## Estructura

```text
.
├─ index.html                  # Toda la web (una sola página)
├─ 404.html                    # Página de error personalizada
├─ robots.txt / sitemap.xml    # SEO básico
├─ .nojekyll                   # Evita que GitHub Pages procese con Jekyll
├─ .github/workflows/
│  └─ deploy-pages.yml         # Despliegue automático a GitHub Pages
└─ assets/
   ├─ css/
   │  ├─ fonts.css             # @font-face de las tipografías locales
   │  └─ styles.css            # Estilos (tokens, componentes, responsive)
   ├─ fonts/                   # Bricolage Grotesque, DM Sans, JetBrains Mono y Caveat (WOFF2)
   ├─ img/
   │  ├─ logo.png              # Logo del dúo (círculo blanco con las dos caras)
   │  ├─ pedro.png             # Retrato de Pedro José para su ficha de equipo
   │  ├─ favicon.png           # Favicon derivado del logo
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

## Cómo personalizarla

Casi todo el contenido está en `index.html`, comentado por secciones.

| Qué quieres cambiar | Dónde |
| --- | --- |
| Textos, titulares y secciones | `index.html` |
| Colores, sombras y tipografías | Variables al principio de `assets/css/styles.css` |
| Proyectos destacados | Tarjetas `<article class="project">` en `index.html` |
| Ficha de Pedro José (foto, bio, enlaces) | Segunda tarjeta `<article class="team-card">` del bloque `#equipo` en `index.html`; el retrato está en `assets/img/pedro.png` |
| Email de contacto | `pibardoslabs@gmail.com` — aparece en `index.html` (enlace, botón de copiar, `data-email` del formulario y pie) y en el mensaje de consola de `assets/js/main.js` |
| Logo | `assets/img/logo.png` (círculo blanco con las dos caras). Si lo cambias, regenera también `favicon.png`, `apple-touch-icon.png` y `og-image.png` |
| Imagen al compartir | Sustituye `assets/img/og-image.png` (ideal 1200 × 630) |
| Textos de la 404 | `404.html` |

> **Nota:** `404.html` usa rutas absolutas con el prefijo `/PibardosLabsWebsite/` porque GitHub Pages la sirve para cualquier URL inexistente del proyecto. Si algún día cambias el nombre del repositorio o pones un dominio propio, actualiza esas rutas (y las URLs canónicas/Open Graph de `index.html`, `robots.txt` y `sitemap.xml`).

## Despliegue en GitHub Pages

El repositorio ya incluye el flujo de trabajo `.github/workflows/deploy-pages.yml`. Cada `push` a `main` (o un lanzamiento manual desde la pestaña **Actions**) publica la web automáticamente en:

**https://josemanuelluque.github.io/PibardosLabsWebsite/**

Requisitos (ya configurados en este repositorio):

1. En **Settings → Pages**, la fuente (*Source*) debe ser **GitHub Actions**. En este repositorio ya está activada; si algún día lo recreas o haces un *fork*, actívala antes de lanzar el workflow (el `GITHUB_TOKEN` del flujo no puede crear la página por su cuenta).
2. En **Settings → Actions → General**, que los flujos de trabajo tengan permiso para leer y escribir (el workflow ya declara `pages: write` e `id-token: write`).

Si alguna vez falla el despliegue, revisa la pestaña **Actions** del repositorio.

## Créditos

- Tipografías: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), [DM Sans](https://fonts.google.com/specimen/DM+Sans), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) y [Caveat](https://fonts.google.com/specimen/Caveat), autoalojadas en WOFF2 bajo SIL Open Font License (las licencias están en `assets/fonts/LICENSE-*.txt`).
- Logo: ilustración de los dos pibardos (José Manuel y Pedro José), adaptada a círculo para la web, el favicon y las redes.
- Ilustraciones, iconos y garabatos: SVG hechos a mano para este proyecto.
- Hecho con HTML, CSS y demasiado café por **Pibardos Labs** (o sea, por José Manuel Luque y Pedro José Gracia Romera).

---

© Pibardos Labs — Ninguna empresa fue registrada durante la elaboración de esta web.
