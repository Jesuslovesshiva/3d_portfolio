import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  xalli1,
  xalli2,
  xalli3,
  xalli4,
  xalli5,
  xalli6,
  xalli_cover,
  teocalli_cover,
  teocalli1,
  teocalli2,
  armspeed,
} from "../assets";

export const getTranslatedExperiences = (language) => {
  const experiences = {
    en: [
      {
        title: "Senior Web Developer",
        company_name: "Würth Group",
        icon: starbucks,
        iconBg: "#fff",
        date: "May 2023 - Present",
        points: [
          "Working on complex E-Commerce solutions for one of Europe's biggest B2B suppliers. It's pretty intense - we serve thousands of customers every day.",
          "Built a recommendation engine from scratch that actually works well. It watches what customers do and suggests products they might need, pulling data from multiple APIs.",
          "Set up some solid system integrations with Azure Logic Apps to connect our SAP systems. Cut down manual work by about 80% and now Excel reports just generate themselves.",
          "Created order tracking that actually tells customers where their stuff is. Worked closely with the logistics folks and SAP team - customers are much happier now.",
          "Built an analytics platform that tracks everything - logins, what people put in their cart, purchases. Helps us understand how people use the site and improve conversion rates.",
        ],
      },
      {
        title: "Self-taught Web Development",
        company_name: "Harvard CS50x, Udemy, FreeCodeCamp",
        icon: shopify,
        iconBg: "#fff",
        date: "2017 - 2022",
        points: [
          "Got really into programming and decided to teach myself. Did Harvard's CS50x course along with tons of stuff on Udemy and FreeCodeCamp.",
          "These courses gave me a solid foundation in programming languages and software development. Learned all the essential skills you need in the industry.",
          "The projects you'll see below show off some advanced techniques I picked up - data validation, error handling, and making things look good too.",
        ],
      },
      {
        title: "Graphic design",
        company_name: "Reiterer-Grafik / Verlag Ueberreuter",
        icon: tesla,
        iconBg: "#fff",
        date: "2011 - 2016",
        points: [
          "Worked as a graphic designer for 6 years. Learned a ton about visual design and got really good at it.",
          "Spent most of my time creating visual concepts, designing layouts, and making both digital and print materials that actually looked professional.",
          "This gave me a solid foundation in design thinking and how to create visuals that actually work for different purposes.",
        ],
      },
    ],
    de: [
      {
        title: "Senior Web Entwickler",
        company_name: "Würth Group",
        icon: starbucks,
        iconBg: "#fff",
        date: "Mai 2023 - Heute",
        points: [
          "Arbeite an komplexen E-Commerce-Lösungen für einen der größten B2B-Anbieter Europas. Ziemlich intensiv - wir bedienen täglich Tausende von Kunden.",
          "Habe eine Empfehlungs-Engine von Grund auf gebaut, die richtig gut funktioniert. Schaut was Kunden machen und schlägt Produkte vor, die sie brauchen könnten, mit Daten aus mehreren APIs.",
          "Solide Systemintegrationen mit Azure Logic Apps aufgesetzt, um unsere SAP-Systeme zu verbinden. Manuelle Arbeit um etwa 80% reduziert und Excel-Berichte generieren sich jetzt von selbst.",
          "Bestellverfolgung erstellt, die Kunden tatsächlich sagt, wo ihr Zeug ist. Eng mit der Logistik und dem SAP-Team zusammengearbeitet - Kunden sind viel zufriedener jetzt.",
          "Analytics-Plattform gebaut, die alles trackt - Logins, was Leute in den Warenkorb legen, Käufe. Hilft uns zu verstehen, wie Leute die Seite nutzen und Conversion-Raten zu verbessern.",
        ],
      },
      {
        title: "Autodidaktische Web-Entwicklung",
        company_name: "Harvard CS50x, Udemy, FreeCodeCamp",
        icon: shopify,
        iconBg: "#fff",
        date: "2017 - 2022",
        points: [
          "Hab mich richtig ins Programmieren reingehängt und beschlossen, es mir selbst beizubringen. Harvard's CS50x Kurs gemacht plus massig Zeug auf Udemy und FreeCodeCamp.",
          "Diese Kurse gaben mir eine solide Grundlage in Programmiersprachen und Softwareentwicklung. Alle wichtigen Skills gelernt, die man in der Branche braucht.",
          "Die Projekte unten zeigen fortgeschrittene Techniken, die ich drauf hab - Datenvalidierung, Fehlerbehandlung und dass es auch gut aussieht.",
        ],
      },
      {
        title: "Grafik Design",
        company_name: "Reiterer-Grafik / Verlag Ueberreuter",
        icon: tesla,
        iconBg: "#fff",
        date: "2011 - 2016",
        points: [
          "6 Jahre als Grafikdesigner gearbeitet. Hab eine Menge über visuelles Design gelernt und bin richtig gut darin geworden.",
          "Meiste Zeit damit verbracht, visuelle Konzepte zu erstellen, Layouts zu designen und digitale sowie Print-Materialien zu machen, die professionell aussehen.",
          "Das gab mir eine solide Grundlage im Design-Denken und wie man Visuals erstellt, die für verschiedene Zwecke funktionieren.",
        ],
      },
    ]
  };

  return experiences[language] || experiences.en;
};

