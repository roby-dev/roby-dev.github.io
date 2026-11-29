export type Lang = "en" | "es";

export const developer = {
  name: "Roby Zúñiga",
  github: "https://github.com/roby-dev",
  linkedin: "https://www.linkedin.com/in/robzunigas/",
  email: "rgersonzs95@gmail.com"
};

export const stack = [".NET", "C#", "Angular", "Flutter", "Microservices", "NestJS (freelance)"];

export const content = {
  en: {
    title: "Roby Zúñiga — Software Architect",
    description:
      "Software architect. I design and build systems that solve complex problems and keep scaling over time and with many users.",
    skipLink: "Skip to content",
    languageLabel: "Language",
    photoAlt: "Portrait of Roby Zúñiga",
    hello: "Hi, I'm Roby.",
    intro:
      "Software architect. I design and build systems that solve complex problems and keep scaling over time and with many users.",
    aboutTitle: "About",
    about:
      "I started in competitive programming, placing on the podium at university contests in Tacna and Ilo. At work I learned that good code isn't enough: in a team, architecture, efficiency and a system that holds up for every user matter just as much. Today I design complex integrations and mentor my team through design patterns and real stories of how we solved each problem.",
    stackLabel: "Technologies",
    stack: stack,
    pathTitle: "Path",
    jobs: [
      {
        years: "2024 – now",
        role: "Software Architect · financial institution",
        line: "I define the payments and integrations architecture and support the team through code reviews."
      },
      {
        years: "2023 – 2024",
        role: "Systems Developer · same institution",
        line: "Modernized legacy APIs and built real-time apps with Flutter and Angular."
      },
      {
        years: "2022 – 2023",
        role: "Developer Analyst · entertainment sector",
        line: "Built a card and QR top-up platform."
      },
      {
        years: "2022",
        role: "Full Stack · health sector",
        line: "My first end-to-end system, for training management."
      }
    ],
    contactTitle: "Contact",
    contact:
      "Open to Tech Lead or Senior Developer roles with an architecture focus. Working remotely from Peru, open to relocation.",
    cvHref: "/cv-en.pdf",
    cvLabel: "Resume (PDF)"
  },
  es: {
    title: "Roby Zúñiga — Arquitecto de Software",
    description:
      "Arquitecto de software. Diseño y construyo sistemas que resuelven problemas complejos y siguen escalando con el tiempo y con muchos usuarios.",
    skipLink: "Saltar al contenido",
    languageLabel: "Idioma",
    photoAlt: "Retrato de Roby Zúñiga",
    hello: "Hola, soy Roby.",
    intro:
      "Arquitecto de software. Diseño y construyo sistemas que resuelven problemas complejos y siguen escalando con el tiempo y con muchos usuarios.",
    aboutTitle: "Sobre mí",
    about:
      "Empecé en la programación competitiva, con podios en concursos universitarios de Tacna e Ilo. En el trabajo descubrí que el buen código no alcanza: en equipo también importan la arquitectura, la eficiencia y que el sistema aguante a todos sus usuarios. Hoy diseño integraciones complejas y guío a mi equipo con patrones de diseño y casos reales de cómo resolvimos cada problema.",
    stackLabel: "Tecnologías",
    stack: stack.map((item) => (item === "Microservices" ? "Microservicios" : item)),
    pathTitle: "Trayectoria",
    jobs: [
      {
        years: "2024 – hoy",
        role: "Arquitecto de Software · entidad financiera",
        line: "Defino la arquitectura de pagos e integraciones y acompaño al equipo con code reviews."
      },
      {
        years: "2023 – 2024",
        role: "Desarrollador de Sistemas · misma entidad",
        line: "Modernicé APIs legacy y trabajé en apps en tiempo real con Flutter y Angular."
      },
      {
        years: "2022 – 2023",
        role: "Analista Desarrollador · sector entretenimiento",
        line: "Construí una plataforma de recargas con tarjeta y QR."
      },
      {
        years: "2022",
        role: "Full Stack · sector salud",
        line: "Mi primer sistema completo, para la gestión de capacitaciones."
      }
    ],
    contactTitle: "Contacto",
    contact:
      "Busco roles de Tech Lead o Senior Developer con foco en arquitectura. Trabajo remoto desde Perú y estoy abierto a reubicarme.",
    cvHref: "/cv.pdf",
    cvLabel: "CV (PDF)"
  }
} satisfies Record<Lang, unknown>;
