import type { Dict } from './es';

const en: Dict = {
  meta: {
    title: 'Pablo Barrera · Full-Stack Developer',
    description:
      'Pablo Barrera, Full-Stack Developer and Computer Engineer. Experience with enterprise integrations, Node.js, Go, React and his own SaaS products. Based in Chile, open to remote or hybrid roles.',
  },
  nav: {
    experience: 'Experience',
    projects: 'Projects',
    stack: 'Stack',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
  cv: {
    short: 'CV',
    download: 'Download CV',
    choose: 'Choose a language',
  },
  profile: {
    role: 'Full-Stack Developer',
    title: 'Computer Engineer',
    location: 'Chile',
    summary:
      'I build software end to end, from the first idea to a product that runs. I’ve spent 3+ years connecting business systems; today I lead 3 projects and build my own products on the side.',
    facts: [
      { label: 'Currently', value: 'Project Manager · Crossover Consulting' },
      { label: 'Work setup', value: 'Remote · Hybrid in Santiago · International teams' },
      { label: 'English', value: 'Upper intermediate (B2)' },
      { label: 'Education', value: 'Computer Engineering · U. Católica del Maule' },
    ],
    stats: [
      { value: '3+', label: 'years of experience' },
      { value: '10+', label: 'integrations in production' },
      { value: '3', label: 'projects led in parallel' },
    ],
  },
  hero: {
    badge: 'Open to opportunities · Remote or hybrid',
    lead: 'I build systems that',
    verbs: ['get paid', 'integrate', 'reconcile', 'book', 'organize'],
    seeProjects: 'See projects',
  },
  experience: {
    label: 'Experience',
    title: 'From writing code to leading teams.',
    lead: 'I started out connecting business systems. Today I run complete projects — and I still write code.',
    jobs: [
      {
        company: 'Crossover Consulting',
        place: 'Santiago, Chile',
        summary: 'A consultancy that connects systems, data and AI for other companies.',
        tags: ['Node.js', 'NestJS', 'REST / SOAP', 'MySQL', 'MongoDB', 'OpenAI', 'Scrum'],
        roles: [
          {
            title: 'Project Manager',
            period: 'Apr 2025 — Present',
            highlights: [
              'I lead 3 projects at once: unifying company data, an AI-powered document manager and an analytics project.',
              'I turn what clients ask for into clear tasks and blueprints for the team.',
              'I step in when something breaks in production and keep scope changes under control.',
            ],
          },
          {
            title: 'Full-Stack Developer',
            period: 'Aug 2024 — Apr 2025',
            highlights: [
              'Connected 10+ business systems so they share data automatically (REST and SOAP APIs).',
              'Built the backend with Node.js, MySQL and MongoDB, plus the web interfaces.',
              'Cleaned up databases and sped up queries to keep everything running smoothly.',
            ],
          },
        ],
      },
      {
        company: 'GUCA',
        place: 'Talca, Chile',
        summary: 'Timing for sports competitions.',
        tags: ['PHP', 'MySQL', 'JavaScript'],
        roles: [
          {
            title: 'Lead Front-End Developer',
            period: 'Feb 2023 — Jul 2024',
            highlights: [
              'Led the web platform that times sports competitions and shows results live.',
              'Made sure every recorded time and result was accurate.',
            ],
          },
        ],
      },
    ],
  },
  education: {
    degree: 'Computer Engineering (Ingeniería Civil Informática)',
    school: 'Universidad Católica del Maule · Talca, Chile',
    curriculum: 'Curriculum (PDF)',
    competenciesLabel: 'Core competencies from the university',
    competencies: [
      {
        id: 'ethics',
        title: 'Ethics and social responsibility',
        desc: 'Acting on my values, respecting human rights and giving back to the community.',
      },
      {
        id: 'research',
        title: 'Scientific research',
        desc: 'Doing research that creates useful knowledge, both scientific and applied.',
      },
      {
        id: 'region',
        title: 'Regional identity',
        desc: 'Connecting the university with its community and region.',
      },
      {
        id: 'communication',
        title: 'Effective communication',
        desc: 'Explaining ideas clearly in Spanish and English, using digital tools.',
      },
    ],
  },
  projects: {
    label: 'Own projects',
    title: 'Things I’ve built, explained simply.',
    lead: 'Each screen simulates the real product — watch how it works, step by step.',
    moreLabel: 'More projects',
    moreTitle: 'Other systems.',
    problem: 'The problem',
    how: 'How it works',
    live: 'See it live',
    open: 'Open',
    items: {
      geldflus: {
        kicker: 'Collections',
        status: 'Live',
        role: 'Built it end to end: idea, backend, frontend and infrastructure',
        what: 'Get paid without chasing your customers.',
        problem: 'Businesses that sell on credit lose money when they forget to follow up or customers pay late.',
        steps: [
          'You add the customer, the amount and the due date.',
          'GeldFlus reminds them automatically by WhatsApp and email.',
          'The customer pays through a link and you see it instantly.',
        ],
      },
      faro: {
        kicker: 'Restaurants · AI',
        status: 'MVP in progress',
        role: 'Own project: architecture and first version',
        what: 'A daily briefing for restaurant managers.',
        problem: 'Sales, shifts and costs live in different systems, and nobody has time to look at them together.',
        steps: [
          'Pulls together the day’s sales, shifts and costs.',
          'AI writes a summary you can read in 2 minutes.',
          'The manager sees the alerts and assigns tasks.',
        ],
      },
      cookly: {
        kicker: 'Cooking',
        status: 'Personal project',
        role: 'Full-stack: API, web and mobile app',
        what: 'Recipes based on what’s already in your kitchen.',
        problem: 'Recipes call for things you don’t have, and what you buy ends up going bad.',
        steps: [
          'Add what’s in your pantry and fridge.',
          'See the recipes you can make today.',
          'Anything missing goes straight to your shopping list.',
        ],
      },
      consultacheck: {
        kicker: 'Healthcare',
        status: 'Own project',
        role: 'Full-stack: PDF parsing, data matching and dashboard',
        what: 'Check which medical appointments were paid — and which weren’t.',
        problem: 'Chilean health insurers pay through long PDF statements, so unpaid appointments slip through the cracks.',
        steps: [
          'Upload the PDF statement from the insurer.',
          'The system matches it against completed appointments.',
          'Paid shows in green, missing payments in red.',
        ],
      },
      borderio: {
        kicker: 'Bookings',
        status: 'Personal project',
        role: 'Full-stack',
        what: 'Book and pay for a sports court without messaging anyone on WhatsApp.',
        problem: 'Sports venues still keep their bookings in a paper notebook.',
        steps: ['Pick a free day and time.', 'Pay when you book.', 'The venue’s schedule stays up to date.'],
      },
      sobrecarga: {
        kicker: 'Website',
        status: 'Completed project',
        role: 'Design and development',
        what: 'The official website of a rock band from Santiago.',
        problem: 'The band had no place of its own to share tour dates and music.',
        steps: ['Upcoming shows.', 'Music and videos.', 'Gallery and contact.'],
      },
      famsplit: {
        kicker: 'Finance',
        status: 'Personal project',
        role: 'Full-stack',
        what: 'Split household expenses fairly.',
        problem: 'Splitting everything equally isn’t fair when some people earn more than others.',
        steps: ['Log every expense.', 'Costs are split by what each person earns.', 'See who owes whom.'],
      },
      menscloset: {
        kicker: 'Mobile app',
        status: 'Prototype',
        role: 'Flow design and app',
        what: 'Buy and sell second-hand menswear from your phone.',
        problem: 'Second-hand apps feel cluttered.',
        steps: ['Snap a photo of the item.', 'List it in seconds.', 'Others save it or buy it.'],
      },
      betsafe: {
        kicker: 'Data',
        status: 'Personal project',
        role: 'Statistical model, API and dashboard',
        what: 'Calculates match probabilities and compares them with betting odds.',
        problem: 'Without data, betting is pure gut feeling.',
        steps: ['Calculates the probability of each outcome.', 'Compares it with the odds.', 'Flags where there’s an edge.'],
      },
    },
  },
  stack: {
    label: 'Skills',
    title: 'What I work with.',
    lead: 'Grouped by area. On top, what I use every day; below, what I also know.',
    daily: 'My day-to-day',
    also: 'Also',
    groups: {
      front: { category: 'Frontend', desc: 'The screens people use, on the web and on mobile.' },
      back: { category: 'Backend', desc: 'The servers and APIs doing the work behind the scenes.' },
      data: { category: 'Databases', desc: 'Where information lives and how to query it fast.' },
      integrations: { category: 'Integrations & payments', desc: 'Connecting different systems so they share data.' },
      ai: { category: 'Artificial intelligence', desc: 'Summaries, chatbots and documents that read themselves.' },
      team: { category: 'Tools & teamwork', desc: 'How I deliver: organized, version-controlled and as a team.' },
    },
    tech: {
      dataHarmonization: 'Data harmonization',
      clientWork: 'Client-facing work',
    },
    layers: {
      builtWith: 'Built with',
      web: 'Web app',
      mobile: 'Mobile app',
      server: 'Server',
      db: 'Database',
      ai: 'AI',
      payments: 'Payments & messaging',
      other: 'Other',
      redis: 'Redis (cache)',
    },
  },
  contact: {
    badge: 'Open to opportunities',
    titleA: 'Looking for a full-stack developer',
    titleB: 'who can also lead?',
    lead: 'Remote, hybrid in Santiago, or with teams abroad. I reply within 48 hours.',
    write: 'Email me',
    copied: 'Email copied',
    subject: 'Reaching out from your portfolio',
    body: 'Hi Pablo,\n\nI’m reaching out about...',
  },
};

export default en;
