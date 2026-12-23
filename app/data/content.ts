/**
 * Wszystkie dane portfolio w jednym miejscu.
 * Zmień `profile`, `projects` i teksty w `content`, aby spersonalizować stronę.
 */

export type Lang = 'pl' | 'en'

export const profile = {
  firstName: 'Jan',
  lastName: 'Kowalski',
  brand: 'Jan Development',
  email: 'kontakt@example.com',
  location: 'Polska',
  timezone: 'Europe/Warsaw',
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Dribbble', href: 'https://dribbble.com/' },
    { label: 'X', href: 'https://x.com/' },
  ],
  /** Liczniki w hero; etykiety są w `content.*.hero.statLabels` pod tym samym `id`. */
  stats: [
    { id: 'tech', value: 10, suffix: '+' },
    { id: 'years', value: 8, suffix: '+' },
  ],
}

export const techStack = [
  'Nuxt',
  'Vue 3',
  'TypeScript',
  'Node.js',
  'Three.js',
  'WebGL',
  'GLSL',
  'GSAP',
  'Pinia',
  'Vite',
  'Tailwind CSS',
  'PostgreSQL',
  'Prisma',
  'GraphQL',
  'Docker',
  'Supabase',
  'Vitest',
  'Playwright',
  'Figma',
  'REST API',
]

export interface ProjectBase {
  id: string
  year: number
  tags: string[]
  /** [akcent, akcent jasny, tło] */
  colors: [string, string, string]
  layout: 'shop' | 'dashboard' | '3d' | 'booking'
  theme: 'light' | 'dark'
  link?: string
}

export const projects: ProjectBase[] = [
  { id: 'aurora', year: 2026, tags: ['Nuxt 4', 'Stripe', 'Pinia'], colors: ['#ff2b44', '#ff9aa8', '#1a0509'], layout: 'shop', theme: 'light' },
  { id: 'pulse', year: 2025, tags: ['Vue 3', 'WebSocket', 'D3.js'], colors: ['#6c63ff', '#b4aeff', '#0f0c2e'], layout: 'dashboard', theme: 'dark' },
  { id: 'orbit', year: 2025, tags: ['Three.js', 'GLSL', 'GSAP'], colors: ['#d10f2c', '#ff5c7a', '#150409'], layout: '3d', theme: 'dark' },
  { id: 'nomad', year: 2024, tags: ['Node.js', 'PostgreSQL', 'Prisma'], colors: ['#ff4d63', '#ffd3d9', '#260a10'], layout: 'booking', theme: 'light' },
]

export interface Content {
  meta: { title: string; description: string }
  navLabel: string
  nav: { id: string; label: string }[]
  cta: string
  menu: string
  close: string
  preloader: string[]
  hero: {
    tagline: string[]
    statLabels: Record<string, string>
    roleTop: string
    roleBottom: string
    typing: string[]
    available: string
    scroll: string
  }
  work: {
    label: string
    title: string
    intro: string
    view: string
    projects: { title: string; category: string; desc: string; metric: string }[]
  }
  about: {
    label: string
    statement: string
    facts: { k: string; v: string }[]
    sphereTitle: string
    sphereHint: string
  }
  services: {
    label: string
    title: string
    intro: string
    ring: string
    items: { title: string; desc: string; tags: string[] }[]
  }
  process: {
    label: string
    title: string
    intro: string
    steps: { title: string; desc: string; duration: string }[]
    ctaTitle: string
    ctaText: string
    ctaButton: string
  }
  faq: {
    label: string
    title: string
    aside: string
    asideCta: string
    items: { q: string; a: string }[]
  }
  contact: {
    label: string
    lines: string[]
    button: string
    emailLabel: string
    socialsLabel: string
    timeLabel: string
  }
  footer: { rights: string; built: string; top: string }
}