export const getTranslatedProjects = (language) => {
  const projects = {
    en: [
      {
        id: "xalli",
        name: "Xalli",
        subtitle: "Rogue-like Deckbuilder Game",
        description: "My biggest solo project - a complete rogue-like deckbuilder game where I did everything myself: **code**, **graphics**, **animations**, **sound**, **UI/UX**, and **marketing**. 600+ hours of pure dedication.",
        longDescription: "This was **hard work**. Every pixel, every line of code, every sound effect - all me. I designed the cards, illustrated the characters, coded the game logic, created the animations, and even handled the marketing. Built with Flutter because I wanted it to run everywhere. The AI enemies actually think, the combat feels satisfying, and the procedural maps keep it interesting. This project taught me that **solo development** means wearing every hat - designer, developer, artist, sound engineer, and marketer.",
        coverImage: xalli_cover,
        screenshots: [xalli1, xalli2, xalli3, xalli4, xalli5, xalli6],
        tags: [
          { name: "Flutter", color: "blue-text-gradient" },
          { name: "Dart", color: "green-text-gradient" },
          { name: "Game Development", color: "pink-text-gradient" },
          { name: "Mobile", color: "orange-text-gradient" }
        ],
        technologies: ["Flutter", "Dart", "Custom Animations", "Game Logic", "Solo Development"],
        features: ["100% Solo Development", "Custom Art & Graphics", "Smart AI Enemies", "Procedural Maps", "Original Sound Design", "Cross-platform"],
        source_code_link: "https://github.com/jesuslovesshiva",
        live_demo: null,
        year: "2024-Now",
        duration: "600+ hours"
      },
      {
        id: "teocalli",
        name: "Teocalli",
        subtitle: "Maps with Meaning",
        description: "A clever web app that brings history to life. Enter any year, and watch as **historical events** appear on a world map with flags marking where they happened.",
        longDescription: "Here's how it works: You type in a year (like 1945), my app fetches the Wikipedia page for that year, **extracts all the cities and countries** mentioned, converts them to coordinates using geocoding APIs, **stores them in a database**, and drops flags on a map. Click a flag and read about what happened there that year. The whole process - from text parsing to coordinate conversion to map visualization - happens seamlessly.",
        coverImage: teocalli_cover,
        screenshots: [teocalli1, teocalli2],
        tags: [
          { name: "Next.js", color: "blue-text-gradient" },
          { name: "Flask", color: "green-text-gradient" },
          { name: "Geocoding API", color: "pink-text-gradient" },
          { name: "Web App", color: "orange-text-gradient" }
        ],
        technologies: ["Next.js", "Flask", "Wikipedia API", "Geocoding", "Database Storage"],
        features: ["Text Parsing", "Coordinate Conversion", "Interactive Maps", "Historical Timeline", "Flag Visualization", "Database Caching"],
        source_code_link: "https://github.com/jesuslovesshiva",
        live_demo: "https://teocalli.netlify.app/",
        year: "2023",
        duration: "200+ hours"
      },
      {
        id: "armspeed",
        name: "ArmSpeed",
        subtitle: "Performance Analytics Platform",
        description: "A clean dashboard for tracking performance metrics. Real-time charts, data visualization, and system monitoring made simple.",
        longDescription: "Sometimes you need to **see your data clearly**. ArmSpeed does exactly that - takes complex performance metrics and presents them in clean, understandable charts. Real-time monitoring, custom dashboards, and the kind of data visualization that actually helps you make decisions. Built for developers who want insights, not information overload.",
        coverImage: armspeed,
        screenshots: [],
        tags: [
          { name: "Analytics", color: "blue-text-gradient" },
          { name: "Performance", color: "green-text-gradient" },
          { name: "Dashboard", color: "pink-text-gradient" },
          { name: "Monitoring", color: "orange-text-gradient" }
        ],
        technologies: ["JavaScript", "Chart.js", "Real-time Data", "Dashboard UI", "Performance APIs"],
        features: ["Live Monitoring", "Custom Dashboards", "Clean Charts", "Export Reports", "Alert System", "Mobile Responsive"],
        source_code_link: "https://github.com/jesuslovesshiva",
        live_demo: null,
        year: "2025",
        duration: "150+ hours"
      }
    ],
    de: [
      {
        id: "xalli",
        name: "Xalli",
        subtitle: "Rogue-like Deckbuilder Spiel",
        description: "Mein größtes Solo-Projekt - ein komplettes Rogue-like Deckbuilder wo ich **alles selbst** gemacht habe: **Code**, **Grafiken**, **Animationen**, **Sound**, **UI/UX** und **Marketing**. 600+ Stunden pure Leidenschaft.",
        longDescription: "Das war **harte Arbeit**. Jeder Pixel, jede Codezeile, jeder Soundeffekt - alles von mir. Ich habe die Karten designt, Charaktere illustriert, die Spiellogik programmiert, Animationen erstellt und sogar das Marketing übernommen. Mit Flutter gebaut, damit es überall läuft. Die KI-Gegner denken wirklich mit, der Kampf fühlt sich gut an, und die prozeduralen Karten bleiben interessant. Dieses Projekt lehrte mich, dass **Solo-Entwicklung** bedeutet, alle Rollen zu übernehmen - Designer, Entwickler, Künstler, Sound-Engineer und Marketer.",
        coverImage: xalli_cover,
        screenshots: [xalli1, xalli2, xalli3, xalli4, xalli5, xalli6],
        tags: [
          { name: "Flutter", color: "blue-text-gradient" },
          { name: "Dart", color: "green-text-gradient" },
          { name: "Spielentwicklung", color: "pink-text-gradient" },
          { name: "Mobile", color: "orange-text-gradient" }
        ],
        technologies: ["Flutter", "Dart", "Custom Animationen", "Spiel-Logik", "Solo-Entwicklung"],
        features: ["100% Solo-Entwicklung", "Eigene Grafiken", "Smarte KI-Gegner", "Prozedurale Karten", "Original Sound Design", "Plattformübergreifend"],
        source_code_link: "https://github.com/jesuslovesshiva",
        live_demo: null,
        year: "2024-Jetzt",
        duration: "600+ Stunden"
      },
      {
        id: "teocalli",
        name: "Teocalli",
        subtitle: "Karten mit Bedeutung",
        description: "Eine clevere Web-App, die Geschichte zum Leben erweckt. Gib ein beliebiges Jahr ein und sieh zu, wie **historische Ereignisse** auf einer Weltkarte mit Fahnen erscheinen.",
        longDescription: "So funktioniert es: Du gibst ein Jahr ein (wie 1945), meine App holt die Wikipedia-Seite für dieses Jahr, **extrahiert alle erwähnten Städte und Länder**, wandelt sie mit Geocoding-APIs in Koordinaten um, **speichert sie in einer Datenbank** und setzt Fahnen auf eine Karte. Klick auf eine Fahne und lies, was dort in dem Jahr passiert ist. Der ganze Prozess - von der Textanalyse über die Koordinatenumwandlung bis zur Kartenvisualisierung - läuft nahtlos ab.",
        coverImage: teocalli_cover,
        screenshots: [teocalli1, teocalli2],
        tags: [
          { name: "Next.js", color: "blue-text-gradient" },
          { name: "Flask", color: "green-text-gradient" },
          { name: "Geocoding API", color: "pink-text-gradient" },
          { name: "Web App", color: "orange-text-gradient" }
        ],
        technologies: ["Next.js", "Flask", "Wikipedia API", "Geocoding", "Datenbank-Speicherung"],
        features: ["Text-Parsing", "Koordinaten-Umwandlung", "Interaktive Karten", "Historische Zeitleiste", "Fahnen-Visualisierung", "Datenbank-Caching"],
        source_code_link: "https://github.com/jesuslovesshiva",
        live_demo: "https://teocalli.netlify.app/",
        year: "2023",
        duration: "200+ Stunden"
      },
      {
        id: "armspeed",
        name: "ArmSpeed",
        subtitle: "Performance Analytics Plattform",
        description: "Ein sauberes Dashboard für Performance-Metriken. Echtzeit-Charts, Datenvisualisierung und Systemüberwachung - einfach gemacht.",
        longDescription: "Manchmal muss man **seine Daten klar sehen**. ArmSpeed macht genau das - nimmt komplexe Performance-Metriken und präsentiert sie in sauberen, verständlichen Charts. Echtzeit-Monitoring, individuelle Dashboards und die Art von Datenvisualisierung, die tatsächlich bei Entscheidungen hilft. Gebaut für Entwickler, die Erkenntnisse wollen, nicht Informationsüberflutung.",
        coverImage: armspeed,
        screenshots: [],
        tags: [
          { name: "Analytics", color: "blue-text-gradient" },
          { name: "Performance", color: "green-text-gradient" },
          { name: "Dashboard", color: "pink-text-gradient" },
          { name: "Monitoring", color: "orange-text-gradient" }
        ],
        technologies: ["JavaScript", "Chart.js", "Echtzeit-Daten", "Dashboard UI", "Performance APIs"],
        features: ["Live-Monitoring", "Custom Dashboards", "Saubere Charts", "Export-Berichte", "Alert-System", "Mobile Responsive"],
        source_code_link: "https://github.com/jesuslovesshiva",
        live_demo: null,
        year: "2025",
        duration: "150+ Stunden"
      }
    ]
  };

  return projects[language] || projects.en;
};