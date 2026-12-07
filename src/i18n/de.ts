import type { Dict } from './es';

const de: Dict = {
  meta: {
    title: 'Pablo Barrera · Full-Stack-Entwickler',
    description:
      'Pablo Barrera, Full-Stack-Entwickler und Informatikingenieur. Erfahrung mit Systemintegrationen im Unternehmensumfeld, Node.js, Go, React und eigenen SaaS-Produkten. Chile, remote oder hybrid.',
  },
  nav: {
    experience: 'Erfahrung',
    projects: 'Projekte',
    stack: 'Stack',
    contact: 'Kontakt',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    language: 'Sprache',
  },
  cv: {
    short: 'CV',
    download: 'Lebenslauf herunterladen',
    choose: 'Sprache wählen',
  },
  profile: {
    role: 'Full-Stack-Entwickler',
    title: 'Informatikingenieur',
    location: 'Chile',
    summary:
      'Ich entwickle Software von A bis Z – von der ersten Idee bis zum laufenden Produkt. Seit über drei Jahren vernetze ich Unternehmenssysteme, leite heute drei Projekte und baue nebenbei eigene Produkte.',
    facts: [
      { label: 'Aktuell', value: 'Projektmanager · Crossover Consulting' },
      { label: 'Arbeitsmodell', value: 'Remote · Hybrid in Santiago · Internationale Teams' },
      { label: 'Englisch', value: 'Gute Kenntnisse (B2)' },
      { label: 'Ausbildung', value: 'Informatikingenieurwesen · U. Católica del Maule' },
    ],
    stats: [
      { value: '3+', label: 'Jahre Berufserfahrung' },
      { value: '10+', label: 'Schnittstellen im Produktivbetrieb' },
      { value: '3', label: 'Projekte parallel geleitet' },
    ],
  },
  hero: {
    badge: 'Offen für neue Aufgaben · Remote oder hybrid',
    lead: 'Ich entwickle Systeme, die',
    verbs: ['abrechnen', 'vernetzen', 'abgleichen', 'buchen', 'organisieren'],
    seeProjects: 'Projekte ansehen',
  },
  experience: {
    label: 'Berufserfahrung',
    title: 'Vom Entwickeln zur Teamleitung.',
    lead: 'Angefangen habe ich mit der Integration von Unternehmenssystemen. Heute leite ich komplette Projekte – und programmiere weiterhin selbst.',
    jobs: [
      {
        company: 'Crossover Consulting',
        place: 'Santiago, Chile',
        summary: 'Beratungsunternehmen, das Systeme, Daten und KI für andere Unternehmen vernetzt.',
        tags: ['Node.js', 'NestJS', 'REST / SOAP', 'MySQL', 'MongoDB', 'OpenAI', 'Scrum'],
        roles: [
          {
            title: 'Projektmanager',
            period: 'Apr. 2025 — heute',
            highlights: [
              'Ich leite drei Projekte parallel: die Zusammenführung von Unternehmensdaten, ein KI-gestütztes Dokumentenmanagement und ein Analytics-Projekt.',
              'Ich übersetze Kundenanforderungen in klare Aufgaben und Konzepte für das Team.',
              'Ich kümmere mich um Störungen im Produktivbetrieb und halte Änderungen am Projektumfang im Griff.',
            ],
          },
          {
            title: 'Full-Stack-Entwickler',
            period: 'Aug. 2024 — Apr. 2025',
            highlights: [
              'Ich habe über zehn Unternehmenssysteme so verbunden, dass sie Daten automatisch austauschen (REST- und SOAP-APIs).',
              'Ich habe das Backend mit Node.js, MySQL und MongoDB sowie die Weboberflächen entwickelt.',
              'Ich habe Datenbanken aufgeräumt und Abfragen beschleunigt, damit alles stabil läuft.',
            ],
          },
        ],
      },
      {
        company: 'GUCA',
        place: 'Talca, Chile',
        summary: 'Zeitmessung für Sportwettkämpfe.',
        tags: ['PHP', 'MySQL', 'JavaScript'],
        roles: [
          {
            title: 'Leitender Frontend-Entwickler',
            period: 'Feb. 2023 — Juli 2024',
            highlights: [
              'Ich habe die Webplattform geleitet, die Sportwettkämpfe zeitlich erfasst und Ergebnisse live anzeigt.',
              'Ich habe dafür gesorgt, dass alle erfassten Zeiten und Ergebnisse exakt stimmen.',
            ],
          },
        ],
      },
    ],
  },
  education: {
    degree: 'Informatikingenieurwesen (Ingeniería Civil Informática)',
    school: 'Universidad Católica del Maule · Talca, Chile',
    curriculum: 'Studienplan (PDF)',
    competenciesLabel: 'Kompetenzen aus dem Studium',
    competencies: [
      {
        id: 'ethics',
        title: 'Ethik und soziale Verantwortung',
        desc: 'Nach meinen Werten handeln, Menschenrechte achten und mich für die Gemeinschaft einsetzen.',
      },
      {
        id: 'research',
        title: 'Wissenschaftliches Arbeiten',
        desc: 'Forschen, um nützliches Wissen zu schaffen – wissenschaftlich wie angewandt.',
      },
      {
        id: 'region',
        title: 'Regionale Identität',
        desc: 'Die Universität mit ihrer Region und den Menschen vor Ort verbinden.',
      },
      {
        id: 'communication',
        title: 'Wirksame Kommunikation',
        desc: 'Ideen klar vermitteln – auf Spanisch und Englisch, mit digitalen Werkzeugen.',
      },
    ],
  },
  projects: {
    label: 'Eigene Projekte',
    title: 'Was ich gebaut habe – einfach erklärt.',
    lead: 'Jeder Screen simuliert das echte Produkt: Schritt für Schritt sehen, wie es funktioniert.',
    moreLabel: 'Weitere Projekte',
    moreTitle: 'Weitere Systeme.',
    problem: 'Das Problem',
    how: 'So funktioniert’s',
    live: 'Live ansehen',
    open: 'Öffnen:',
    items: {
      geldflus: {
        kicker: 'Forderungsmanagement',
        status: 'Live',
        role: 'Komplett selbst umgesetzt: Idee, Backend, Frontend und Infrastruktur',
        what: 'Zahlungen erhalten, ohne Kunden hinterherzulaufen.',
        problem: 'Unternehmen, die auf Rechnung verkaufen, verlieren Geld, wenn Zahlungen vergessen werden oder Kunden zu spät zahlen.',
        steps: [
          'Kunde, Betrag und Fälligkeitsdatum erfassen.',
          'GeldFlus erinnert automatisch per WhatsApp und E-Mail.',
          'Der Kunde zahlt per Link – die Zahlung ist sofort sichtbar.',
        ],
      },
      faro: {
        kicker: 'Gastronomie · KI',
        status: 'MVP in Entwicklung',
        role: 'Eigenes Projekt: Architektur und erste Version',
        what: 'Das tägliche Briefing für Restaurantleitungen.',
        problem: 'Umsätze, Schichten und Kosten liegen in verschiedenen Systemen – niemand hat Zeit, alles zusammen anzuschauen.',
        steps: [
          'Bündelt Umsätze, Schichten und Kosten des Tages.',
          'Die KI schreibt eine Zusammenfassung, die in zwei Minuten gelesen ist.',
          'Die Leitung sieht Warnungen und verteilt Aufgaben.',
        ],
      },
      cookly: {
        kicker: 'Kochen',
        status: 'Privates Projekt',
        role: 'Full-Stack: API, Web und mobile App',
        what: 'Rezepte mit dem, was schon in der Küche ist.',
        problem: 'Rezepte verlangen Zutaten, die fehlen – und Gekauftes landet am Ende im Müll.',
        steps: [
          'Vorrat und Kühlschrank erfassen.',
          'Rezepte sehen, die heute möglich sind.',
          'Fehlendes landet automatisch auf der Einkaufsliste.',
        ],
      },
      consultacheck: {
        kicker: 'Gesundheit',
        status: 'Eigenes Projekt',
        role: 'Full-Stack: PDF-Auslesung, Datenabgleich und Dashboard',
        what: 'Zeigt, welche Arzttermine bezahlt wurden – und welche nicht.',
        problem: 'Chilenische Krankenversicherungen rechnen über lange PDF-Abrechnungen ab, unbezahlte Termine fallen dabei leicht durchs Raster.',
        steps: [
          'PDF-Abrechnung der Versicherung hochladen.',
          'Das System gleicht sie mit den erbrachten Terminen ab.',
          'Bezahltes erscheint grün, Offenes rot.',
        ],
      },
      borderio: {
        kicker: 'Buchungen',
        status: 'Privates Projekt',
        role: 'Full-Stack',
        what: 'Sportplätze buchen und bezahlen – ganz ohne WhatsApp-Nachrichten.',
        problem: 'Viele Sportanlagen notieren Buchungen noch von Hand in einem Heft.',
        steps: ['Freien Tag und Uhrzeit wählen.', 'Direkt bei der Buchung bezahlen.', 'Die Anlage hat ihren Kalender immer aktuell.'],
      },
      sobrecarga: {
        kicker: 'Website',
        status: 'Abgeschlossenes Projekt',
        role: 'Design und Entwicklung',
        what: 'Die offizielle Website einer Rockband aus Santiago.',
        problem: 'Die Band hatte keinen eigenen Ort für Konzerttermine und Musik.',
        steps: ['Kommende Konzerte.', 'Musik und Videos.', 'Galerie und Kontakt.'],
      },
      famsplit: {
        kicker: 'Finanzen',
        status: 'Privates Projekt',
        role: 'Full-Stack',
        what: 'Haushaltskosten fair aufteilen.',
        problem: 'Alles zu gleichen Teilen zu zahlen ist unfair, wenn manche deutlich mehr verdienen als andere.',
        steps: ['Jede Ausgabe erfassen.', 'Kosten werden nach Einkommen aufgeteilt.', 'Sehen, wer wem was schuldet.'],
      },
      menscloset: {
        kicker: 'Mobile App',
        status: 'Prototyp',
        role: 'Flow-Design und App',
        what: 'Gebrauchte Herrenmode per Smartphone kaufen und verkaufen.',
        problem: 'Second-Hand-Apps wirken oft unübersichtlich.',
        steps: ['Foto vom Kleidungsstück machen.', 'In Sekunden einstellen.', 'Andere merken es sich oder kaufen es.'],
      },
      betsafe: {
        kicker: 'Daten',
        status: 'Privates Projekt',
        role: 'Statistisches Modell, API und Dashboard',
        what: 'Berechnet Spielwahrscheinlichkeiten und vergleicht sie mit Wettquoten.',
        problem: 'Ohne Daten ist Wetten reines Bauchgefühl.',
        steps: ['Berechnet die Wahrscheinlichkeit jedes Ausgangs.', 'Vergleicht sie mit der Quote.', 'Markiert, wo ein Vorteil liegt.'],
      },
    },
  },
  stack: {
    label: 'Kenntnisse',
    title: 'Womit ich arbeite.',
    lead: 'Nach Bereichen sortiert. Oben, was ich täglich nutze; darunter, was ich ebenfalls beherrsche.',
    daily: 'Mein Alltag',
    also: 'Außerdem',
    groups: {
      front: { category: 'Frontend', desc: 'Die Oberflächen, die Menschen nutzen – im Web und auf dem Smartphone.' },
      back: { category: 'Backend', desc: 'Die Server und APIs, die im Hintergrund die Arbeit erledigen.' },
      data: { category: 'Datenbanken', desc: 'Wo Daten gespeichert werden und wie man sie schnell abfragt.' },
      integrations: { category: 'Integrationen & Zahlungen', desc: 'Verschiedene Systeme verbinden, damit sie Daten austauschen.' },
      ai: { category: 'Künstliche Intelligenz', desc: 'Zusammenfassungen, Chatbots und Dokumente, die sich selbst auslesen.' },
      team: { category: 'Tools & Zusammenarbeit', desc: 'Wie ich liefere: strukturiert, versioniert und im Team.' },
    },
    tech: {
      dataHarmonization: 'Datenharmonisierung',
      clientWork: 'Kundenkommunikation',
    },
    layers: {
      builtWith: 'Umgesetzt mit',
      web: 'Web-App',
      mobile: 'Mobile App',
      server: 'Server',
      db: 'Datenbank',
      ai: 'KI',
      payments: 'Zahlungen & Messaging',
      other: 'Sonstiges',
      redis: 'Redis (Cache)',
    },
  },
  contact: {
    badge: 'Offen für neue Aufgaben',
    titleA: 'Sie suchen einen Full-Stack-Entwickler,',
    titleB: 'der auch führen kann?',
    lead: 'Remote, hybrid in Santiago oder mit Teams im Ausland. Ich antworte innerhalb von 48 Stunden.',
    write: 'Schreiben Sie mir',
    copied: 'E-Mail kopiert',
    subject: 'Anfrage über Ihr Portfolio',
    body: 'Guten Tag Herr Barrera,\n\nich melde mich bezüglich …',
  },
};

export default de;