export const content: Record<Lang, Content> = {
  pl: {
    meta: {
      title: `${profile.firstName} ${profile.lastName} — Full Stack Developer`,
      description: 'Portfolio full stack developera: Nuxt, Vue, TypeScript, Node.js oraz interaktywne 3D w Three.js.',
    },
    navLabel: 'Nawigacja główna',
    nav: [
      { id: 'work', label: 'Projekty' },
      { id: 'about', label: 'O mnie' },
      { id: 'services', label: 'Usługi' },
      { id: 'process', label: 'Proces' },
      { id: 'faq', label: 'FAQ' },
    ],
    cta: 'Porozmawiajmy',
    menu: 'Menu',
    close: 'Zamknij',
    preloader: ['Design', 'Code', 'Motion', '3D', 'Nuxt'],
    hero: {
      tagline: ['Tworzę cyfrowe', 'doświadczenia, które dobrze', 'wyglądają i działają', 'jeszcze lepiej.'],
      // `\n` = miejsce złamania etykiety pod tarczą
      statLabels: { tech: 'Opanowanych\ntechnologii', years: 'Lat\ndoświadczenia' },
      roleTop: 'Full Stack',
      roleBottom: 'Developer',
      typing: ['Nuxt JS / Vue', 'TypeScript / Node.js', 'Three.js / WebGL', 'GSAP / Motion'],
      available: 'Dostępny na nowe projekty',
      scroll: 'Przewiń',
    },
    work: {
      label: 'Projekty',
      title: 'Wybrane realizacje',
      intro: 'Projekty, w których dopracowany design spotyka solidną inżynierię.',
      view: 'Zobacz',
      projects: [
        { title: 'Aurora Commerce', category: 'E-commerce headless', desc: 'Szybki sklep z SSR, płatnościami i panelem CMS. Lighthouse 98+ na każdej podstronie.', metric: '+38% konwersji' },
        { title: 'Pulse Analytics', category: 'Dashboard SaaS', desc: 'Analityka w czasie rzeczywistym z WebSocketami, filtrami i wykresami na żywo.', metric: '1M+ zdarzeń / dzień' },
        { title: 'Orbit Configurator', category: 'Konfigurator 3D', desc: 'Interaktywny konfigurator produktu w WebGL z własnymi shaderami i podglądem AR.', metric: '60 FPS na mobile' },
        { title: 'Nomad Booking', category: 'Platforma rezerwacji', desc: 'System rezerwacji z kalendarzem dostępności, płatnościami i panelem administracyjnym.', metric: '−45% czasu obsługi' },
      ],
    },
    about: {
      label: 'O mnie',
      statement:
        'Jestem full stack developerem, który łączy inżynierską precyzję z wyczuciem designu. Buduję szybkie, dostępne i dopracowane w detalach aplikacje — od pierwszego szkicu, przez architekturę i API, aż po animacje, dzięki którym interfejs naprawdę żyje.',
      facts: [
        { k: 'Lokalizacja', v: 'Polska · zdalnie' },
        { k: 'Specjalizacja', v: 'Nuxt, Vue, Node.js, WebGL' },
        { k: 'Status', v: 'Otwarty na współpracę' },
      ],
      sphereTitle: 'Stack technologiczny',
      sphereHint: 'Najedź kursorem, aby obrócić',
    },
    services: {
      label: 'Usługi',
      title: 'W czym mogę pomóc',
      intro: 'Od pomysłu do wdrożenia — kompleksowo albo jako wsparcie Twojego zespołu.',
      ring: 'DESIGN ✦ CODE ✦ MOTION ✦ 3D ✦ ',
      items: [
        { title: 'Aplikacje webowe', desc: 'SPA, SSR i SSG w Nuxt i Vue — szybkie, skalowalne i przyjazne SEO.', tags: ['Nuxt', 'Vue', 'TypeScript'] },
        { title: 'Backend & API', desc: 'REST i GraphQL, bazy danych, autoryzacja oraz integracje z zewnętrznymi usługami.', tags: ['Node.js', 'PostgreSQL', 'Prisma'] },
        { title: 'Interaktywne 3D', desc: 'Doświadczenia w WebGL i Three.js oraz animacje GSAP, które zostają w pamięci.', tags: ['Three.js', 'GLSL', 'GSAP'] },
        { title: 'UI & Design Systems', desc: 'Dopracowane interfejsy, biblioteki komponentów i dostępność zgodna z WCAG.', tags: ['Figma', 'Tailwind', 'a11y'] },
      ],
    },
    process: {
      label: 'Proces',
      title: 'Jak pracuję',
      intro: 'Przejrzysty proces, regularna komunikacja i zero niespodzianek.',
      steps: [
        { title: 'Odkrycie', desc: 'Rozmawiamy o celach, użytkownikach i ograniczeniach. Ustalamy zakres i kryteria sukcesu.', duration: '1 tydzień' },
        { title: 'Projekt', desc: 'Architektura informacji, makiety i klikalny prototyp — weryfikujemy pomysł, zanim powstanie kod.', duration: '1–2 tygodnie' },
        { title: 'Development', desc: 'Iteracyjne sprinty, code review i testy. Co tydzień widzisz postęp na środowisku preview.', duration: '3–8 tygodni' },
        { title: 'Wdrożenie', desc: 'CI/CD, optymalizacja wydajności, SEO i monitoring. Start bez stresu.', duration: '1 tydzień' },
        { title: 'Wsparcie', desc: 'Rozwój, utrzymanie i analiza danych po starcie — produkt rośnie razem z biznesem.', duration: 'stale' },
      ],
      ctaTitle: 'Twój projekt?',
      ctaText: 'Zacznijmy od krótkiej, niezobowiązującej rozmowy.',
      ctaButton: 'Napisz do mnie',
    },
    faq: {
      label: 'FAQ',
      title: 'Częste pytania',
      aside: 'Nie znalazłeś odpowiedzi? Napisz — zwykle odpowiadam w ciągu 24 godzin.',
      asideCta: 'Zadaj pytanie',
      items: [
        { q: 'Ile kosztuje projekt?', a: 'Każdy projekt wyceniam indywidualnie po krótkiej rozmowie. Pracuję w modelu fixed price dla jasno określonego zakresu lub rozliczam się godzinowo przy dalszym rozwoju produktu.' },
        { q: 'Jak długo trwa realizacja?', a: 'Strona firmowa to zwykle 2–3 tygodnie, a aplikacja webowa od 6 do 12 tygodni. Dokładny harmonogram ustalamy na etapie odkrycia.' },
        { q: 'Czy pracujesz z istniejącym zespołem?', a: 'Tak — często dołączam do zespołów jako wsparcie frontendowe lub full stack, dopasowując się do ich procesów i narzędzi.' },
        { q: 'Jakich technologii używasz?', a: 'Na co dzień: Nuxt, Vue, TypeScript, Node.js, PostgreSQL, Three.js i GSAP. Dobieram stack do problemu, a nie odwrotnie.' },
        { q: 'Czy zajmujesz się utrzymaniem po starcie?', a: 'Oczywiście. Oferuję pakiety wsparcia: aktualizacje, monitoring, poprawki i rozwój nowych funkcji.' },
      ],
    },
    contact: {
      label: 'Kontakt',
      lines: ['Masz pomysł?', 'Porozmawiajmy.'],
      button: 'Napisz do mnie',
      emailLabel: 'E-mail',
      socialsLabel: 'Social media',
      timeLabel: 'Czas lokalny',
    },
    footer: {
      rights: 'Wszelkie prawa zastrzeżone.',
      built: 'Zbudowane z Nuxt, Three.js i GSAP',
      top: 'Do góry',
    },
  },

  en: {
    meta: {
      title: `${profile.firstName} ${profile.lastName} — Full Stack Developer`,
      description: 'Full stack developer portfolio: Nuxt, Vue, TypeScript, Node.js and interactive 3D with Three.js.',
    },
    navLabel: 'Main navigation',
    nav: [
      { id: 'work', label: 'Work' },
      { id: 'about', label: 'About' },
      { id: 'services', label: 'Services' },
      { id: 'process', label: 'Process' },
      { id: 'faq', label: 'FAQ' },
    ],
    cta: "Let's talk",
    menu: 'Menu',
    close: 'Close',
    preloader: ['Design', 'Code', 'Motion', '3D', 'Nuxt'],
    hero: {
      tagline: ['Building digital', 'experiences that look', 'good and work', 'even better.'],
      statLabels: { tech: 'Technologies\nmastered', years: 'Years of\nexperience' },
      roleTop: 'Full Stack',
      roleBottom: 'Developer',
      typing: ['Nuxt JS / Vue', 'TypeScript / Node.js', 'Three.js / WebGL', 'GSAP / Motion'],
      available: 'Available for new projects',
      scroll: 'Scroll',
    },
    work: {
      label: 'Work',
      title: 'Selected work',
      intro: 'Projects where polished design meets solid engineering.',
      view: 'View',
      projects: [
        { title: 'Aurora Commerce', category: 'Headless e-commerce', desc: 'A fast store with SSR, payments and a CMS panel. Lighthouse 98+ on every page.', metric: '+38% conversion' },
        { title: 'Pulse Analytics', category: 'SaaS dashboard', desc: 'Real-time analytics with WebSockets, filters and live charts.', metric: '1M+ events / day' },
        { title: 'Orbit Configurator', category: '3D configurator', desc: 'Interactive WebGL product configurator with custom shaders and AR preview.', metric: '60 FPS on mobile' },
        { title: 'Nomad Booking', category: 'Booking platform', desc: 'Booking system with an availability calendar, payments and an admin panel.', metric: '−45% handling time' },
      ],
    },
    about: {
      label: 'About',
      statement:
        'I am a full stack developer who blends engineering precision with a feel for design. I build fast, accessible and carefully crafted applications — from the first sketch, through architecture and APIs, to the motion that makes an interface feel alive.',
      facts: [
        { k: 'Location', v: 'Poland · remote' },
        { k: 'Focus', v: 'Nuxt, Vue, Node.js, WebGL' },
        { k: 'Status', v: 'Open to collaboration' },
      ],
      sphereTitle: 'Tech stack',
      sphereHint: 'Hover to rotate',
    },
    services: {
      label: 'Services',
      title: 'How I can help',
      intro: 'From idea to launch — end to end, or as an extension of your team.',
      ring: 'DESIGN ✦ CODE ✦ MOTION ✦ 3D ✦ ',
      items: [
        { title: 'Web applications', desc: 'SPA, SSR and SSG with Nuxt and Vue — fast, scalable and SEO-friendly.', tags: ['Nuxt', 'Vue', 'TypeScript'] },
        { title: 'Backend & API', desc: 'REST and GraphQL, databases, authentication and third-party integrations.', tags: ['Node.js', 'PostgreSQL', 'Prisma'] },
        { title: 'Interactive 3D', desc: 'WebGL and Three.js experiences plus GSAP motion that people remember.', tags: ['Three.js', 'GLSL', 'GSAP'] },
        { title: 'UI & Design Systems', desc: 'Polished interfaces, component libraries and WCAG accessibility.', tags: ['Figma', 'Tailwind', 'a11y'] },
      ],
    },
    process: {
      label: 'Process',
      title: 'How I work',
      intro: 'A clear process, regular communication and no surprises.',
      steps: [
        { title: 'Discovery', desc: 'We talk about goals, users and constraints, then agree on scope and success criteria.', duration: '1 week' },
        { title: 'Design', desc: 'Information architecture, wireframes and a clickable prototype — we validate before we code.', duration: '1–2 weeks' },
        { title: 'Development', desc: 'Iterative sprints, code review and tests. You see progress on a preview build every week.', duration: '3–8 weeks' },
        { title: 'Launch', desc: 'CI/CD, performance tuning, SEO and monitoring. A stress-free go-live.', duration: '1 week' },
        { title: 'Support', desc: 'Iteration, maintenance and analytics after launch — the product grows with your business.', duration: 'ongoing' },
      ],
      ctaTitle: 'Your project?',
      ctaText: "Let's start with a short, no-strings call.",
      ctaButton: 'Get in touch',
    },
    faq: {
      label: 'FAQ',
      title: 'Common questions',
      aside: "Didn't find your answer? Drop me a line — I usually reply within 24 hours.",
      asideCta: 'Ask a question',
      items: [
        { q: 'How much does a project cost?', a: 'Every project is quoted individually after a short call. I work fixed-price for a clearly defined scope, or hourly for ongoing product development.' },
        { q: 'How long does it take?', a: 'A company website usually takes 2–3 weeks, a web application 6 to 12 weeks. We set the exact timeline during discovery.' },
        { q: 'Do you work with existing teams?', a: 'Yes — I often join teams as frontend or full stack support, adapting to their processes and tools.' },
        { q: 'What technologies do you use?', a: 'Day to day: Nuxt, Vue, TypeScript, Node.js, PostgreSQL, Three.js and GSAP. I pick the stack for the problem, not the other way around.' },
        { q: 'Do you offer maintenance after launch?', a: 'Of course. I offer support plans: updates, monitoring, fixes and new feature development.' },
      ],
    },
    contact: {
      label: 'Contact',
      lines: ['Got an idea?', "Let's talk."],
      button: 'Get in touch',
      emailLabel: 'Email',
      socialsLabel: 'Socials',
      timeLabel: 'Local time',
    },
    footer: {
      rights: 'All rights reserved.',
      built: 'Built with Nuxt, Three.js & GSAP',
      top: 'Back to top',
    },
  },
}
