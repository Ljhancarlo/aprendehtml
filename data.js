window.HTML_DATA = {
  lessons: [
    {
      id: 'estructura',
      level: 'Básico',
      title: '1. Estructura Base de un Documento HTML5',
      summary: 'Toda página web empieza con un esqueleto estándar que le dice al navegador qué idioma, título y contenido mostrar.',
      points: [
        '<!DOCTYPE html> indica que usas HTML5 moderno.',
        '<head> guarda metadatos invisibles (título de la pestaña, CSS, ícono).',
        '<body> contiene absolutamente todo lo que el usuario ve en pantalla.',
      ],
      code: `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>Mi Primera Web</title>
  </head>
  <body>
    <h1>¡Hola Mundo!</h1>
    <p>Esta es mi primera página en HTML5.</p>
  </body>
</html>`,
    },
    {
      id: 'textos',
      level: 'Básico',
      title: '2. Títulos, Párrafos y Énfasis',
      summary: 'Organiza la jerarquía de lectura usando encabezados del <h1> (más importante) al <h6> y párrafos <p>.',
      points: [
        'Usa un solo <h1> principal por página para buen SEO.',
        '<strong> resalta texto con importancia (negrita) y <em> da énfasis (cursiva).',
        '<br> hace un salto de línea y <hr> traza una línea divisoria.',
      ],
      code: `<h1>Club Deportivo</h1>
<h2>Noticias de la Semana</h2>
<p>El entrenamiento inicia el <strong>lunes a las 10:00</strong>.</p>
<p>Traer <em>hidratación y uniforme completo</em>.</p>
<hr />
<p>Aviso publicado hoy.</p>`,
    },
    {
      id: 'enlaces-imagenes',
      level: 'Básico',
      title: '3. Enlaces e Imágenes',
      summary: 'Conecta páginas entre sí con <a> e inserta gráficos o fotos con <img>.',
      points: [
        '<a href="..."> crea un hipervínculo. Agrega target="_blank" para abrir en pestaña nueva.',
        '<img src="..." alt="..."> es una etiqueta vacía (no tiene cierre).',
        'El atributo alt es obligatorio para accesibilidad y si la imagen no carga.',
      ],
      code: `<h2>Recursos</h2>
<a href="https://developer.mozilla.org/es/" target="_blank">
  Ir a la documentación de MDN
</a>
<br /><br />
<img src="https://placehold.co/320x140/f97316/white?text=HTML5" alt="Banner de ejemplo HTML5" />`,
    },
    {
      id: 'listas-tablas',
      level: 'Intermedio',
      title: '4. Listas y Tablas de Datos',
      summary: 'Presenta elementos en viñetas (<ul>), numerados (<ol>) o datos estructurados en filas y columnas (<table>).',
      points: [
        '<ul> crea listas desordenadas y <ol> listas ordenadas; cada ítem va en <li>.',
        'En tablas usa <thead> para encabezados (<th>) y <tbody> para filas (<tr>) con celdas (<td>).',
      ],
      code: `<h3>Pasos para practicar</h3>
<ol>
  <li>Leer la teoría</li>
  <li>Probar en el laboratorio</li>
  <li>Superar los juegos</li>
</ol>

<table border="1" cellpadding="6">
  <thead>
    <tr><th>Etiqueta</th><th>Uso</th></tr>
  </thead>
  <tbody>
    <tr><td>&lt;ul&gt;</td><td>Lista con viñetas</td></tr>
    <tr><td>&lt;table&gt;</td><td>Tabla de datos</td></tr>
  </tbody>
</table>`,
    },
    {
      id: 'formularios',
      level: 'Intermedio',
      title: '5. Formularios e Inputs Interactivos',
      summary: 'Captura datos del usuario (texto, correo, contraseñas, fechas, menús desplegables y botones).',
      points: [
        '<label for="id"> vincula el texto descriptivo con su campo <input id="id">.',
        'Usa type="email", type="number", type="date", type="password" y required para validación automática.',
        '<select> con <option> crea menús desplegables.',
      ],
      code: `<form>
  <label for="nombre">Nombre:</label><br />
  <input id="nombre" type="text" placeholder="Ej. Ana" required /><br /><br />

  <label for="nivel">Nivel:</label><br />
  <select id="nivel">
    <option>Básico</option>
    <option>Intermedio</option>
    <option>Avanzado</option>
  </select><br /><br />

  <button type="submit">Enviar Registro</button>
</form>`,
    },
    {
      id: 'semantica',
      level: 'Avanzado',
      title: '6. HTML5 Semántico y Multimedia',
      summary: 'En lugar de llenar todo de <div>, usa etiquetas con significado real que Google y lectores de pantalla comprenden.',
      points: [
        '<header>, <nav>, <main>, <section>, <article>, <aside> y <footer> describen la estructura.',
        '<details> y <summary> crean desplegables interactivos sin JavaScript.',
        '<video> y <audio> reproducen multimedia nativa con el atributo controls.',
      ],
      code: `<header>
  <h1>Mi Blog Tecnológico</h1>
</header>
<main>
  <article>
    <h2>¿Por qué usar HTML semántico?</h2>
    <p>Mejora la accesibilidad y el posicionamiento en buscadores.</p>
    <details>
      <summary>Ver pista extra</summary>
      <p>¡El acordeón funciona sin una sola línea de JavaScript!</p>
    </details>
  </article>
</main>
<footer><small>© 2026 HTML5 Academy</small></footer>`,
    },
  ],

  challenges: [
    {
      id: 'c1',
      title: 'Reto 1: Tu Primer Encabezado y Párrafo',
      desc: 'Escribe un título principal <h1> y un párrafo <p> con cualquier texto.',
      hint: 'Usa <h1>Mi Título</h1> seguido de <p>Mi párrafo</p>.',
      starter: '<!-- Escribe aquí un h1 y un p -->\n',
      check: (doc) => Boolean(doc.querySelector('h1')?.textContent.trim() && doc.querySelector('p')?.textContent.trim()),
    },
    {
      id: 'c2',
      title: 'Reto 2: Lista de 3 Elementos',
      desc: 'Crea una lista desordenada <ul> que contenga al menos 3 ítems <li>.',
      hint: 'Ejemplo: <ul><li>Manzana</li><li>Pera</li><li>Uva</li></ul>',
      starter: '<h2>Mis Frutas Favoritas</h2>\n<ul>\n  <li>Manzana</li>\n</ul>',
      check: (doc) => doc.querySelectorAll('ul li').length >= 3,
    },
    {
      id: 'c3',
      title: 'Reto 3: Enlace Externo Seguro',
      desc: 'Crea un enlace <a> con atributo href y target="_blank".',
      hint: 'Ejemplo: <a href="https://google.com" target="_blank">Ir a Google</a>',
      starter: '<p>Visita este sitio:</p>\n',
      check: (doc) => {
        const a = doc.querySelector('a[href]');
        return Boolean(a && a.getAttribute('href').trim() && a.getAttribute('target') === '_blank');
      },
    },
    {
      id: 'c4',
      title: 'Reto 4: Imagen con Texto Alternativo',
      desc: 'Agrega una etiqueta <img> que tenga src y un atributo alt descriptivo.',
      hint: '<img src="https://placehold.co/240x120" alt="Imagen de prueba" />',
      starter: '<h3>Mi Foto</h3>\n',
      check: (doc) => {
        const img = doc.querySelector('img');
        return Boolean(img && img.getAttribute('src')?.trim() && img.getAttribute('alt')?.trim());
      },
    },
    {
      id: 'c5',
      title: 'Reto 5: Formulario con Input y Botón',
      desc: 'Crea un <form> que tenga al menos un <input> y un <button>.',
      hint: '<form><input type="text" placeholder="Nombre" /><button>Enviar</button></form>',
      starter: '<form>\n  <!-- Agrega un input y un button -->\n</form>',
      check: (doc) => Boolean(doc.querySelector('form input') && doc.querySelector('form button')),
    },
    {
      id: 'c6',
      title: 'Reto 6: Tabla con Encabezado y Datos',
      desc: 'Crea una <table> que incluya al menos un <th> (encabezado) y dos <td> (datos).',
      hint: '<table border="1"><tr><th>Nombre</th><th>Edad</th></tr><tr><td>Ana</td><td>15</td></tr></table>',
      starter: '<table border="1" cellpadding="6">\n  <tr><th>Nombre</th></tr>\n</table>',
      check: (doc) => doc.querySelectorAll('table th').length >= 1 && doc.querySelectorAll('table td').length >= 2,
    },
    {
      id: 'c7',
      title: 'Reto 7: Acordeón Sin JavaScript',
      desc: 'Usa <details> con un <summary> adentro para crear una pregunta desplegable.',
      hint: '<details><summary>¿Qué es HTML?</summary><p>Lenguaje de marcado.</p></details>',
      starter: '<!-- Crea aquí tu acordeón -->\n',
      check: (doc) => Boolean(doc.querySelector('details summary')?.textContent.trim()),
    },
    {
      id: 'c8',
      title: 'Reto 8: Página Semántica Completa',
      desc: 'Usa las 3 etiquetas semánticas: <header>, <main> y <footer> en tu código.',
      hint: '<header><h1>Web</h1></header><main><p>Contenido</p></main><footer>Pie</footer>',
      starter: '<header>\n  <h1>Mi Sitio</h1>\n</header>\n',
      check: (doc) => Boolean(doc.querySelector('header') && doc.querySelector('main') && doc.querySelector('footer')),
    },
  ],

  dictionary: [
    { tag: '<!DOCTYPE html>', cat: 'Estructura', what: 'Declaración de tipo de documento.', use: 'Le indica al navegador que debe interpretar el archivo usando el estándar moderno HTML5.', example: '<!DOCTYPE html>\n<html lang="es">...</html>', keywords: 'inicio documento html5 estandar' },
    { tag: '<html>', cat: 'Estructura', what: 'Elemento raíz que envuelve toda la página.', use: 'Contiene el <head> y el <body>; su atributo lang="es" indica el idioma del sitio.', example: '<html lang="es">\n  ...\n</html>', keywords: 'raiz idioma lang' },
    { tag: '<head>', cat: 'Estructura', what: 'Cabecera técnica del documento (no visible en la página).', use: 'Aloja el título de la pestaña (<title>), enlaces a CSS (<link>), fuentes y metadatos.', example: '<head>\n  <meta charset="UTF-8" />\n  <title>Mi Web</title>\n</head>', keywords: 'cabecera metadatos invisible' },
    { tag: '<body>', cat: 'Estructura', what: 'Cuerpo visible de la página web.', use: 'Contiene todos los textos, imágenes, botones, formularios y videos que ve el usuario.', example: '<body>\n  <h1>Bienvenido</h1>\n</body>', keywords: 'cuerpo contenido visible' },
    { tag: '<title>', cat: 'Estructura', what: 'Título oficial de la página.', use: 'Aparece en la pestaña del navegador y en los resultados de Google.', example: '<title>Tienda Deportiva</title>', keywords: 'pestaña titulo navegador seo' },
    { tag: '<meta>', cat: 'Estructura', what: 'Etiqueta de metadatos del documento.', use: 'Configura la codificación UTF-8 (tildes/ñ), diseño responsivo (viewport) y descripción SEO.', example: '<meta charset="UTF-8" />\n<meta name="viewport" content="width=device-width, initial-scale=1.0" />', keywords: 'utf8 viewport celular responsivo seo' },
    { tag: '<link>', cat: 'Estructura', what: 'Vincula recursos externos al HTML.', use: 'Se usa principalmente dentro de <head> para conectar archivos CSS o el ícono (favicon).', example: '<link rel="stylesheet" href="styles.css" />', keywords: 'conectar css hoja estilos favicon' },
    { tag: '<script>', cat: 'Estructura', what: 'Inserta o enlaza código JavaScript.', use: 'Agrega interactividad, lógica, validaciones y animaciones dinámicas a la página.', example: '<script src="app.js"></script>', keywords: 'javascript codigo interactivo js' },
    { tag: '<h1> a <h6>', cat: 'Texto', what: 'Encabezados o títulos jerárquicos.', use: '<h1> es el título más importante de la página y <h6> el subtítulo más pequeño.', example: '<h1>Título Principal</h1>\n<h2>Subtítulo</h2>', keywords: 'titulo encabezado heading grande' },
    { tag: '<p>', cat: 'Texto', what: 'Párrafo de texto.', use: 'Agrupa bloques de texto con separación automática arriba y abajo.', example: '<p>Aprender HTML es el primer paso para crear páginas web.</p>', keywords: 'parrafo texto escribir' },
    { tag: '<strong>', cat: 'Texto', what: 'Texto con importancia fuerte.', use: 'Resalta palabras clave en negrita y les da peso semántico para accesibilidad y SEO.', example: '<p>Pago vencido: <strong>Bs. 100</strong></p>', keywords: 'negrita resaltar importante bold' },
    { tag: '<em>', cat: 'Texto', what: 'Texto con énfasis.', use: 'Muestra el texto en cursiva indicando énfasis de entonación.', example: '<p>Debes practicar <em>todos los días</em>.</p>', keywords: 'cursiva italica enfasis' },
    { tag: '<span>', cat: 'Texto', what: 'Contenedor en línea genérico.', use: 'Envuelve una parte pequeña de texto dentro de un párrafo para darle color o estilo con CSS.', example: '<p>Estado: <span style="color:green">Activo</span></p>', keywords: 'inline contenedor texto estilo' },
    { tag: '<br>', cat: 'Texto', what: 'Salto de línea (etiqueta vacía).', use: 'Baja el texto a la línea siguiente sin crear un nuevo párrafo.', example: 'Línea 1<br />Línea 2', keywords: 'salto linea enter espacio' },
    { tag: '<hr>', cat: 'Texto', what: 'Regla o línea horizontal divisoria.', use: 'Separa visualmente dos temas o secciones de contenido.', example: '<p>Tema 1</p><hr /><p>Tema 2</p>', keywords: 'linea separador divisor' },
    { tag: '<code>', cat: 'Texto', what: 'Fragmento de código en línea.', use: 'Muestra nombres de etiquetas o comandos con fuente monoespaciada.', example: '<p>Usa la etiqueta <code>&lt;h1&gt;</code>.</p>', keywords: 'codigo programacion monospace' },
    { tag: '<pre>', cat: 'Texto', what: 'Texto preformateado.', use: 'Respeta exactamente todos los espacios y saltos de línea tal como fueron escritos.', example: '<pre>Linea 1\n    Con sangría</pre>', keywords: 'espacios bloque codigo formato' },
    { tag: '<blockquote>', cat: 'Texto', what: 'Cita textual larga.', use: 'Resalta citas de autores o frases célebres con sangría especial.', example: '<blockquote>"La práctica hace al maestro."</blockquote>', keywords: 'cita frase autor' },
    { tag: '<a>', cat: 'Enlaces', what: 'Ancla o hipervínculo.', use: 'Permite navegar a otra página, a un archivo descargable, a un correo o a otra parte de la misma web.', example: '<a href="https://google.com" target="_blank">Abrir Google</a>', keywords: 'enlace link hipervinculo boton navegar url' },
    { tag: '<img>', cat: 'Multimedia', what: 'Imagen incrustada.', use: 'Muestra fotos, logos o ilustraciones usando src (ruta) y alt (descripción alternativa).', example: '<img src="logo.png" alt="Logo del club" width="120" />', keywords: 'imagen foto logo grafico dibujo' },
    { tag: '<video>', cat: 'Multimedia', what: 'Reproductor de video nativo.', use: 'Reproduce archivos .mp4 o .webm directamente en el navegador con el atributo controls.', example: '<video src="partido.mp4" controls width="320"></video>', keywords: 'video pelicula reproductor mp4' },
    { tag: '<audio>', cat: 'Multimedia', what: 'Reproductor de audio nativo.', use: 'Permite escuchar sonidos o música .mp3/.ogg con botones de play y volumen.', example: '<audio src="himno.mp3" controls></audio>', keywords: 'audio sonido musica mp3' },
    { tag: '<figure>', cat: 'Multimedia', what: 'Contenedor de figura o imagen con pie.', use: 'Agrupa una imagen o diagrama junto con su descripción en <figcaption>.', example: '<figure>\n  <img src="cancha.jpg" alt="Cancha" />\n  <figcaption>Cancha principal</figcaption>\n</figure>', keywords: 'pie de foto leyenda diagrama' },
    { tag: '<iframe>', cat: 'Multimedia', what: 'Marco incrustado.', use: 'Inserta otra página web dentro de la tuya (como mapas de Google Maps o videos de YouTube).', example: '<iframe src="https://example.com" width="300" height="150"></iframe>', keywords: 'youtube mapa incrustar pagina dentro' },
    { tag: '<ul>', cat: 'Listas', what: 'Lista desordenada (con viñetas).', use: 'Agrupa elementos donde el orden numérico no importa; cada elemento va en <li>.', example: '<ul>\n  <li>Fútbol</li>\n  <li>Básquet</li>\n</ul>', keywords: 'lista viñetas puntos menu' },
    { tag: '<ol>', cat: 'Listas', what: 'Lista ordenada (numerada 1, 2, 3...).', use: 'Ideal para pasos de una receta, tutoriales o rankings.', example: '<ol>\n  <li>Paso uno</li>\n  <li>Paso dos</li>\n</ol>', keywords: 'lista numerada pasos orden' },
    { tag: '<li>', cat: 'Listas', what: 'Elemento de lista (List Item).', use: 'Representa cada ítem individual dentro de <ul> o <ol>.', example: '<li>Elemento de lista</li>', keywords: 'item fila elemento lista' },
    { tag: '<table>', cat: 'Tablas', what: 'Contenedor de tabla de datos.', use: 'Organiza información tabular en filas (<tr>) y columnas (<th> y <td>).', example: '<table border="1">\n  <tr><th>Alumno</th><th>Nota</th></tr>\n  <tr><td>Juan</td><td>95</td></tr>\n</table>', keywords: 'tabla filas columnas datos excel' },
    { tag: '<thead> / <tbody>', cat: 'Tablas', what: 'Cabecera y cuerpo de una tabla.', use: 'Separa la fila de títulos del resto de los registros para mejor estilo y accesibilidad.', example: '<thead><tr><th>Mes</th></tr></thead>\n<tbody><tr><td>Enero</td></tr></tbody>', keywords: 'cabecera cuerpo tabla' },
    { tag: '<tr>', cat: 'Tablas', what: 'Fila de tabla (Table Row).', use: 'Define una fila horizontal que contiene celdas <th> o <td>.', example: '<tr><td>Dato 1</td><td>Dato 2</td></tr>', keywords: 'fila renglon tabla' },
    { tag: '<th>', cat: 'Tablas', what: 'Celda de encabezado (Table Header).', use: 'Muestra títulos de columna en negrita y centrados por defecto.', example: '<th>Estudiante</th>', keywords: 'encabezado columna titulo tabla' },
    { tag: '<td>', cat: 'Tablas', what: 'Celda de dato (Table Data).', use: 'Almacena cada valor individual dentro de una fila <tr>.', example: '<td>Bs. 200.00</td>', keywords: 'celda dato valor tabla' },
    { tag: '<form>', cat: 'Formularios', what: 'Formulario interactivo.', use: 'Agrupa campos de entrada para enviar datos del usuario a un servidor o procesarlos con JS.', example: '<form action="/enviar" method="POST">\n  ...\n</form>', keywords: 'formulario registro login enviar datos' },
    { tag: '<input>', cat: 'Formularios', what: 'Campo de entrada multifunción.', use: 'Cambia según type: text, password, email, number, date, checkbox, radio, file, color.', example: '<input type="email" placeholder="correo@ejemplo.com" required />', keywords: 'caja texto escribir campo fecha numero checkbox' },
    { tag: '<label>', cat: 'Formularios', what: 'Etiqueta descriptiva de un campo.', use: 'Identifica qué escribir en un <input> y activa el campo al hacer clic sobre el texto.', example: '<label for="edad">Edad:</label>\n<input id="edad" type="number" />', keywords: 'etiqueta nombre campo formulario' },
    { tag: '<button>', cat: 'Formularios', what: 'Botón interactivo.', use: 'Envía formularios (type="submit") o ejecuta acciones JavaScript (type="button").', example: '<button type="button">Guardar</button>', keywords: 'boton clic accion enviar' },
    { tag: '<select> y <option>', cat: 'Formularios', what: 'Lista desplegable de opciones.', use: 'Permite elegir una opción predefinida sin escribir a mano.', example: '<select>\n  <option value="m">Mañana</option>\n  <option value="t">Tarde</option>\n</select>', keywords: 'desplegable elegir menu opciones combo' },
    { tag: '<textarea>', cat: 'Formularios', what: 'Área de texto multilínea.', use: 'Permite escribir comentarios, mensajes largos o descripciones de varias líneas.', example: '<textarea rows="3" placeholder="Escribe tu comentario..."></textarea>', keywords: 'comentario texto largo multilinea' },
    { tag: '<div>', cat: 'Semántica', what: 'Contenedor de bloque genérico.', use: 'Agrupa elementos para diseñarlos con CSS cuando no existe una etiqueta semántica más específica.', example: '<div class="tarjeta">Contenido</div>', keywords: 'caja bloque contenedor dividir layout' },
    { tag: '<header>', cat: 'Semántica', what: 'Encabezado de página o sección.', use: 'Suele contener el logo, título principal y barra de navegación.', example: '<header><h1>Mi Academia</h1></header>', keywords: 'encabezado arriba banner logo' },
    { tag: '<nav>', cat: 'Semántica', what: 'Bloque de navegación.', use: 'Envuelve los enlaces principales del menú para moverse por el sitio.', example: '<nav><a href="#inicio">Inicio</a></nav>', keywords: 'menu navegacion enlaces barra' },
    { tag: '<main>', cat: 'Semántica', what: 'Contenido principal único de la página.', use: 'Indica dónde empieza el contenido central (debe haber solo un <main> visible).', example: '<main><p>Contenido principal</p></main>', keywords: 'principal contenido central' },
    { tag: '<section>', cat: 'Semántica', what: 'Sección temática de un documento.', use: 'Divide la página en bloques temáticos (ej. Servicios, Precios, Contacto).', example: '<section><h2>Servicios</h2></section>', keywords: 'seccion bloque tema apartado' },
    { tag: '<article>', cat: 'Semántica', what: 'Contenido independiente y reutilizable.', use: 'Ideal para noticias, publicaciones de blog, tarjetas de producto o comentarios.', example: '<article><h3>Noticia</h3><p>Texto...</p></article>', keywords: 'articulo noticia post tarjeta' },
    { tag: '<footer>', cat: 'Semántica', what: 'Pie de página o de sección.', use: 'Contiene derechos de autor, contacto, redes sociales y enlaces legales.', example: '<footer>© 2026 Mi Sitio</footer>', keywords: 'pie abajo copyright contacto' },
    { tag: '<details> y <summary>', cat: 'Semántica', what: 'Bloque desplegable (acordeón) nativo.', use: 'Muestra u oculta información adicional al hacer clic, sin usar JavaScript.', example: '<details>\n  <summary>Ver respuesta</summary>\n  <p>Aquí está el detalle.</p>\n</details>', keywords: 'acordeon desplegable mostrar ocultar faq' },
    { tag: 'href / src', cat: 'Atributos', what: 'Atributos de destino y origen de recursos.', use: 'href se usa en <a> y <link> para apuntar a un enlace; src se usa en <img>, <video> y <script> para cargar el archivo.', example: '<a href="contacto.html">Contacto</a>\n<img src="foto.jpg" alt="Foto" />', keywords: 'ruta direccion url enlace archivo' },
    { tag: 'id y class', cat: 'Atributos', what: 'Identificadores para CSS y JavaScript.', use: 'id debe ser único en toda la página (#id en CSS); class se puede repetir en muchos elementos (.clase en CSS).', example: '<div id="banner" class="tarjeta destacada"></div>', keywords: 'selector identificar css clase unico' },
    { tag: 'alt / placeholder / required', cat: 'Atributos', what: 'Atributos de accesibilidad y formularios.', use: 'alt describe imágenes; placeholder muestra texto guía en inputs; required hace obligatorio el campo.', example: '<input type="text" placeholder="Tu nombre" required />', keywords: 'accesibilidad obligatorio ayuda validacion' },
  ],

  quiz: [
    { q: '¿Qué etiqueta crea el título más importante de una página HTML?', opts: ['<title>', '<h1>', '<header>', '<p>'], ans: 1, exp: '<h1> representa el encabezado principal visible; <title> solo cambia el texto de la pestaña del navegador.' },
    { q: '¿Qué atributo es obligatorio en <img> para accesibilidad si la foto no carga?', opts: ['href', 'title', 'alt', 'name'], ans: 2, exp: 'El atributo alt proporciona un texto alternativo que leen los lectores de pantalla y se muestra si la imagen falla.' },
    { q: '¿Cuál etiqueta crea un hipervínculo hacia otra página?', opts: ['<link>', '<a>', '<url>', '<nav>'], ans: 1, exp: '<a> (anchor/ancla) junto con href="url" crea enlaces clicables dentro del contenido.' },
    { q: '¿Qué etiqueta se usa para una lista NUMERADA (1, 2, 3)?', opts: ['<ul>', '<ol>', '<li>', '<dl>'], ans: 1, exp: '<ol> significa Ordered List (lista ordenada numerada), mientras <ul> usa viñetas.' },
    { q: '¿Cómo haces que un enlace se abra en una pestaña nueva?', opts: ['open="new"', 'target="_blank"', 'window="tab"', 'href="_new"'], ans: 1, exp: 'target="_blank" le indica al navegador que abra el enlace en una nueva pestaña.' },
    { q: '¿Qué etiqueta crea un acordeón desplegable SIN usar JavaScript?', opts: ['<accordion>', '<details> y <summary>', '<toggle>', '<select>'], ans: 1, exp: '<details> con <summary> adentro crea un bloque expandible nativo en HTML5.' },
    { q: 'Dentro de una <table>, ¿qué etiqueta define una FILA horizontal?', opts: ['<td>', '<th>', '<tr>', '<row>'], ans: 2, exp: '<tr> significa Table Row (fila de tabla); dentro van las celdas <th> o <td>.' },
    { q: '¿Cuál es la diferencia clave entre los atributos id y class?', opts: ['Son idénticos', 'id es único por página y class se puede reutilizar', 'class solo sirve en formularios', 'id solo funciona con imágenes'], ans: 1, exp: 'Un id identifica un único elemento en el documento; una class puede aplicarse a muchos elementos.' },
    { q: '¿Qué atributo hace obligatorio llenar un campo <input> antes de enviar?', opts: ['mandatory', 'must', 'required', 'validate'], ans: 2, exp: 'El atributo booleano required impide enviar el formulario si el campo está vacío.' },
    { q: '¿Dónde debe ir todo el contenido visible de una página web?', opts: ['Dentro de <head>', 'Dentro de <meta>', 'Dentro de <body>', 'Fuera de <html>'], ans: 2, exp: '<body> engloba todo lo que el usuario ve e interactúa en la ventana del navegador.' },
  ],

  fillGames: [
    { prompt: 'Inserta una imagen con su ruta y texto alternativo:', template: '<___ src="balon.jpg" alt="Balón de fútbol" />', answers: ['img'], exp: '<img> incrusta imágenes y es una etiqueta sin cierre.' },
    { prompt: 'Completa el atributo para indicar el destino del enlace:', template: '<a ___="https://wikipedia.org">Ir a Wikipedia</a>', answers: ['href'], exp: 'href (Hypertext Reference) especifica la URL destino del enlace.' },
    { prompt: 'Crea una lista con viñetas (desordenada):', template: '<___>\n  <li>HTML</li>\n  <li>CSS</li>\n</___>', answers: ['ul'], exp: '<ul> (Unordered List) agrupa listas con viñetas.' },
    { prompt: 'Haz que este campo de correo sea obligatorio:', template: '<input type="email" ___ />', answers: ['required'], exp: 'required exige que el usuario rellene el campo antes de enviar.' },
    { prompt: 'Etiqueta semántica para el pie de página:', template: '<___>© 2026 Club Deportivo</___>', answers: ['footer'], exp: '<footer> representa el pie de página o de una sección.' },
    { prompt: 'Celda de encabezado en negrita dentro de una tabla:', template: '<tr><___>Nombre</___><___>Edad</___></tr>', answers: ['th'], exp: '<th> (Table Header) se usa para los títulos de columna.' },
    { prompt: 'Etiqueta para resaltar texto importante en negrita:', template: '<p>Aviso <___>urgente</___> hoy.</p>', answers: ['strong'], exp: '<strong> resalta texto con importancia semántica.' },
    { prompt: 'Atributo que abre un enlace en una pestaña nueva:', template: '<a href="https://google.com" ___="_blank">Google</a>', answers: ['target'], exp: 'target="_blank" abre la página en una pestaña nueva.' },
  ],

  matchPairs: [
    { left: '<h1>', right: 'Título principal más grande de la página' },
    { left: '<a>', right: 'Crea un enlace clicable a otra web' },
    { left: '<img>', right: 'Muestra una foto o imagen con src y alt' },
    { left: '<ul>', right: 'Lista desordenada con viñetas' },
    { left: '<ol>', right: 'Lista ordenada y numerada (1, 2, 3)' },
    { left: '<form>', right: 'Agrupa inputs y botones para enviar datos' },
    { left: '<table>', right: 'Organiza datos en filas y columnas' },
    { left: '<button>', right: 'Botón interactivo para acciones o envíos' },
    { left: '<footer>', right: 'Pie de página semántico (copyright/contacto)' },
    { left: '<details>', right: 'Desplegable o acordeón sin JavaScript' },
    { left: '<textarea>', right: 'Caja para escribir texto largo de varias líneas' },
    { left: '<video>', right: 'Reproductor nativo de videos con controls' },
  ],
};
