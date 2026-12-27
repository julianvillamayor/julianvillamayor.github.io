
const currentUrl = window.location.href;
const siteUrl = "https://julianvillamayor.github.io";
let updatedUrl = currentUrl.replace("https://julianvillamayor.github.io", "");
if (currentUrl.length == updatedUrl.length && currentUrl.startsWith("http://127.0.0.1")) {
  const otherSiteUrl = siteUrl.replace("localhost", "127.0.0.1");
  updatedUrl = currentUrl.replace(otherSiteUrl + "", "");
}
if ("".length > 0) {
  updatedUrl = updatedUrl.replace("/", "");
}
// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-sobre-mí",
    title: "sobre mí",
    section: "Menú de navegación",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-proyectos",
          title: "proyectos",
          description: "Proyectos de investigación y desarrollo de software.",
          section: "Menú de navegación",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publicaciones",
          title: "publicaciones",
          description: "Publicaciones en orden cronológico inverso.",
          section: "Menú de navegación",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "ideas, notas y cosas que voy aprendiendo",
          section: "Menú de navegación",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-docencia",
          title: "docencia",
          description: "Cursos que dicto y materiales de clase.",
          section: "Menú de navegación",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Currículum vitae. Puedes descargar la versión en PDF con el botón de la derecha.",
          section: "Menú de navegación",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-matemáticas-y-widgets-interactivos",
        
          title: "matemáticas y widgets interactivos",
        
        description: "Ejemplo de entrada con ecuaciones, un gráfico interactivo propio, plotly y diagramas.",
        section: "Entradas",
        handler: () => {
          
            window.location.href = "/blog/2026/matematicas-y-widgets/";
          
        },
      },{id: "post-bienvenida",
        
          title: "bienvenida",
        
        description: "Primera entrada del blog.",
        section: "Entradas",
        handler: () => {
          
            window.location.href = "/blog/2026/bienvenida/";
          
        },
      },{id: "courses-probabilidad-y-estadística",
          title: 'Probabilidad y Estadística',
          description: "Curso introductorio de grado (ejemplo, reemplazar).",
          section: "",handler: () => {
              window.location.href = "/teaching/probabilidad/";
            },},{id: "courses-espacios-de-probabilidad",
          title: 'Espacios de probabilidad',
          description: "Experimentos aleatorios, eventos y axiomas de Kolmogorov.",
          section: "",handler: () => {
              window.location.href = "/teaching/probabilidad/01-introduccion/";
            },},{id: "courses-la-distribución-normal",
          title: 'La distribución normal',
          description: "Densidad, parámetros y estandarización.",
          section: "",handler: () => {
              window.location.href = "/teaching/probabilidad/02-distribucion-normal/";
            },},{id: "news-estrené-mi-página-personal-sparkles",
          title: '¡Estrené mi página personal! :sparkles:',
          description: "",
          section: "Novedades",},{id: "projects-proyecto-de-tesis",
          title: 'proyecto de tesis',
          description: "Línea principal de investigación del doctorado (completar).",
          section: "Proyectos",handler: () => {
              window.location.href = "/projects/1_research/";
            },},{id: "projects-herramienta-de-software",
          title: 'herramienta de software',
          description: "Biblioteca o herramienta desarrollada durante la investigación (completar).",
          section: "Proyectos",handler: () => {
              window.location.href = "/projects/2_software/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Redes',
        handler: () => {
          window.open("/assets/pdf/es//assets/pdf/[LANG]/cv.pdf", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Redes',
        handler: () => {
          window.open("https://github.com/julianvillamayor", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Redes',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
          id: 'lang-en',
          title: 'en',
          section: 'Idiomas',
          handler: () => {
            window.location.href = "/en" + updatedUrl;
          },
        },{
      id: 'light-theme',
      title: 'Cambiar a tema claro',
      description: 'Cambiar el tema del sitio a claro',
      section: 'Tema',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Cambiar a tema oscuro',
      description: 'Cambiar el tema del sitio a oscuro',
      section: 'Tema',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Usar tema del sistema',
      description: 'Usar el tema predeterminado del sistema',
      section: 'Tema',
      handler: () => {
        setThemeSetting("system");
      },
    },];
