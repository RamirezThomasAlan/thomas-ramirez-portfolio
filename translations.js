const translations = {
  en: {
    nav: {
      about: "Profile",
      experience: "Trajectory",
      projects: "Projects",
      skills: "Stack",
      contact: "Contact",
      downloadCv: "Curriculum"
    },
    hero: {
      badge: "Full Stack Developer & AI Strategist",
      title: "Building fast, scalable digital products with <span class='text-secondary dark:text-neutral-400'>business impact</span>.",
      description: "From product idea to production-ready experience. Focused on React, modern frontend architecture, technical SEO, and conversion optimization.",
      ctaWork: "Let's work together",
      ctaCv: "Curriculum Vitae",
      metrics: [
        { label: "EXPERIENCE", value: "2+ Years" },
        { label: "AVAILABILITY", value: "Remote US / Global" },
        { label: "METHODOLOGY", value: "Full Cycle" },
        { label: "CORE FOCUS", value: "SEO & Perf" }
      ]
    },
    about: {
      badge: "Technical Vision",
      heading: "Software Engineering with a Product-Driven Strategic Perspective.",
      p1: "My approach merges architectural rigor with a product-owner mindset. I design and build highly scalable solutions that optimize Time-to-Market and maximize the business impact of technical decisions.",
      p2: "By leveraging AI-assisted development workflows and advanced engineering frameworks, I securely accelerate release cycles while maintaining code safety and technical excellence.",
      aiTitle: "AI-Driven Workflows",
      aiDesc: "Integration of advanced generative tools within the development pipeline, shortening delivery times and enhancing code maintainability without compromising stability.",
      impactTitle: "Impact & Performance Engineering",
      impactDesc: "Rigid Core Web Vitals optimization, automated performance audits, and decoupled architectures that lower server overhead and increase overall conversion rates."
    },
    experience: {
      badge: "Trajectory",
      heading: "Professional Experience",
      description: "Proven track record designing and optimizing production systems. Focused on software engineering, speed delivery, and technical SEO metrics.",
      items: [
        {
          period: "December 2025 — Present",
          company: "Lûxen Frame",
          role: "FullStack Developer (Freelance)",
          description: "Architected and implemented from the infrastructure up a production digital invitations platform with regional scope using React.js, WordPress, Elementor Pro, and Astra. Built a mobile-first conversion funnel via WhatsApp, boosting conversion rate by 35%. Optimized performance pipelines to achieve load times under 3s and optimal Core Web Vitals via lazy loading and advanced caching. Designed a scalable architecture prepared for catalog expansions without structural refactoring, reducing future dev times by 40% while integrating Yoast SEO from day one.",
          tags: ["+35% Conversion", "< 3s Load Time", "React.js", "Scalable Architecture"]
        },
        {
          period: "April 2025 — March 2026",
          company: "Subterranea Films S.R.L",
          role: "FullStack Developer",
          description: "Developed and deployed the complete web ecosystem for 'The Eternal White' using React.js, WordPress, and Elementor Pro. Achieved a 40% increase in registration rates through segmented forms for media and influencers. Optimized media assets with compression, lazy loading, and advanced caching, reducing load times by 30%. Implemented English/Spanish localization using Weglot. Successfully delivered the project on time, passing the final QA verification with zero remarks.",
          tags: ["React.js", "+40% Registrations", "-30% Load Time", "Weglot I18n"]
        },
        {
          period: "February 2024 — March 2025",
          company: "Epirco Group",
          role: "FullStack Developer (Remote US)",
          description: "Developed mobile-first responsive interfaces using React.js, WordPress, Elementor Pro, and Figma. Implemented optimized lead generation forms that increased queries by 30%. Conducted performance and technical SEO audits with Yoast SEO, achieving up to 35% improvements in page speed.",
          tags: ["React.js", "+30% Leads", "SEO Technical Audits", "Figma to Code"]
        }
      ]
    },
    projects: {
      badge: "Selected Works",
      heading: "Selected Projects",
      items: [
        {
          category: "E-commerce / UX / React",
          title: "LÛXEN FRAME",
          challenge: "Build a digital invitation shop that is lightning-fast, premium-looking, and intuitive on mobile.",
          solution: "WordPress architecture, UX design in Figma, and mobile-first flows via WhatsApp to reduce checkout friction.",
          result: "35% increase in conversion rate and page load times under 3 seconds.",
          tags: ["WordPress", "SEO", "AI Flux"],
          url: "https://dev-luxen-frame.pantheonsite.io/",
          image: "project-luxen.png"
        },
        {
          category: "Real Estate / US Market",
          title: "REAL ESTATE SYSTEM",
          challenge: "Create landing pages converting traffic into actual consultation appointments for properties in the US market.",
          solution: "Responsive pages with conversion funnels, Calendly scheduling integration, and local technical SEO optimization.",
          result: "30% increase in consultation submissions and 25% reduction in project delivery times.",
          tags: ["WordPress", "API MLS", "SEO"],
          url: "https://realestate.pedro-jorge.com/",
          image: "project-realestate.png"
        },
        {
          category: "Multimedia Platform",
          title: "THE ETERNAL WHITE",
          challenge: "Deploy a high-fidelity website hosting heavy cinematic assets without compromising performance or bounce rates.",
          solution: "Aggressive media optimization, lazy loading, advanced caching, and separate landing funnels for media and public.",
          result: "40% reduction in bounce rate and 40% increase in registration completions before premiere.",
          tags: ["WordPress", "AI Flux", "Elementor"],
          url: "https://eternalwhite.ar/",
          image: "project-eternal.png"
        }
      ]
    },
    skills: {
      badge: "Tech Stack",
      heading: "Technical Stack & Tools",
      categories: [
        {
          title: "Stack principal",
          items: ["React.js", "WordPress / Elementor Pro"]
        },
        {
          title: "Frontend",
          items: ["JavaScript ES6+", "HTML5", "CSS3", "Tailwind CSS", "TypeScript", "Next.js"]
        },
        {
          title: "Backend",
          items: ["PHP", "MySQL", "REST APIs", "Node.js"]
        },
        {
          title: "Herramientas",
          items: ["Figma", "Shopify", "Webflow", "Yoast SEO", "Git", "Vercel"]
        },
        {
          title: "IA integrada al desarrollo",
          items: ["Claude (Anthropic)", "Antigravity", "Stitch"]
        }
      ]
    },
    contact: {
      badge: "Contact",
      heading: "Let's build together.",
      description: "I'm currently available for product engineering opportunities, remote collaborations, and freelance projects. Reach out to discuss how we can grow your product.",
      emailLabel: "Direct Email",
      locationLabel: "Location",
      locationVal: "Buenos Aires, Argentina (Remote Friendly)",
      form: {
        name: "Name",
        namePlaceholder: "Your name or company",
        email: "Email",
        emailPlaceholder: "email@company.com",
        message: "Message",
        messagePlaceholder: "Integration proposal, project details...",
        submit: "Send Request"
      }
    },
    footer: {
      copyright: "BUILT WITH PRECISION."
    }
  },
  es: {
    nav: {
      about: "Perfil",
      experience: "Trayectoria",
      projects: "Proyectos",
      skills: "Stack",
      contact: "Contacto",
      downloadCv: "Curriculum"
    },
    hero: {
      badge: "Desarrollador Full Stack & AI Strategist",
      title: "Desarrollador <span class='text-secondary dark:text-neutral-400'>Full Stack</span> orientado a resultados.",
      description: "Construyo productos web que combinan rendimiento técnico, diseño profesional y resultados de negocio medibles. Trabajo para que cada decisión técnica tenga impacto real.",
      ctaWork: "Trabajemos juntos",
      ctaCv: "Curriculum",
      metrics: [
        { label: "EXPERIENCIA", value: "+2 AÑOS" },
        { label: "DISPONIBILIDAD", value: "Remoto US / Global" },
        { label: "METODOLOGÍA", value: "Ciclo Completo" },
        { label: "PERFORMANCE", value: "100/100" }
      ]
    },
    about: {
      badge: "Visión Técnica",
      heading: "Ingeniería de software con perspectiva estratégica de negocio.",
      p1: "Mi enfoque combina el rigor técnico con una mentalidad orientada al ciclo de vida del producto. Diseño e implemento soluciones escalables, optimizando el tiempo de comercialización (Time-to-Market) y maximizando el impacto financiero de cada decisión técnica.",
      p2: "A través de la adopción e integración de metodologías asistidas por Inteligencia Artificial y flujos de trabajo avanzados, acelero de forma segura los ciclos de entrega sin comprometer la seguridad ni la excelencia técnica.",
      aiTitle: "Flujos Asistidos por Inteligencia Artificial",
      aiDesc: "Implementación de herramientas generativas avanzadas en el pipeline de desarrollo, permitiendo reducir los tiempos de entrega (delivery) y optimizar la mantenibilidad del código sin comprometer la estabilidad del sistema.",
      impactTitle: "Ingeniería Basada en Datos e Impacto",
      impactDesc: "Optimización estricta de Core Web Vitals, automatizaciones de performance y arquitecturas desacopladas que reducen el coste operativo de los servidores y multiplican las conversiones."
    },
    experience: {
      badge: "Trayectoria",
      heading: "Trayectoria Profesional",
      description: "Sólida trayectoria diseñando y optimizando sistemas en producción. Foco en ingeniería de software, velocidad de entrega e impacto métrico.",
      items: [
        {
          period: "Diciembre 2025 — Actualidad",
          company: "Lûxen Frame",
          role: "FullStack Developer (Freelance)",
          description: "Arquitecté e implementé desde la infraestructura una plataforma de invitaciones digitales en producción con proyección regional utilizando React.js, WordPress, Elementor Pro y Astra. Desarrollé e integré un funnel de conversión mobile-first vía WhatsApp utilizando HTML5, CSS3 y JavaScript, incrementando la tasa de conversión en un 35%. Optimicé el pipeline de performance alcanzando tiempos de carga inferiores a 3 segundos y Core Web Vitals en rango óptimo mediante lazy loading y caché avanzada. Diseñé una arquitectura escalable preparada para la expansión del catálogo sin refactoring estructural, reduciendo futuros tiempos de desarrollo en un 40% e integrando Yoast SEO desde el inicio.",
          tags: ["+35% Conversión", "< 3s Carga", "React.js", "Arquitectura Escalable"]
        },
        {
          period: "Abril 2025 — Marzo 2026",
          company: "Subterranea Films S.R.L",
          role: "FullStack Developer",
          description: "Desarrollé e implementé el ecosistema web completo de 'The Eternal White' utilizando React.js, WordPress y Elementor Pro. Incrementé un 40% la tasa de registros mediante formularios segmentados para prensa e influencers. Optimicé assets con compresión, lazy loading y caché avanzada reduciendo tiempos de carga en un 30%. Implementé internacionalización Español/Inglés mediante Weglot. Entregué el proyecto dentro del plazo superando el QA final sin observaciones.",
          tags: ["React.js", "+40% Registros", "-30% Carga", "Weglot I18n"]
        },
        {
          period: "Febrero 2024 — Marzo 2025",
          company: "Epirco Group",
          role: "FullStack Developer (Remoto US)",
          description: "Desarrollé interfaces responsive mobile-first con React.js, WordPress, Elementor Pro y Figma. Implementé formularios optimizados para generación de leads incrementando las consultas en un 30%. Ejecuté auditorías de performance y SEO técnico con Yoast SEO logrando mejoras de hasta un 35% en velocidad de carga.",
          tags: ["React.js", "+30% Leads", "Auditorías SEO", "Figma to Code"]
        }
      ]
    },
    projects: {
      badge: "Proyectos Seleccionados",
      heading: "Proyectos Destacados",
      items: [
        {
          category: "E-commerce / UX / React",
          title: "LÛXEN FRAME",
          challenge: "Construir una plataforma de compra de invitaciones digitales rápida, visualmente premium y fácil de usar desde el celular.",
          solution: "Arquitectura WordPress, diseño UX en Figma y flujo mobile-first vía WhatsApp que eliminó fricciones de compra.",
          result: "Incremento del 35% en la tasa de conversión y tiempos de carga menores a 3 segundos.",
          tags: ["WordPress", "SEO", "AI Flux"],
          url: "https://dev-luxen-frame.pantheonsite.io/",
          image: "project-luxen.png"
        },
        {
          category: "Real Estate / US Market",
          title: "REAL ESTATE SYSTEM",
          challenge: "Crear sitios que convirtieran visitas en consultas reales para inmobiliarias en el mercado de Estados Unidos.",
          solution: "Desarrollo de landing pages con funnels de captación de leads, integración de Calendly y SEO técnico local.",
          result: "Aumento del 30% en consultas y reducción del 25% en tiempos de entrega de proyecto.",
          tags: ["WordPress", "API MLS", "SEO"],
          url: "https://realestate.pedro-jorge.com/",
          image: "project-realestate.png"
        },
        {
          category: "Plataforma Multimedia",
          title: "THE ETERNAL WHITE",
          challenge: "Soportar contenido multimedia pesado de cine sin comprometer la fluidez de carga ni la tasa de rebote.",
          solution: "Optimización agresiva de imágenes y video, lazy loading, caché avanzada y registros diferenciados para prensa.",
          result: "Reducción del 40% en rebotes y aumento del 40% en registros completados antes del estreno.",
          tags: ["WordPress", "AI Flux", "Elementor"],
          url: "https://eternalwhite.ar/",
          image: "project-eternal.png"
        }
      ]
    },
    skills: {
      badge: "Tecnologías",
      heading: "Stack Técnico & Herramientas",
      categories: [
        {
          title: "Stack principal",
          items: ["React.js", "WordPress / Elementor Pro"]
        },
        {
          title: "Frontend",
          items: ["JavaScript ES6+", "HTML5", "CSS3", "Tailwind CSS", "TypeScript", "Next.js"]
        },
        {
          title: "Backend",
          items: ["PHP", "MySQL", "REST APIs", "Node.js"]
        },
        {
          title: "Herramientas",
          items: ["Figma", "Shopify", "Webflow", "Yoast SEO", "Git", "Vercel"]
        },
        {
          title: "IA integrada al desarrollo",
          items: ["Claude (Anthropic)", "Antigravity", "Stitch"]
        }
      ]
    },
    contact: {
      badge: "Contacto",
      heading: "Trabajemos juntos.",
      description: "Estoy disponible para incorporarme a equipos, colaboraciones y proyectos de ingeniería de producto. Hablemos sobre cómo escalar tu negocio.",
      emailLabel: "Email Directo",
      locationLabel: "Ubicación",
      locationVal: "Buenos Aires, Argentina (Apto Remoto)",
      form: {
        name: "Nombre",
        namePlaceholder: "Tu nombre o empresa",
        email: "Email",
        emailPlaceholder: "email@empresa.com",
        message: "Mensaje",
        messagePlaceholder: "Propuesta de proyecto, contratación...",
        submit: "Enviar Mensaje"
      }
    },
    footer: {
      copyright: "CONSTRUIDO CON PRECISIÓN."
    }
  }
};
