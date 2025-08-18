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
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "work",
      title: "Work",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];
  
  const services = [
      {
        title: "Full-Stack Development",
        icon: web,
      },
      {
        title: "ERP & Azure Integration", 
        icon: backend,
      },
      {
        title: "Cloud Architecture",
        icon: mobile,
      },
      {
        title: "API Development",
        icon: creator,
      },
    ];
  
  const technologies = [
    {
      name: "HTML 5",
      icon: html,
    },
    {
      name: "CSS 3",
      icon: css,
    },
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "TypeScript",
      icon: typescript,
    },
    {
      name: "React JS",
      icon: reactjs,
    },
    // {
    //   name: "Redux Toolkit",
    //   icon: redux,
    // },
    {
      name: "Tailwind CSS",
      icon: tailwind,
    },
    {
      name: "Node JS",
      icon: nodejs,
    },
     {
       name: "MongoDB",
      icon: mongodb,
     },
    {
      name: "Three JS",
      icon: threejs,
    },
    {
      name: "git",
      icon: git,
    },
     {
       name: "figma",
       icon: figma,
     },
    {
      name: "docker",
      icon: docker,
    },
  ];
  const experiences = [
    {
      title: "Senior Web Developer",
      company_name: "Würth Group",
      icon: starbucks, // Du kannst hier später das Würth-Logo verwenden
      iconBg: "#fff",
      date: "May 2023 - Present",
      points: [
        "Developed and maintained complex E-Commerce solutions for one of Europe's leading B2B suppliers, serving thousands of customers daily.",
        "Built a sophisticated recommendation engine from scratch, featuring personalized product suggestions based on customer behavior and purchase history with multi-API integration.",
        "Implemented enterprise-level system integrations using Azure Logic Apps to connect SAP systems, resulting in 80% reduction of manual processes and automated Excel reporting.",
        "Created advanced order tracking systems in collaboration with logistics teams and SAP developers, providing real-time package timelines and improving customer satisfaction.",
        "Developed comprehensive analytics platform with full event tracking implementation (login, cart, purchase) for user journey analysis and conversion rate optimization.",
      ],
    },
    {
      title: "Graphic design",
      company_name: "Reiterer-Grafik / Verlag Ueberreuter",
      icon: tesla, // Geändert, damit Würth das Starbucks-Icon bekommt
      iconBg: "#fff",
      date: "2011 - 2016",
      points: [
        "Worked as an employee for a graphic designer for a period of 6 years, during which I gained extensive experience and knowledge in the field of graphic design.",
        "Throughout that time, I was able to develop my skills in creating visual concepts, designing layouts, and producing digital and print materials.",
        "This experience has provided me with a strong foundation in graphic design and the ability to create impactful designs for a variety of purposes.",
      ],
    },
    {
      title: "Self-taught Web Development",
      company_name: "Harvard CS50x, Udemy, FreeCodeCamp",
      icon: shopify, // Geändert für bessere Verteilung
      iconBg: "#fff",
      date: "2017 - 2022",
      points: [
        "Self-motivated individual with a passion for programming and technology. Took the initiative to complete various courses at Harvard in computer science, as well as other online courses.",
        "These courses provided me with a strong foundation in programming languages, software development, and other essential skills required in the industry.",
        "The projects below showcase advanced programming techniques, such as data validation and error handling, as well as appealing visuals.",
      ],
    },
  ];
  
  const testimonials = [
    {
      testimonial:
        "Daniel's recommendation engine transformed our customer experience completely. The personalized product suggestions increased our conversion rate by 35%.",
      name: "Sarah Wöhrer",
      designation: "E-Commerce Manager",
      company: "RetailTech Solutions",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      testimonial:
        "The Azure Logic Apps integration Daniel built saved us 20 hours per week. Our SAP inventory data is now automated and always up-to-date.",
      name: "Markus Weber",
      designation: "E-Procurement Specialist",
      company: "Enterprise Solutions GmbH",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
      testimonial:
        "Daniel's real-time order tracking system gave us complete visibility into our supply chain. Our customers love the transparency and our support tickets dropped by 60%.",
      name: "Jennifer Chen",
      designation: "Operations Director",
      company: "LogisticsPro",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
  ];
  
  
  const projects = [
    {
      id: "xalli",
      name: "Xalli",
      subtitle: "Rogue-like Deckbuilder Game",
      description: "A comprehensive rogue-like deckbuilding game built with Flutter, featuring complex combat mechanics, strategic card gameplay, and procedural map generation. Includes enemy AI, status effects, event system, and cross-platform deployment. Over 600 hours of development with custom animations and game logic.",
      longDescription: "Xalli represents my most ambitious project to date - a full-fledged rogue-like deckbuilding game that combines strategic card gameplay with engaging combat mechanics. Built entirely in Flutter using Dart, this game features procedurally generated maps, intelligent enemy AI, complex status effect systems, and a rich event-driven narrative. The project showcases advanced game development techniques including state management, animation systems, and cross-platform deployment strategies.",
      coverImage: xalli_cover,
      screenshots: [xalli1, xalli2, xalli3, xalli4, xalli5, xalli6],
      tags: [
        { name: "Flutter", color: "blue-text-gradient" },
        { name: "Dart", color: "green-text-gradient" },
        { name: "Game Development", color: "pink-text-gradient" },
        { name: "Mobile", color: "orange-text-gradient" }
      ],
      technologies: ["Flutter", "Dart", "State Management", "Animation Systems", "Cross-platform"],
      features: ["Strategic Card Gameplay", "Procedural Map Generation", "Enemy AI System", "Status Effects", "Event-driven Narrative", "Cross-platform Support"],
      source_code_link: "https://github.com/jesuslovesshiva/xalli",
      live_demo: null,
      year: "2023-2024",
      duration: "600+ hours"
    },
    {
      id: "teocalli",
      name: "Teocalli",
      subtitle: "Maps with Meaning",
      description: "Innovative geospatial web application providing enriched geographical and historical context using advanced geocoding technologies. Features real-time Wikipedia integration, responsive design, and seamless location intelligence with narrative significance.",
      longDescription: "Teocalli is a sophisticated geospatial web application that transforms simple location searches into rich, contextual experiences. By leveraging advanced geocoding APIs and real-time Wikipedia integration, the platform provides users with meaningful historical and cultural context for any location worldwide. The application features a clean, responsive design built with Next.js and Flask, offering seamless location intelligence that goes beyond simple mapping.",
      coverImage: teocalli_cover,
      screenshots: [teocalli1, teocalli2],
      tags: [
        { name: "Next.js", color: "blue-text-gradient" },
        { name: "Flask", color: "green-text-gradient" },
        { name: "Geocoding API", color: "pink-text-gradient" },
        { name: "Web App", color: "orange-text-gradient" }
      ],
      technologies: ["Next.js", "Flask", "Python", "Geocoding APIs", "Wikipedia API", "Responsive Design"],
      features: ["Advanced Geocoding", "Wikipedia Integration", "Location Intelligence", "Responsive Design", "Real-time Data", "Historical Context"],
      source_code_link: "https://teocalli.netlify.app/",
      live_demo: "https://teocalli.netlify.app/",
      year: "2023",
      duration: "200+ hours"
    },
    {
      id: "armspeed",
      name: "ArmSpeed",
      subtitle: "Performance Analytics Platform",
      description: "A comprehensive performance analytics and tracking platform designed to monitor and optimize system performance metrics. Features real-time data visualization, detailed analytics dashboards, and advanced reporting capabilities.",
      longDescription: "ArmSpeed is a robust performance analytics platform that provides comprehensive insights into system performance and optimization opportunities. The platform features advanced data visualization, real-time monitoring capabilities, and detailed analytics dashboards that help identify bottlenecks and performance issues. Built with modern web technologies, it offers an intuitive interface for tracking key performance indicators and generating actionable insights.",
      coverImage: armspeed,
      screenshots: [],
      tags: [
        { name: "Analytics", color: "blue-text-gradient" },
        { name: "Performance", color: "green-text-gradient" },
        { name: "Dashboard", color: "pink-text-gradient" },
        { name: "Monitoring", color: "orange-text-gradient" }
      ],
      technologies: ["JavaScript", "Data Visualization", "Real-time Analytics", "Dashboard Design", "Performance Monitoring"],
      features: ["Real-time Monitoring", "Performance Analytics", "Data Visualization", "Advanced Reporting", "System Optimization", "KPI Tracking"],
      source_code_link: "#",
      live_demo: null,
      year: "2023",
      duration: "150+ hours"
    }
  ];
  
  // Legacy - now integrated into projects structure
  // const privateProjectShots = [xalli1, xalli2, xalli3, xalli4, xalli5, xalli6];
  
  export { services, technologies, experiences, testimonials, projects };
  