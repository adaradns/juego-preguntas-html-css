import type { AnyQuestion } from "./types";

export const QUESTIONS: AnyQuestion[] = [
    {
        id: "q1",
        type: "mc",
        prompt: "¿Cuál es la etiqueta correcta para el título principal de una página?",
        options: ["<title>", "<h1>", "<header>", "<h6>"],
        correctIndex: 1,
        points: 10,
        explanation: "<h1> se usa para el título principal visible del documento.",
        tip: `<h1> se utiliza para el encabezado principal de la página. Solo debe existir uno por documento HTML.`,
        codeSnippet: `<h1>Mi título principal</h1>`
    },
    {
        id: "q2",
        type: "fill",
        prompt: "Completa la etiqueta HTML para un párrafo:",
        answer: "<p>",
        points: 10,
        explanation: "La etiqueta de apertura de párrafo es <p>.",
        placeholder: "<_>",
        tip: "Los párrafos automáticamente añaden margen arriba y abajo. Usa <span> para texto en línea.",
        codeSnippet: `<p>Este es un párrafo de texto.</p>`
    },
    {
        id: "q3",
        type: "mc",
        prompt: "¿Qué propiedad de CSS se usa para convertir un contenedor en flexbox?",
        options: ["position", "display", "flex-direction", "justify-content"],
        correctIndex: 1,
        points: 10,
        explanation: "display: flex; activa el contexto flex.",
        tip: 'Usa Flexbox para componentes y secciones específicas, no para toda la página si hay layouts muy complejos (ahí conviene usar CSS Grid).',
        codeSnippet: `display: flex;`
    },
    {
        id: "q4",
        type: "order",
        prompt: "Ordena las etiquetas para un HTML mínimo (arriba a abajo):",
        items: ["</body>", "<head>", "<!DOCTYPE html>", "<body>", "<html>"],
        correctOrder: ["<!DOCTYPE html>", "<html>", "<head>", "<body>", "</body>"],
        points: 15,
        explanation: "Primero DOCTYPE, luego html, head y body; cerramos body al final.",
        tip: "DOCTYPE debe ser siempre la primera línea para asegurar el modo estándar del navegador.",
        codeSnippet: `<!DOCTYPE html>
<html>
<head></head>
<body></body>
</html>`
    },
    {
        id: "q5",
        type: "fill",
        prompt: "Completa la propiedad CSS para color de texto:",
        answer: "color",
        points: 10,
        explanation: "La propiedad es 'color'. Ej: color: #333;",
        tip: "Usa colores hexadecimales de 6 dígitos para mejor compatibilidad y precisión.",
        codeSnippet: `color: #333333;`
    },
    {
        id: "q6",
        type: "mc",
        prompt: "¿Qué selector CSS selecciona todos los párrafos dentro de un div?",
        options: ["div + p", "div > p", "div p", "p div"],
        correctIndex: 2,
        points: 10,
        explanation: "`div p` selecciona todos los p descendientes de un div.",
        tip: "El selector descendiente (espacio) es menos específico que el hijo directo (>).",
        codeSnippet: `div p {
    color: blue;
}`
    },
    {
        id: "q7",
        type: "mc",
        prompt: "¿Cuál es la diferencia entre margin y padding?",
        options: ["No hay diferencia", "Margin es interno, padding externo", "Padding es interno, margin externo", "Solo cambia el color"],
        correctIndex: 2,
        points: 10,
        explanation: "Padding es el espacio interno del elemento, margin es el espacio externo.",
        tip: "Recuerda: padding afecta el área clickeable, margin no.",
        codeSnippet: `div {
    margin: 20px;    /* Espacio exterior */
    padding: 10px;   /* Espacio interior */
}`
    },
    {
        id: "q8",
        type: "fill",
        prompt: "¿Qué atributo HTML hace que un enlace se abra en nueva pestaña?",
        answer: "target=\"_blank\"",
        points: 10,
        explanation: "target='_blank' abre el enlace en una nueva ventana/pestaña.",
        tip: "Siempre añade rel='noopener noreferrer' por seguridad cuando uses target='_blank'.",
        codeSnippet: `<a href="https://ejemplo.com" target="_blank" rel="noopener noreferrer">Enlace</a>`
    },
    {
        id: "q9",
        type: "mc",
        prompt: "¿Cuál es la unidad CSS relativa más recomendada para texto?",
        options: ["px", "em", "rem", "pt"],
        correctIndex: 2,
        points: 10,
        explanation: "rem es relativo al elemento raíz y es más predecible que em.",
        tip: "rem escala mejor en diferentes dispositivos y no se acumula como em.",
        codeSnippet: `font-size: 1.2rem; /* 1.2 veces el tamaño base */`
    },
    {
        id: "q10",
        type: "fill",
        prompt: "Completa la propiedad para hacer un elemento invisible:",
        answer: "visibility: hidden",
        points: 10,
        explanation: "visibility: hidden oculta el elemento pero mantiene su espacio.",
        tip: "display: none elimina el espacio, visibility: hidden lo mantiene.",
        codeSnippet: `visibility: hidden; /* Oculta pero mantiene espacio */`
    },
    {
        id: "q11",
        type: "mc",
        prompt: "¿Qué propiedad CSS controla el espaciado entre letras?",
        options: ["word-spacing", "line-height", "letter-spacing", "text-indent"],
        correctIndex: 2,
        points: 10,
        explanation: "letter-spacing controla el espacio entre caracteres.",
        tip: "Valores negativos acercan las letras, positivos las separan más.",
        codeSnippet: `letter-spacing: 2px; /* Más espacio entre letras */`
    },
    {
        id: "q12",
        type: "order",
        prompt: "Ordena las propiedades del box model de adentro hacia afuera:",
        items: ["border", "margin", "content", "padding"],
        correctOrder: ["content", "padding", "border", "margin"],
        points: 15,
        explanation: "El orden del box model: contenido, padding, border, margin.",
        tip: "Visualiza el box model como capas de cebolla: contenido en el centro.",
        codeSnippet: `/* Box model completo */
width: 100px;     /* content */
padding: 10px;    /* padding */
border: 1px solid; /* border */
margin: 5px;      /* margin */`
    },
    {
        id: "q13",
        type: "mc",
        prompt: "¿Cuál es la forma correcta de incluir CSS externo?",
        options: ["<style src='styles.css'>", "<link rel='stylesheet' href='styles.css'>", "<css href='styles.css'>", "<import href='styles.css'>"],
        correctIndex: 1,
        points: 10,
        explanation: "link con rel='stylesheet' es la forma estándar de incluir CSS externo.",
        tip: "Coloca los enlaces CSS en el <head> para evitar FOUC (Flash of Unstyled Content).",
        codeSnippet: `<link rel="stylesheet" href="styles.css">`
    },
    {
        id: "q14",
        type: "fill",
        prompt: "¿Qué valor de display hace que un elemento se comporte como inline y block?",
        answer: "inline-block",
        points: 10,
        explanation: "inline-block permite width/height como block pero fluye como inline.",
        tip: "inline-block es útil para botones y elementos que necesitan dimensiones específicas pero fluir en línea.",
        codeSnippet: `display: inline-block;
width: 100px;
height: 50px;`
    },
    {
        id: "q15",
        type: "mc",
        prompt: "¿Cuál es la pseudo-clase para cuando se pasa el mouse sobre un elemento?",
        options: [":active", ":hover", ":focus", ":visited"],
        correctIndex: 1,
        points: 10,
        explanation: ":hover se activa cuando el mouse está sobre el elemento.",
        tip: "Combina :hover con transiciones CSS para efectos suaves.",
        codeSnippet: `button:hover {
    background-color: blue;
    transition: all 0.3s ease;
}`
    },
    {
        id: "q16",
        type: "fill",
        prompt: "¿Qué propiedad CSS redondea las esquinas de un elemento?",
        answer: "border-radius",
        points: 10,
        explanation: "border-radius crea esquinas redondeadas.",
        tip: "Usa 50% para hacer círculos perfectos en elementos cuadrados.",
        codeSnippet: `border-radius: 10px; /* Esquinas redondeadas */
border-radius: 50%;  /* Círculo perfecto */`
    },
    {
        id: "q17",
        type: "mc",
        prompt: "¿Qué atributo HTML es obligatorio en las imágenes para accesibilidad?",
        options: ["title", "alt", "src", "width"],
        correctIndex: 1,
        points: 10,
        explanation: "El atributo alt proporciona texto alternativo para lectores de pantalla.",
        tip: "Usa alt descriptivo, no redundante. Si la imagen es decorativa, usa alt=''.",
        codeSnippet: `<img src="gato.jpg" alt="Gato naranja durmiendo en una cesta">`
    },
    {
        id: "q18",
        type: "fill",
        prompt: "¿Qué propiedad CSS centra texto horizontalmente?",
        answer: "text-align: center",
        points: 10,
        explanation: "text-align: center alinea el texto al centro horizontalmente.",
        tip: "text-align solo funciona en elementos block o inline-block.",
        codeSnippet: `text-align: center; /* Centra el texto */`
    },
    {
        id: "q19",
        type: "mc",
        prompt: "¿Cuál es la diferencia entre <div> y <span>?",
        options: ["No hay diferencia", "div es inline, span es block", "span es inline, div es block", "Solo cambia el color"],
        correctIndex: 2,
        points: 10,
        explanation: "div es block (nueva línea), span es inline (en la misma línea).",
        tip: "Usa div para contenedores y span para texto inline específico.",
        codeSnippet: `<div>Soy un bloque</div>
<span>Soy inline</span> <span>También inline</span>`
    },
    {
        id: "q20",
        type: "order",
        prompt: "Ordena los selectores CSS por especificidad (menor a mayor):",
        items: ["#id", "elemento", ".clase", "inline style"],
        correctOrder: ["elemento", ".clase", "#id", "inline style"],
        points: 15,
        explanation: "Especificidad: elemento < clase < id < inline style.",
        tip: "Evita !important y IDs en CSS cuando sea posible para mantener bajo acoplamiento.",
        codeSnippet: `p { color: black; }        /* Especificidad: 1 */
.texto { color: blue; }    /* Especificidad: 10 */
#titulo { color: red; }    /* Especificidad: 100 */`
    },
    {
        id: "q21",
        type: "mc",
        prompt: "¿Qué propiedad CSS controla la transparencia?",
        options: ["transparency", "opacity", "visible", "alpha"],
        correctIndex: 1,
        points: 10,
        explanation: "opacity controla la transparencia de 0 (invisible) a 1 (opaco).",
        tip: "opacity afecta a todo el elemento incluyendo sus hijos. Para solo color, usa rgba().",
        codeSnippet: `opacity: 0.5; /* 50% transparente */
background-color: rgba(255, 0, 0, 0.5); /* Solo fondo transparente */`
    },
    {
        id: "q22",
        type: "fill",
        prompt: "¿Qué etiqueta HTML se usa para listas ordenadas?",
        answer: "<ol>",
        points: 10,
        explanation: "<ol> crea listas ordenadas (numeradas), <ul> para no ordenadas.",
        tip: "Puedes cambiar el tipo de numeración con la propiedad CSS list-style-type.",
        codeSnippet: `<ol>
    <li>Primer elemento</li>
    <li>Segundo elemento</li>
</ol>`
    },
    {
        id: "q23",
        type: "mc",
        prompt: "¿Cuál es la forma correcta de hacer un comentario en CSS?",
        options: ["// comentario", "<!-- comentario -->", "/* comentario */", "# comentario"],
        correctIndex: 2,
        points: 10,
        explanation: "/* comentario */ es la sintaxis correcta para comentarios en CSS.",
        tip: "Los comentarios CSS no se anidan. Úsalos para documentar código complejo.",
        codeSnippet: `/* Este es un comentario CSS */
color: blue; /* Comentario inline */`
    },
    {
        id: "q24",
        type: "fill",
        prompt: "¿Qué propiedad CSS controla el grosor del borde?",
        answer: "border-width",
        points: 10,
        explanation: "border-width define el grosor del borde.",
        tip: "También puedes usar la forma abreviada border: width style color.",
        codeSnippet: `border-width: 2px;
/* O forma abreviada: */
border: 2px solid black;`
    },
    {
        id: "q25",
        type: "mc",
        prompt: "¿Qué etiqueta HTML se usa para crear tablas?",
        options: ["<table>", "<tab>", "<grid>", "<matrix>"],
        correctIndex: 0,
        points: 10,
        explanation: "<table> es la etiqueta para crear tablas HTML.",
        tip: "Usa tablas solo para datos tabulares, no para layout. Para layout usa CSS Grid o Flexbox.",
        codeSnippet: `<table>
    <tr>
        <td>Celda 1</td>
        <td>Celda 2</td>
    </tr>
</table>`
    },
    {
        id: "q26",
        type: "fill",
        prompt: "¿Qué propiedad CSS cambia el cursor cuando se pasa sobre un elemento?",
        answer: "cursor",
        points: 10,
        explanation: "La propiedad cursor cambia la apariencia del puntero del mouse.",
        tip: "cursor: pointer es común para elementos clickeables, wait para carga.",
        codeSnippet: `cursor: pointer;  /* Manito clickeable */
cursor: wait;     /* Reloj de carga */
cursor: not-allowed; /* Prohibido */`
    },
    {
        id: "q27",
        type: "mc",
        prompt: "¿Cuál es la diferencia entre position: absolute y position: relative?",
        options: ["No hay diferencia", "absolute se posiciona relativo al documento", "relative se posiciona relativo al elemento padre", "absolute se posiciona relativo al ancestro posicionado más cercano"],
        correctIndex: 3,
        points: 15,
        explanation: "absolute se posiciona relativo al ancestro posicionado más cercano.",
        tip: "Usa position: relative en el contenedor padre para que absolute se posicione relativo a él.",
        codeSnippet: `.padre {
    position: relative;
}
.hijo {
    position: absolute;
    top: 10px;
    left: 20px;
}`
    },
    {
        id: "q28",
        type: "fill",
        prompt: "¿Qué propiedad CSS controla el espaciado entre líneas de texto?",
        answer: "line-height",
        points: 10,
        explanation: "line-height controla la altura de línea y el espaciado vertical del texto.",
        tip: "Un line-height de 1.4-1.6 es ideal para legibilidad en la mayoría de textos.",
        codeSnippet: `line-height: 1.5; /* 1.5 veces el tamaño de fuente */`
    },
    {
        id: "q29",
        type: "mc",
        prompt: "¿Qué atributo HTML hace que un campo de formulario sea obligatorio?",
        options: ["mandatory", "required", "needed", "obligatory"],
        correctIndex: 1,
        points: 10,
        explanation: "El atributo required hace que un campo sea obligatorio en HTML5.",
        tip: "required funciona con validación del navegador, pero siempre valida también en el servidor.",
        codeSnippet: `<input type="text" name="nombre" required>
<input type="email" name="email" required>`
    },
    {
        id: "q30",
        type: "order",
        prompt: "Ordena las etiquetas de una tabla HTML típica:",
        items: ["</table>", "<tbody>", "<thead>", "<table>", "<tr>"],
        correctOrder: ["<table>", "<thead>", "<tbody>", "<tr>", "</table>"],
        points: 15,
        explanation: "Estructura típica: table > thead/tbody > tr > td/th.",
        tip: "thead y tbody ayudan a la accesibilidad y permiten estilos específicos.",
        codeSnippet: `<table>
    <thead>
        <tr><th>Cabecera</th></tr>
    </thead>
    <tbody>
        <tr><td>Datos</td></tr>
    </tbody>
</table>`
    },
    {
        id: "q31",
        type: "mc",
        prompt: "¿Qué propiedad CSS se usa para hacer que el texto se ajuste automáticamente?",
        options: ["word-wrap", "text-wrap", "word-break", "overflow-wrap"],
        correctIndex: 3,
        points: 10,
        explanation: "overflow-wrap controla si las palabras pueden romperse para ajustarse.",
        tip: "overflow-wrap: break-word es más moderno que word-wrap.",
        codeSnippet: `overflow-wrap: break-word;
/* Alternativa más antigua: */
word-wrap: break-word;`
    },
    {
        id: "q32",
        type: "fill",
        prompt: "¿Qué valor de z-index hace que un elemento esté encima de otros?",
        answer: "mayor que los otros",
        points: 10,
        explanation: "z-index más alto significa que el elemento está más arriba en el stack.",
        tip: "z-index solo funciona en elementos posicionados (position != static).",
        codeSnippet: `position: relative;
z-index: 100; /* Estará encima de elementos con z-index menor */`
    },
    {
        id: "q33",
        type: "mc",
        prompt: "¿Cuál es la etiqueta HTML5 semántica para contenido principal?",
        options: ["<content>", "<main>", "<primary>", "<article>"],
        correctIndex: 1,
        points: 10,
        explanation: "<main> representa el contenido principal del documento.",
        tip: "Solo debe haber un <main> por página y debe estar fuera de <article>, <aside>, etc.",
        codeSnippet: `<main>
    <h1>Contenido principal</h1>
    <p>Este es el contenido principal de la página.</p>
</main>`
    },
    {
        id: "q34",
        type: "fill",
        prompt: "¿Qué propiedad CSS hace que un elemento no se muestre?",
        answer: "display: none",
        points: 10,
        explanation: "display: none elimina completamente el elemento del flujo del documento.",
        tip: "display: none elimina el espacio, visibility: hidden lo mantiene.",
        codeSnippet: `display: none; /* Elemento no visible y sin espacio */`
    },
    {
        id: "q35",
        type: "mc",
        prompt: "¿Qué pseudo-elemento se usa para estilizar la primera letra?",
        options: ["::first-letter", "::first-char", ":first-letter", ":first-char"],
        correctIndex: 0,
        points: 10,
        explanation: "::first-letter selecciona y estiliza la primera letra de un elemento.",
        tip: "Los pseudo-elementos usan :: (doble dos puntos) en CSS3.",
        codeSnippet: `p::first-letter {
    font-size: 2em;
    font-weight: bold;
    color: red;
}`
    },
    {
        id: "q36",
        type: "fill",
        prompt: "¿Qué atributo HTML especifica el idioma del documento?",
        answer: "lang",
        points: 10,
        explanation: "El atributo lang especifica el idioma del contenido del elemento.",
        tip: "lang mejora la accesibilidad y SEO. Úsalo en <html> y elementos específicos.",
        codeSnippet: `<html lang="es">
<p lang="en">This paragraph is in English</p>`
    },
    {
        id: "q37",
        type: "mc",
        prompt: "¿Cuál es la forma correcta de importar una fuente de Google Fonts en CSS?",
        options: ["@import url()", "@font url()", "@include url()", "@load url()"],
        correctIndex: 0,
        points: 10,
        explanation: "@import url() es la forma de importar CSS externo, incluyendo fuentes.",
        tip: "Usar <link> en HTML es más eficiente que @import en CSS.",
        codeSnippet: `@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap');

font-family: 'Roboto', sans-serif;`
    },
    {
        id: "q38",
        type: "order",
        prompt: "Ordena las propiedades de flexbox para centrar completamente un elemento:",
        items: ["align-items: center", "justify-content: center", "display: flex"],
        correctOrder: ["display: flex", "justify-content: center", "align-items: center"],
        points: 15,
        explanation: "Primero activar flex, luego centrar horizontal y verticalmente.",
        tip: "justify-content centra en el eje principal, align-items en el eje transversal.",
        codeSnippet: `display: flex;
justify-content: center; /* Horizontal */
align-items: center;     /* Vertical */`
    },
    {
        id: "q39",
        type: "mc",
        prompt: "¿Qué propiedad CSS controla el espacio entre elementos flex?",
        options: ["margin", "gap", "space", "flex-gap"],
        correctIndex: 1,
        points: 10,
        explanation: "La propiedad gap controla el espacio entre elementos flex y grid.",
        tip: "gap es más limpio que usar margin para espaciado entre elementos flex.",
        codeSnippet: `display: flex;
gap: 20px; /* 20px de espacio entre elementos */`
    },
    {
        id: "q40",
        type: "fill",
        prompt: "¿Qué etiqueta HTML5 se usa para contenido que puede expandirse/colapsarse?",
        answer: "<details>",
        points: 10,
        explanation: "<details> crea contenido expandible, con <summary> como título clickeable.",
        tip: "details y summary son accesibles por defecto y no necesitan JavaScript.",
        codeSnippet: `<details>
    <summary>Haz clic para expandir</summary>
    <p>Contenido oculto que se puede mostrar.</p>
</details>`
    },
    {
        id: "q41",
        type: "mc",
        prompt: "¿Cuál es la diferencia entre box-sizing: content-box y border-box?",
        options: ["No hay diferencia", "border-box incluye padding y border en el width", "content-box incluye padding y border en el width", "Solo afecta al color"],
        correctIndex: 1,
        points: 15,
        explanation: "border-box incluye padding y border en el width/height total.",
        tip: "border-box hace el cálculo de tamaños más intuitivo. Úsalo globalmente con *.",
        codeSnippet: `* {
    box-sizing: border-box; /* Más intuitivo */
}

/* content-box: width no incluye padding/border */
/* border-box: width incluye padding/border */`
    },
    {
        id: "q42",
        type: "fill",
        prompt: "¿Qué propiedad CSS hace que un texto esté en negrita?",
        answer: "font-weight: bold",
        points: 10,
        explanation: "font-weight: bold hace que el texto se muestre en negrita.",
        tip: "Puedes usar valores numéricos como 400 (normal) o 700 (bold) para más control.",
        codeSnippet: `font-weight: bold;
/* O con valores numéricos: */
font-weight: 700;`
    },
    {
        id: "q43",
        type: "mc",
        prompt: "¿Qué meta tag es esencial para responsive design?",
        options: ["charset", "viewport", "description", "keywords"],
        correctIndex: 1,
        points: 10,
        explanation: "El meta viewport controla cómo se muestra la página en dispositivos móviles.",
        tip: "Sin viewport, las páginas se ven muy pequeñas en móviles.",
        codeSnippet: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
    },
    {
        id: "q44",
        type: "fill",
        prompt: "¿Qué propiedad CSS hace que un elemento flotante se libere de los elementos flotantes anteriores?",
        answer: "clear",
        points: 10,
        explanation: "La propiedad clear evita que un elemento sea afectado por floats anteriores.",
        tip: "clear: both es común para limpiar floats en ambos lados.",
        codeSnippet: `clear: both;  /* Limpia floats izquierda y derecha */
clear: left;  /* Solo limpia floats izquierda */
clear: right; /* Solo limpia floats derecha */`
    },
    {
        id: "q45",
        type: "mc",
        prompt: "¿Cuál es la etiqueta HTML para crear un campo de contraseña?",
        options: ["<input type='text'>", "<input type='password'>", "<password>", "<input type='hidden'>"],
        correctIndex: 1,
        points: 10,
        explanation: "input type='password' crea un campo que oculta el texto ingresado.",
        tip: "Los campos password no previenen que el valor sea visible en el código fuente del formulario.",
        codeSnippet: `<input type="password" name="contraseña" required>`
    },
    {
        id: "q46",
        type: "order",
        prompt: "Ordena los pasos para crear un grid CSS básico:",
        items: ["grid-template-columns", "display: grid", "gap", "grid-template-rows"],
        correctOrder: ["display: grid", "grid-template-columns", "grid-template-rows", "gap"],
        points: 15,
        explanation: "Primero activar grid, definir columnas y filas, luego espaciado.",
        tip: "puedes usar fr (fraction) para distribuciones flexibles en grid.",
        codeSnippet: `display: grid;
grid-template-columns: 1fr 2fr 1fr;
grid-template-rows: auto 1fr auto;
gap: 10px;`
    },
    {
        id: "q47",
        type: "mc",
        prompt: "¿Qué propiedad CSS controla la animación de transiciones?",
        options: ["animation", "transition", "transform", "keyframes"],
        correctIndex: 1,
        points: 10,
        explanation: "transition controla cómo se animan los cambios de propiedades CSS.",
        tip: "transition es para cambios simples, animation para secuencias complejas.",
        codeSnippet: `transition: all 0.3s ease;
/* O específico: */
transition: background-color 0.3s ease, transform 0.2s ease;`
    },
    {
        id: "q48",
        type: "fill",
        prompt: "¿Qué propiedad CSS hace que un elemento sea redondeado completamente?",
        answer: "border-radius: 50%",
        points: 10,
        explanation: "border-radius: 50% crea un círculo perfecto en elementos cuadrados.",
        tip: "Para círculos perfectos, el elemento debe tener width y height iguales.",
        codeSnippet: `width: 100px;
height: 100px;
border-radius: 50%; /* Círculo perfecto */`
    },
    {
        id: "q49",
        type: "mc",
        prompt: "¿Qué etiqueta HTML5 se usa para el contenido de navegación?",
        options: ["<navigation>", "<nav>", "<menu>", "<navbar>"],
        correctIndex: 1,
        points: 10,
        explanation: "<nav> es la etiqueta semántica para secciones de navegación.",
        tip: "Usa <nav> para menús principales de navegación, no para todos los enlaces.",
        codeSnippet: `<nav>
    <ul>
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#servicios">Servicios</a></li>
    </ul>
</nav>`
    },
    {
        id: "q50",
        type: "fill",
        prompt: "¿Qué propiedad CSS controla la dirección de los elementos flex?",
        answer: "flex-direction",
        points: 10,
        explanation: "flex-direction define si los elementos van en fila o columna.",
        tip: "row es horizontal (por defecto), column es vertical.",
        codeSnippet: `flex-direction: row;    /* Horizontal */
flex-direction: column; /* Vertical */`
    },
    {
        id: "q51",
        type: "mc",
        prompt: "¿Qué tipo de input HTML se usa para seleccionar una fecha?",
        options: ["<input type='calendar'>", "<input type='date'>", "<input type='datetime'>", "<input type='day'>"],
        correctIndex: 1,
        points: 10,
        explanation: "input type='date' crea un selector de fecha.",
        tip: "El formato de fecha puede variar según el navegador y configuración regional.",
        codeSnippet: `<input type="date" name="fecha" min="2024-01-01" max="2024-12-31">`
    },
    {
        id: "q52",
        type: "order",
        prompt: "Ordena las media queries de móvil a desktop (mobile-first):",
        items: ["@media (min-width: 1024px)", "@media (min-width: 768px)", "Estilos base", "@media (min-width: 1200px)"],
        correctOrder: ["Estilos base", "@media (min-width: 768px)", "@media (min-width: 1024px)", "@media (min-width: 1200px)"],
        points: 15,
        explanation: "Mobile-first empieza con estilos base para móvil y añade breakpoints ascendentes.",
        tip: "Mobile-first mejora el rendimiento en dispositivos móviles.",
        codeSnippet: `/* Base - Móvil */
.container { width: 100%; }

@media (min-width: 768px) {
    /* Tablet */
    .container { width: 750px; }
}`
    },
    {
        id: "q53",
        type: "mc",
        prompt: "¿Qué propiedad CSS se usa para crear sombras en elementos?",
        options: ["shadow", "box-shadow", "element-shadow", "drop-shadow"],
        correctIndex: 1,
        points: 10,
        explanation: "box-shadow añade sombras a los elementos.",
        tip: "Sintaxis: offset-x offset-y blur spread color.",
        codeSnippet: `box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
/* x y blur spread color */`
    },
    {
        id: "q54",
        type: "fill",
        prompt: "¿Qué unidad CSS representa el ancho del viewport?",
        answer: "vw",
        points: 10,
        explanation: "vw (viewport width) representa porcentaje del ancho del viewport.",
        tip: "100vw = ancho total del viewport, 50vw = mitad del ancho.",
        codeSnippet: `width: 100vw; /* Ancho total del viewport */
width: 50vw;  /* Mitad del ancho del viewport */`
    },
    {
        id: "q55",
        type: "mc",
        prompt: "¿Qué etiqueta HTML se usa para texto preformateado?",
        options: ["<pre>", "<code>", "<format>", "<raw>"],
        correctIndex: 0,
        points: 10,
        explanation: "<pre> preserva espacios y saltos de línea exactamente como están escritos.",
        tip: "Combina <pre> con <code> para mostrar código con formato.",
        codeSnippet: `<pre>
    Este texto
        mantiene     espacios
    y saltos de línea
</pre>`
    },
    {
        id: "q56",
        type: "fill",
        prompt: "¿Qué propiedad CSS controla si un elemento puede ser seleccionado por el usuario?",
        answer: "user-select",
        points: 10,
        explanation: "user-select controla si el texto puede ser seleccionado.",
        tip: "user-select: none es útil para botones y elementos UI.",
        codeSnippet: `user-select: none;  /* No seleccionable */
user-select: all;   /* Selecciona todo con un clic */`
    },
    {
        id: "q57",
        type: "mc",
        prompt: "¿Cuál es la etiqueta HTML5 para contenido secundario o relacionado?",
        options: ["<related>", "<sidebar>", "<aside>", "<secondary>"],
        correctIndex: 2,
        points: 10,
        explanation: "<aside> representa contenido tangencialmente relacionado.",
        tip: "Usa <aside> para barras laterales, notas al margen o contenido complementario.",
        codeSnippet: `<aside>
    <h3>Artículos relacionados</h3>
    <ul>
        <li>Tema similar 1</li>
    </ul>
</aside>`
    },
    {
        id: "q58",
        type: "order",
        prompt: "Ordena los valores de font-weight de más delgado a más grueso:",
        items: ["700", "400", "100", "900"],
        correctOrder: ["100", "400", "700", "900"],
        points: 15,
        explanation: "font-weight va de 100 (thin) a 900 (black).",
        tip: "400 = normal, 700 = bold son los más comunes.",
        codeSnippet: `font-weight: 100; /* Thin */
font-weight: 400; /* Normal */
font-weight: 700; /* Bold */
font-weight: 900; /* Black */`
    },
    {
        id: "q59",
        type: "mc",
        prompt: "¿Qué atributo HTML se usa para asociar un label con un input?",
        options: ["name", "for", "id", "rel"],
        correctIndex: 1,
        points: 10,
        explanation: "El atributo for del label debe coincidir con el id del input.",
        tip: "Los labels asociados mejoran la accesibilidad y permiten clic en el texto.",
        codeSnippet: `<label for="email">Correo:</label>
<input type="email" id="email" name="email">`
    },
    {
        id: "q60",
        type: "fill",
        prompt: "¿Qué propiedad CSS permite que un elemento crezca en flexbox?",
        answer: "flex-grow",
        points: 10,
        explanation: "flex-grow define cuánto puede crecer un elemento flex.",
        tip: "flex-grow: 1 hace que el elemento ocupe el espacio disponible.",
        codeSnippet: `flex-grow: 0; /* No crece */
flex-grow: 1; /* Crece para llenar espacio */
flex-grow: 2; /* Crece el doble que flex-grow: 1 */`
    },
    {
        id: "q61",
        type: "mc",
        prompt: "¿Qué tipo de input HTML permite selección múltiple?",
        options: ["<input type='checkbox'>", "<input type='radio'>", "<input type='select'>", "<input type='option'>"],
        correctIndex: 0,
        points: 10,
        explanation: "checkbox permite seleccionar múltiples opciones.",
        tip: "Usa el mismo name para agrupar checkboxes relacionados.",
        codeSnippet: `<input type="checkbox" name="hobbies" value="leer"> Leer
<input type="checkbox" name="hobbies" value="deporte"> Deporte`
    },
    {
        id: "q62",
        type: "fill",
        prompt: "¿Qué propiedad CSS controla el desbordamiento de contenido?",
        answer: "overflow",
        points: 10,
        explanation: "overflow controla qué pasa cuando el contenido es más grande que el contenedor.",
        tip: "overflow: auto añade scroll solo cuando es necesario.",
        codeSnippet: `overflow: visible; /* Por defecto */
overflow: hidden;  /* Oculta el exceso */
overflow: scroll;  /* Siempre muestra scroll */
overflow: auto;    /* Scroll si es necesario */`
    },
    {
        id: "q63",
        type: "mc",
        prompt: "¿Qué etiqueta HTML5 define una sección de encabezado?",
        options: ["<head>", "<header>", "<heading>", "<top>"],
        correctIndex: 1,
        points: 10,
        explanation: "<header> representa contenido introductorio o de navegación.",
        tip: "<header> puede usarse múltiples veces, no solo para el encabezado principal.",
        codeSnippet: `<header>
    <h1>Logo de la empresa</h1>
    <nav>Menú de navegación</nav>
</header>`
    },
    {
        id: "q64",
        type: "order",
        prompt: "Ordena las transformaciones CSS en el orden que se aplican:",
        items: ["scale(2)", "rotate(45deg)", "translate(50px, 0)"],
        correctOrder: ["translate(50px, 0)", "rotate(45deg)", "scale(2)"],
        points: 15,
        explanation: "Las transformaciones se aplican de derecha a izquierda en la declaración.",
        tip: "El orden de las transformaciones afecta el resultado final.",
        codeSnippet: `/* Se aplican de derecha a izquierda */
transform: translate(50px, 0) rotate(45deg) scale(2);`
    },
    {
        id: "q65",
        type: "mc",
        prompt: "¿Qué pseudo-clase selecciona el primer hijo de un elemento?",
        options: [":first", ":first-child", ":child(1)", ":nth-child(0)"],
        correctIndex: 1,
        points: 10,
        explanation: ":first-child selecciona el primer elemento hijo.",
        tip: ":first-child es diferente de :first-of-type.",
        codeSnippet: `li:first-child {
    font-weight: bold;
}
/* Selecciona el primer <li> */`
    },
    {
        id: "q66",
        type: "fill",
        prompt: "¿Qué propiedad CSS define el tipo de lista (viñetas)?",
        answer: "list-style-type",
        points: 10,
        explanation: "list-style-type controla el marcador de lista.",
        tip: "Valores comunes: disc, circle, square, decimal, none.",
        codeSnippet: `list-style-type: disc;    /* • */
list-style-type: circle;  /* ○ */
list-style-type: square;  /* ▪ */
list-style-type: decimal; /* 1. 2. 3. */
list-style-type: none;    /* Sin viñetas */`
    },
    {
        id: "q67",
        type: "mc",
        prompt: "¿Qué atributo HTML especifica el conjunto de caracteres?",
        options: ["encoding", "charset", "char", "unicode"],
        correctIndex: 1,
        points: 10,
        explanation: "charset especifica la codificación de caracteres del documento.",
        tip: "UTF-8 es la codificación más universal y recomendada.",
        codeSnippet: `<meta charset="UTF-8">`
    },
    {
        id: "q68",
        type: "fill",
        prompt: "¿Qué propiedad CSS controla el ancho mínimo de un elemento?",
        answer: "min-width",
        points: 10,
        explanation: "min-width establece el ancho mínimo que puede tener un elemento.",
        tip: "Útil para responsive design y prevenir que elementos se vuelvan muy pequeños.",
        codeSnippet: `min-width: 300px;  /* No será menor a 300px */
max-width: 1200px; /* No será mayor a 1200px */`
    },
    {
        id: "q69",
        type: "mc",
        prompt: "¿Qué elemento HTML se usa para reproducir video?",
        options: ["<movie>", "<video>", "<media>", "<player>"],
        correctIndex: 1,
        points: 10,
        explanation: "<video> es el elemento HTML5 para reproducir videos.",
        tip: "Incluye controls para mostrar controles de reproducción.",
        codeSnippet: `<video controls width="320" height="240">
    <source src="video.mp4" type="video/mp4">
    <source src="video.webm" type="video/webm">
</video>`
    },
    {
        id: "q70",
        type: "order",
        prompt: "Ordena los elementos de un formulario HTML típico:",
        items: ["<button>", "<input>", "<form>", "</form>", "<label>"],
        correctOrder: ["<form>", "<label>", "<input>", "<button>", "</form>"],
        points: 15,
        explanation: "Estructura típica: form envuelve todo, label antes de input.",
        tip: "Siempre asocia labels con inputs para mejor accesibilidad.",
        codeSnippet: `<form>
    <label for="nombre">Nombre:</label>
    <input type="text" id="nombre">
    <button type="submit">Enviar</button>
</form>`
    },
    {
        id: "q71",
        type: "mc",
        prompt: "¿Qué propiedad CSS se usa para gradientes lineales?",
        options: ["gradient", "linear-gradient", "background-gradient", "color-gradient"],
        correctIndex: 1,
        points: 10,
        explanation: "linear-gradient crea gradientes lineales como valor de background.",
        tip: "Se usa dentro de la propiedad background o background-image.",
        codeSnippet: `background: linear-gradient(to right, #ff0000, #00ff00);
/* De rojo a verde, de izquierda a derecha */`
    },
    {
        id: "q72",
        type: "fill",
        prompt: "¿Qué atributo HTML hace que un elemento sea editable por el usuario?",
        answer: "contenteditable",
        points: 10,
        explanation: "contenteditable='true' permite editar el contenido del elemento.",
        tip: "Útil para editores WYSIWYG simples sin usar textarea.",
        codeSnippet: `<div contenteditable="true">
    Este texto se puede editar directamente
</div>`
    },
    {
        id: "q73",
        type: "mc",
        prompt: "¿Qué valor de position saca al elemento del flujo normal?",
        options: ["static", "relative", "absolute", "inherit"],
        correctIndex: 2,
        points: 10,
        explanation: "position: absolute saca al elemento del flujo normal del documento.",
        tip: "absolute y fixed sacan del flujo, relative mantiene el espacio.",
        codeSnippet: `position: absolute; /* Fuera del flujo */
top: 0;
left: 0;`
    },
    {
        id: "q74",
        type: "fill",
        prompt: "¿Qué propiedad CSS define el orden de apilamiento en Grid?",
        answer: "grid-auto-flow",
        points: 10,
        explanation: "grid-auto-flow controla cómo se colocan los elementos automáticamente.",
        tip: "Valores: row, column, dense para llenar huecos.",
        codeSnippet: `grid-auto-flow: row;    /* Por filas (default) */
grid-auto-flow: column; /* Por columnas */
grid-auto-flow: dense;  /* Llena huecos */`
    },
    {
        id: "q75",
        type: "mc",
        prompt: "¿Qué etiqueta HTML se usa para citas en bloque?",
        options: ["<quote>", "<blockquote>", "<citation>", "<q>"],
        correctIndex: 1,
        points: 10,
        explanation: "<blockquote> se usa para citas largas en bloque.",
        tip: "<q> es para citas inline cortas, <blockquote> para citas en bloque.",
        codeSnippet: `<blockquote cite="https://ejemplo.com">
    "Esta es una cita larga que merece su propio bloque."
</blockquote>`
    },
    {
        id: "q76",
        type: "order",
        prompt: "Ordena las unidades CSS de más absoluta a más relativa:",
        items: ["em", "px", "%", "rem"],
        correctOrder: ["px", "rem", "em", "%"],
        points: 15,
        explanation: "px es absoluta, rem relativa al root, em al padre, % al contenedor.",
        tip: "Las unidades relativas son mejores para diseño responsive.",
        codeSnippet: `font-size: 16px;  /* Absoluta */
font-size: 1rem;  /* Relativa al root */
font-size: 1.2em; /* Relativa al padre */
width: 50%;       /* Relativa al contenedor */`
    },
    {
        id: "q77",
        type: "mc",
        prompt: "¿Qué propiedad CSS controla el comportamiento del scroll?",
        options: ["scroll-behavior", "scroll-type", "scrolling", "overflow-scroll"],
        correctIndex: 0,
        points: 10,
        explanation: "scroll-behavior controla si el scroll es suave o instantáneo.",
        tip: "scroll-behavior: smooth crea transiciones suaves al hacer scroll.",
        codeSnippet: `html {
    scroll-behavior: smooth; /* Scroll suave */
}`
    },
    {
        id: "q78",
        type: "fill",
        prompt: "¿Qué etiqueta HTML define el pie de página?",
        answer: "<footer>",
        points: 10,
        explanation: "<footer> representa el pie de página de una sección o documento.",
        tip: "Puede haber múltiples footers, uno por sección si es necesario.",
        codeSnippet: `<footer>
    <p>&copy; 2024 Mi Empresa</p>
    <nav>Enlaces del footer</nav>
</footer>`
    },
    {
        id: "q79",
        type: "mc",
        prompt: "¿Qué pseudo-clase selecciona elementos pares?",
        options: [":even", ":nth-child(even)", ":nth-child(2)", ":pair"],
        correctIndex: 1,
        points: 10,
        explanation: ":nth-child(even) selecciona todos los elementos pares.",
        tip: "También puedes usar :nth-child(2n) para lo mismo.",
        codeSnippet: `tr:nth-child(even) {
    background-color: #f2f2f2;
}
/* Alterna colores en filas de tabla */`
    },
    {
        id: "q80",
        type: "fill",
        prompt: "¿Qué propiedad CSS controla la decoración del texto (subrayado)?",
        answer: "text-decoration",
        points: 10,
        explanation: "text-decoration controla subrayado, tachado, etc.",
        tip: "text-decoration: none quita el subrayado de los enlaces.",
        codeSnippet: `text-decoration: underline;    /* Subrayado */
text-decoration: line-through; /* Tachado */
text-decoration: none;         /* Sin decoración */`
    },
    {
        id: "q81",
        type: "mc",
        prompt: "¿Qué atributo HTML especifica texto alternativo para imágenes?",
        options: ["title", "alt", "description", "label"],
        correctIndex: 1,
        points: 10,
        explanation: "El atributo alt proporciona texto alternativo cuando la imagen no carga.",
        tip: "alt es obligatorio para accesibilidad, incluso si está vacío.",
        codeSnippet: `<img src="foto.jpg" alt="Descripción de la imagen">`
    },
    {
        id: "q82",
        type: "order",
        prompt: "Ordena los pasos para crear una animación CSS:",
        items: ["animation-duration", "@keyframes", "animation-name", "aplicar al elemento"],
        correctOrder: ["@keyframes", "animation-name", "animation-duration", "aplicar al elemento"],
        points: 15,
        explanation: "Primero defines @keyframes, luego aplicas con animation.",
        tip: "Puedes combinar múltiples propiedades en la shorthand animation.",
        codeSnippet: `@keyframes slide {
    from { left: 0; }
    to { left: 100px; }
}
.elemento {
    animation-name: slide;
    animation-duration: 2s;
}`
    },
    {
        id: "q83",
        type: "mc",
        prompt: "¿Qué tipo de input HTML crea un control deslizante?",
        options: ["<input type='slider'>", "<input type='range'>", "<input type='scroll'>", "<input type='drag'>"],
        correctIndex: 1,
        points: 10,
        explanation: "input type='range' crea un control deslizante.",
        tip: "Usa min, max y step para controlar los valores del slider.",
        codeSnippet: `<input type="range" min="0" max="100" step="5" value="50">`
    },
    {
        id: "q84",
        type: "fill",
        prompt: "¿Qué propiedad CSS hace que el texto esté en mayúsculas?",
        answer: "text-transform: uppercase",
        points: 10,
        explanation: "text-transform: uppercase convierte el texto a mayúsculas.",
        tip: "También existe lowercase y capitalize.",
        codeSnippet: `text-transform: uppercase;  /* MAYÚSCULAS */
text-transform: lowercase;  /* minúsculas */
text-transform: capitalize; /* Primera Letra Mayúscula */`
    },
    {
        id: "q85",
        type: "mc",
        prompt: "¿Qué etiqueta HTML5 representa una fecha/hora?",
        options: ["<date>", "<time>", "<datetime>", "<timestamp>"],
        correctIndex: 1,
        points: 10,
        explanation: "<time> representa fechas y horas de forma semántica.",
        tip: "Usa el atributo datetime para especificar el formato máquina.",
        codeSnippet: `<time datetime="2024-03-15T10:30">
    15 de marzo a las 10:30
</time>`
    },
    {
        id: "q86",
        type: "fill",
        prompt: "¿Qué propiedad CSS controla el espacio entre palabras?",
        answer: "word-spacing",
        points: 10,
        explanation: "word-spacing ajusta el espacio entre palabras.",
        tip: "Diferente de letter-spacing que ajusta entre letras.",
        codeSnippet: `word-spacing: 5px;    /* Más espacio entre palabras */
word-spacing: -2px;   /* Menos espacio entre palabras */`
    },
    {
        id: "q87",
        type: "mc",
        prompt: "¿Qué método se usa para incluir JavaScript externo?",
        options: ["<script href=''>", "<script src=''>", "<js src=''>", "<javascript src=''>"],
        correctIndex: 1,
        points: 10,
        explanation: "<script src=''> es la forma de incluir JavaScript externo.",
        tip: "Coloca scripts al final del body para mejor rendimiento.",
        codeSnippet: `<script src="script.js"></script>
<!-- O con atributos modernos: -->
<script src="script.js" defer></script>`
    },
    {
        id: "q88",
        type: "order",
        prompt: "Ordena los valores de display de más a menos espacio ocupado:",
        items: ["inline", "none", "block", "inline-block"],
        correctOrder: ["block", "inline-block", "inline", "none"],
        points: 15,
        explanation: "block ocupa toda la línea, none no ocupa espacio.",
        tip: "display afecta cómo se comporta el elemento en el flujo del documento.",
        codeSnippet: `display: block;        /* Línea completa */
display: inline-block; /* Tamaño propio */
display: inline;       /* En línea */
display: none;         /* Sin espacio */`
    },
    {
        id: "q89",
        type: "mc",
        prompt: "¿Qué propiedad CSS define el tamaño de fuente?",
        options: ["text-size", "font-size", "size", "font-height"],
        correctIndex: 1,
        points: 10,
        explanation: "font-size controla el tamaño del texto.",
        tip: "Usa rem para tamaños escalables y accesibles.",
        codeSnippet: `font-size: 16px;   /* Tamaño fijo */
font-size: 1.2rem; /* Relativo al root */
font-size: 120%;   /* Relativo al padre */`
    },
    {
        id: "q90",
        type: "fill",
        prompt: "¿Qué etiqueta HTML crea una línea horizontal?",
        answer: "<hr>",
        points: 10,
        explanation: "<hr> crea una línea horizontal (horizontal rule).",
        tip: "<hr> es una etiqueta vacía, no necesita cierre.",
        codeSnippet: `<p>Primer párrafo</p>
<hr>
<p>Segundo párrafo</p>`
    },
    {
        id: "q91",
        type: "mc",
        prompt: "¿Qué propiedad CSS controla la altura de línea base?",
        options: ["baseline", "vertical-align", "line-base", "align-baseline"],
        correctIndex: 1,
        points: 10,
        explanation: "vertical-align controla la alineación vertical inline.",
        tip: "vertical-align solo funciona en elementos inline o table-cell.",
        codeSnippet: `vertical-align: baseline; /* Por defecto */
vertical-align: middle;   /* Centro vertical */
vertical-align: top;      /* Arriba */`
    },
    {
        id: "q92",
        type: "fill",
        prompt: "¿Qué atributo HTML especifica el destino de un formulario?",
        answer: "action",
        points: 10,
        explanation: "El atributo action especifica dónde enviar los datos del formulario.",
        tip: "Si no hay action, el formulario se envía a la misma página.",
        codeSnippet: `<form action="/procesar" method="POST">
    <!-- campos del formulario -->
</form>`
    },
    {
        id: "q93",
        type: "mc",
        prompt: "¿Qué pseudo-elemento añade contenido antes de un elemento?",
        options: ["::before", "::pre", "::start", "::prepend"],
        correctIndex: 0,
        points: 10,
        explanation: "::before inserta contenido antes del contenido del elemento.",
        tip: "Requiere la propiedad content para funcionar.",
        codeSnippet: `.icono::before {
    content: "→";
    margin-right: 5px;
}`
    },
    {
        id: "q94",
        type: "order",
        prompt: "Ordena las etiquetas de definición HTML:",
        items: ["<dd>", "<dl>", "<dt>", "</dl>"],
        correctOrder: ["<dl>", "<dt>", "<dd>", "</dl>"],
        points: 15,
        explanation: "dl (lista), dt (término), dd (definición).",
        tip: "Útil para glosarios, FAQs o pares término-definición.",
        codeSnippet: `<dl>
    <dt>HTML</dt>
    <dd>HyperText Markup Language</dd>
    <dt>CSS</dt>
    <dd>Cascading Style Sheets</dd>
</dl>`
    },
    {
        id: "q95",
        type: "mc",
        prompt: "¿Qué propiedad CSS previene el salto de línea?",
        options: ["no-wrap", "white-space: nowrap", "text-wrap: none", "line-break: none"],
        correctIndex: 1,
        points: 10,
        explanation: "white-space: nowrap previene que el texto salte de línea.",
        tip: "Útil para mantener texto en una sola línea.",
        codeSnippet: `white-space: nowrap;  /* No salto de línea */
white-space: normal;  /* Comportamiento normal */
white-space: pre;     /* Como <pre> */`
    }

];