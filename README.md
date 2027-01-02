# 🎵 MusicBeat — *Feel the rhythm. Feel your sound.*

**MusicBeat** es una interfaz web responsive dedicada al descubrimiento de géneros musicales. El proyecto se ha desarrollado para el módulo de **Diseño de Interfaces Web de 2.º de DAW**, trasladando un sistema de diseño creado en Figma a una implementación con HTML, Sass y JavaScript.

* **Temática asignada:** MusicBeat (letra H)
* **Cambio individual de requisitos:** Variante de tarjeta `Featured`

---

## Live Demo

MusicBeat is available online through GitHub Pages:

[Visit MusicBeat](https://victorperezgonzalez44-sketch.github.io/MusicBeat/)

---

## ✨ Características

* **Diseño visual:** Paleta oscura con acentos violetas y tipografía *Poppins*.
* **Catálogo de géneros:** Seis tarjetas musicales (*Rock, Pop, Electronic, Hip Hop, Jazz* e *Indie*).
* **Variantes de tarjeta:** Estados `Default` y `Featured`, destacando *Rock* y *Jazz*.
* **Adaptabilidad:** Diseño responsive para escritorio, tablet y móvil mediante Flexbox, CSS Grid y media queries.
* **Navegación móvil:** Menú hamburguesa funcional en resoluciones reducidas.
* **Integración externa:** Acceso directo a Spotify desde el botón `Listen now` y los botones `Discover` habilitados.
* **Formulario interactivo:** Validación en tiempo real mediante JavaScript con estados de error, advertencia y éxito.

> **Notas de interfaz:**
> * El botón `Discover` de la tarjeta **Indie** está deshabilitado intencionadamente para representar dicho estado del sistema de diseño.
> * El formulario es una demostración de interfaz: valida los datos en el navegador, pero no los envía a ningún servidor.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
| :--- | :--- |
| **Figma** | Sistema de diseño, componentes, variantes, Auto Layout y pantallas responsive. |
| **HTML5** | Estructura semántica y accesibilidad. |
| **Sass (SCSS)** | Organización modular, variables, mapas, funciones y mixins. |
| **CSS3** | Estilos compilados, Flexbox, Grid y media queries. |
| **JavaScript** | Navegación móvil, validación de formularios y acciones de las tarjetas. |
| **Node.js y npm** | Gestión de dependencias y compilación de Sass. |

---

## 📁 Estructura del proyecto

```text
.
├── assets/
│   ├── icons/
│   └── images/
├── css/
│   └── main.css
├── js/
│   └── main.js
├── scss/
│   ├── abstracts/
│   │   ├── _variables.scss
│   │   ├── _functions.scss
│   │   └── _mixins.scss
│   ├── base/
│   │   ├── _reset.scss
│   │   ├── _typography.scss
│   │   └── _global.scss
│   ├── components/
│   │   ├── _buttons.scss
│   │   ├── _cards.scss
│   │   └── _forms.scss
│   ├── layout/
│   │   ├── _header.scss
│   │   ├── _hero.scss
│   │   ├── _genres.scss
│   │   ├── _about.scss
│   │   ├── _contact.scss
│   │   └── _footer.scss
│   └── main.scss
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

> **Importante:** La carpeta `css/` contiene la hoja de estilos generada a partir de `scss/main.scss`. Cualquier modificación de estilos debe realizarse en los archivos `.scss`, nunca directamente sobre el CSS compilado.

---

## 🚀 Instalación y ejecución

### Requisitos previos
* **Node.js** y **npm** (para instalar dependencias y compilar Sass).
* Un navegador web moderno.
* Un editor de código como **Visual Studio Code** (recomendado junto con la extensión *Five Server*).

### Pasos

1. **Instalar las dependencias:**
   Desde la carpeta raíz del proyecto (donde se encuentra `package.json`), ejecuta:
   ```bash
   npm install
   ```

2. **Compilar Sass:**
   Genera el archivo `css/main.css` a partir de `scss/main.scss`:
   ```bash
   npm run build
   ```

3. **Abrir la web:**
   Abre `index.html` directamente en tu navegador o levanta un servidor local.
   *(Nota: El CSS compilado ya se incluye en el repositorio, por lo que puedes visualizar la web sin instalar dependencias si no vas a modificar los archivos Sass).*

4. **Modo desarrollo (compilación automática):**
   Mantiene Sass en observación y recompila los estilos automáticamente al guardar cambios (pulsa `Ctrl + C` para detenerlo):
   ```bash
   npm run watch
   ```

---

## 🎨 Sistema de diseño

El sistema centraliza los valores visuales mediante mapas y variables Sass, manteniendo total fidelidad con los estilos definidos en Figma.

### Paleta de colores

| Token | Código Hex | Muestra |
| :--- | :--- | :---: |
| **Primary** | `#B69ADD` | ![#B69ADD](https://placehold.co) |
| **Accent** | `#E8C9FA` | ![#E8C9FA](https://placehold.co) |
| **Background** | `#19161F` | ![#19161F](https://placehold.co) |
| **Surface** | `#363044` | ![#363044](https://placehold.co) |
| **Text Primary** | `#F6F0FC` | ![#F6F0FC](https://placehold.co) |
| **Text Secondary** | `#B0A3C1` | ![#B0A3C1](https://placehold.co) |
| **Success** | `#22C55E` | ![#22C55E](https://placehold.co) |
| **Warning** | `#F59E0B` | ![#F59E0B](https://placehold.co) |
| **Error** | `#EF4444` | ![#EF4444](https://placehold.co) |

### Arquitectura CSS / Sass
* Uso de `@use` para la importación modular de archivos.
* Funciones personalizadas para consultar los mapas de tokens de diseño.
* Mixins reutilizables para tipografía, botones y breakpoints responsive.
* Nomenclatura **BEM** (*Block, Element, Modifier*) para estructurar las clases.

---

## 📱 Diseño responsive

Las resoluciones base de referencia en Figma son **1440 px** (escritorio) y **390 px** (móvil), verificando también el punto de ruptura intermedio a **768 px**.

| Dispositivo | Punto de ruptura | Distribución | Navegación |
| :--- | :--- | :--- | :--- |
| **Escritorio** | `≥ 1200 px` | 3 columnas | Menú horizontal |
| **Tablet** | `768 px – 1199 px` | 2 columnas | Menú hamburguesa |
| **Móvil** | `< 768 px` | 1 columna | Menú hamburguesa |

---

## ⭐ Cambio de requisitos: Variante `Featured`

La variante `Featured` se diseñó primero en Figma y se trasladó a Sass mediante el modificador `.card--featured`:

* **Consistencia estructural:** Conserva las dimensiones, espaciados y el botón `Primary` de la tarjeta base, aplicándose a *Rock* y *Jazz* sin duplicar código.
* **Diferenciación visual:** Añade un trazo exterior de `2 px`, sombra *Glow*, título en color `Accent` y una etiqueta `Featured` sobre la imagen.
* **Implementación técnica:** Se utiliza la propiedad `outline` para el trazo exterior con el fin de no alterar las dimensiones del modelo de caja. Reutiliza los tokens, funciones y mixins existentes, incorporando únicamente dos variables específicas para el grosor del borde y el tamaño del icono.

---

## 🔍 Comparación y mejoras respecto a Figma

Durante el traslado del prototipo a código se realizaron los siguientes ajustes para optimizar la experiencia real en navegador:
* Refinamiento en la distribución del menú de navegación.
* Ajuste del espaciado interior (*padding*) de las tarjetas.
* Mejora de la jerarquía tipográfica en la sección *Contact*.
* Personalización de los estilos de autocompletado (`:-webkit-autofill`) del navegador en los inputs del formulario.
* Optimización de la distribución del *footer* y de la interacción del botón `Listen now`.

---

## 👨‍💻 Autoría

Proyecto académico desarrollado para el módulo de **Diseño de Interfaces Web — 2.º de DAW**.  
**Autor:** Víctor Pérez González
