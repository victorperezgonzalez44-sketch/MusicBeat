MusicBeat — Feel the rhythm. Feel your sound.
MusicBeat es una interfaz web responsive dedicada al descubrimiento de géneros musicales. El proyecto se ha desarrollado para el módulo de Diseño de Interfaces Web de 2.º de DAW, 
trasladando un sistema de diseño creado en Figma a una implementación con HTML, Sass y JavaScript.

Temática asignada: MusicBeat (letra H).
Cambio individual de requisitos: variante de tarjeta Featured.
Características
- Diseño visual basado en una paleta oscura con acentos violetas y tipografía Poppins.
- Seis tarjetas de géneros musicales: Rock, Pop, Electronic, Hip Hop, Jazz e Indie.
- Variantes de tarjeta Default y Featured, con Rock y Jazz como géneros destacados.
- Diseño adaptable a escritorio, tablet y móvil mediante Flexbox, CSS Grid y media queries.
- Menú hamburguesa en resoluciones reducidas.
- Acceso a Spotify desde el botón Listen now y los botones Discover habilitados.
- Formulario de contacto con validación en JavaScript y estados de error, advertencia y éxito.
- Botón Discover de Indie deshabilitado intencionadamente para representar dicho estado del sistema de diseño.
El formulario es una demostración de interfaz: valida los datos en el navegador, pero no los envía a ningún servidor.

Tecnologías:
Figma-----------Sistema de diseño, componentes, variantes, Auto Layout y pantallas responsive.
HTML5-----------Estructura semántica y accesibilidad.
Sass(SCSS)------Organización modular, variables, mapas, funciones y mixins.
CSS3------------Estilos compilados, Flexbox, Grid y media queries.
JavaScript------Navegación móvil, validación y acciones de las tarjetas.
Node.js y npm---Gestión de dependencias y compilación de Sass.

Estructura del proyecto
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
La carpeta css/ contiene la hoja de estilos generada a partir de scss/main.scss. Las modificaciones de estilos deben realizarse en los archivos SCSS, no directamente sobre el CSS compilado.

Instalación y ejecución
Requisitos
- Node.js y npm para instalar las dependencias y compilar Sass.
- Un navegador web moderno.
- Un editor de código, como Visual Studio Code, para modificar el proyecto.
1. Instalar las dependencias
Desde la carpeta raíz del proyecto (donde se encuentra package.json), ejecutar:
npm install
2. Compilar Sass
npm run build
Este comando genera css/main.css a partir de scss/main.scss.
3. Abrir la web
Abrir index.html en el navegador. También se puede utilizar un servidor local de desarrollo, como la extensión Five Server de Visual Studio Code.
El CSS compilado se incluye en el repositorio, por lo que la web se puede visualizar sin instalar las dependencias si no se necesita modificar Sass.
4. Compilación automática durante el desarrollo
npm run watch
Este comando mantiene Sass en modo observación y recompila los estilos cuando se guardan cambios en los archivos SCSS. Para detenerlo, pulsar Ctrl + C.

Sistema de diseño
El sistema de diseño centraliza los valores visuales del proyecto mediante mapas y variables Sass, manteniendo la correspondencia con los estilos definidos en Figma.
Primary	#B69ADD
Accent	#E8C9FA
Background	#19161F
Surface	#363044
Text Primary	#F6F0FC
Text Secondary	#B0A3C1
Success	#22C55E
Warning	#F59E0B
Error	#EF4444
La arquitectura utiliza @use para importar módulos, funciones para consultar los mapas de diseño y mixins para reutilizar estilos tipográficos, botones y reglas responsive. Las clases siguen una nomenclatura BEM para distinguir bloques, elementos y modificadores.

Diseño responsive
Escritorio:desde 1200 px---------------------Tres columnas---Menú horizontal
Tablet:desde 768 px hasta menos de 1200 px----Dos columnas---Menú hamburguesa
Móvil: menos de 768 px------------------------Una columna----Menú hamburguesa
Las resoluciones de referencia del diseño son 1440 px para escritorio y 390 px para móvil. También se ha comprobado visualmente la adaptación a 768 px.

Cambio de requisitos: Featured
La variante Featured se diseñó primero en Figma y posteriormente se implementó en Sass mediante el modificador .card--featured.
La tarjeta destacada conserva las dimensiones, los espaciados y el botón Primary de la tarjeta original. Añade un trazo exterior de 2 px, la sombra Glow, un título Accent y una etiqueta Featured sobre la imagen. Se emplea outline para representar el trazo exterior sin alterar las dimensiones del contenido.
La variante reutiliza los tokens, funciones y mixins existentes y añade dos variables específicas para el grosor del trazo y el tamaño del icono. Se aplica a Rock y Jazz sin duplicar la estructura ni los estilos base de las tarjetas.

Comparación y mejoras
Durante el desarrollo se comparó la implementación web con las pantallas de Figma. Se ajustaron la distribución del menú de navegación, el espaciado interior de las tarjetas y la jerarquía tipográfica de Contact. También se mejoraron los estilos de autocompletado del formulario, la distribución del footer y la acción del botón Listen now.

Autoría
Proyecto académico de Diseño de Interfaces Web — 2.º de DAW.
Víctor Pérez González


