
const currentUrl = window.location.href;
const siteUrl = "https://julianvillamayor.github.io";
let updatedUrl = currentUrl.replace("https://julianvillamayor.github.io", "");
if (currentUrl.length == updatedUrl.length && currentUrl.startsWith("http://127.0.0.1")) {
  const otherSiteUrl = siteUrl.replace("localhost", "127.0.0.1");
  updatedUrl = currentUrl.replace(otherSiteUrl + "", "");
}
if ("en".length > 0) {
  updatedUrl = updatedUrl.replace("/en", "");
}
// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation menu",
    handler: () => {
      window.location.href = "/en/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "Research and software projects.",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/en/projects/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Publications in reverse chronological order.",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/en/publications/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "ideas, notes and things I am learning",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/en/blog/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Courses I teach and class materials.",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/en/teaching/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Curriculum vitae. A PDF version can be downloaded with the button on the right.",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/en/cv/";
          },
        },{id: "post-math-and-interactive-widgets",
        
          title: "math and interactive widgets",
        
        description: "Example post with equations, a custom interactive plot, plotly and diagrams.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/en/blog/2026/matematicas-y-widgets/";
          
        },
      },{id: "post-welcome",
        
          title: "welcome",
        
        description: "First blog post.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/en/blog/2026/bienvenida/";
          
        },
      },{id: "courses-probability-and-statistics",
          title: 'Probability and Statistics',
          description: "Introductory undergraduate course (example, replace).",
          section: "",handler: () => {
              window.location.href = "/en/teaching/probabilidad/";
            },},{id: "courses-probability-spaces",
          title: 'Probability spaces',
          description: "Random experiments, events and Kolmogorov&#39;s axioms.",
          section: "",handler: () => {
              window.location.href = "/en/teaching/probabilidad/01-introduccion/";
            },},{id: "courses-the-normal-distribution",
          title: 'The normal distribution',
          description: "Density, parameters and standardization.",
          section: "",handler: () => {
              window.location.href = "/en/teaching/probabilidad/02-distribucion-normal/";
            },},{id: "news-my-personal-page-is-live-sparkles",
          title: 'My personal page is live! :sparkles:',
          description: "",
          section: "News",},{id: "projects-thesis-project",
          title: 'thesis project',
          description: "Main research line of my PhD (edit me).",
          section: "Projects",handler: () => {
              window.location.href = "/en/projects/1_research/";
            },},{id: "projects-software-tool",
          title: 'software tool',
          description: "A library or tool built during my research (edit me).",
          section: "Projects",handler: () => {
              window.location.href = "/en/projects/2_software/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/en//assets/pdf/[LANG]/cv.pdf", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/julianvillamayor", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
          id: 'lang-es',
          title: 'es',
          section: 'Languages',
          handler: () => {
            window.location.href = "" + updatedUrl;
          },
        },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
