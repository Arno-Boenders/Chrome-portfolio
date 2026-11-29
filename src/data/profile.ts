// Everything personal on the site comes from this file.
// Projects live in ./projects.ts (curated) + the GitHub API.

export type Source = 'linkedin' | 'github' | 'email' | 'site' | 'web';

export interface Result {
    url: string;
    title: string;
    description: string;
    source: Source;
}

export const profile = {
    name: 'Arno Boenders',
    role: 'Fullstack Developer',
    location: 'Ghent, Belgium',
    photo: { src: '/Arno.jpeg', width: 1400, height: 1290, alt: 'Arno Boenders' },

    email: 'arnoboenders@gmail.com',
    linkedin: 'https://www.linkedin.com/in/arno-boenders-816117228/',
    github: 'https://github.com/Arno-Boenders',

    // Featured-snippet bio at the top of the About page.
    bio:
        'Arno Boenders is a fullstack developer from Ghent, Belgium, who graduated in Programming at Arteveldehogeschool in 2025. ' +
        'He builds web and mobile apps with React, Next.js, TypeScript and Node.js, and is just as comfortable on the PHP/Laravel side. ' +
        'He cares about clean, user-centric interfaces and keeps pushing his technical boundaries, ' +
        'from Pickly, a live group-poll app, to Munto, a local-first budgeting app that reads Belgian bank accounts.',

    // Shows the green "Open to work" badge and the hiring box. Set to false to hide both.
    openToWork: true,

    // One-liner under the name in the side panel.
    tagline: 'Fullstack developer who enjoys building clean, user-centric apps and staying active outside of work.',

    skills: [
        'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'PHP', 'Laravel',
        'Vue', 'GraphQL', 'MySQL', 'HTML', 'CSS', 'Git',
    ],

    experience: [
        {
            company: 'Realo (Immoweb)',
            logo: '/logos/realo.jpg',
            about: 'Belgian real-estate platform, part of Immoweb',
            role: 'Fullstack Developer',
            period: 'Sept 2025 to now',
            since: 'September 2025',
            highlights: [
                {
                    title: 'Address pages in the Next.js rewrite',
                    description: 'The largest page in a planned Next.js front end: price history, photos, a map rail, a features tab, a paywall, parcel pages and print/PDF output. The rewrite was later stopped by a management decision.',
                    tech: ['Next.js', 'TypeScript', 'React'],
                },
                {
                    title: 'AI-assisted development',
                    description: 'I use Claude every day to build and review features, and helped integrate and refine the Claude skills the team works with.',
                    tech: ['Claude', 'Claude Code', 'Skills'],
                },
                {
                    title: 'Realo Pro self-upgrade',
                    description: 'Agents book extra seats themselves: an upgrade modal in the agent tools, seat counting from subscriptions, and a handover to sales through Slack and email.',
                    tech: ['PHP', 'MySQL', 'JavaScript', 'Slack'],
                },
                {
                    title: 'Government login for white-label sites',
                    description: 'Federated sign-in with CSAM, the Belgian government identity login, over OIDC: user creation and linking, session handling and a staged rollout behind a flag.',
                    tech: ['OIDC', 'PHP', 'AWS'],
                },
                {
                    title: 'Lifecycle and transactional email',
                    description: 'Onboarding, welcome, reactivation, team invites, renewal, cancellation and lead mails in Dutch, French and English. The area I own most clearly.',
                    tech: ['HTML email', 'PHP', 'Cron', 'Adyen'],
                },
                {
                    title: 'Valuation reports',
                    description: 'Rent graphs, market insights and regional price evolution in the estimate reports. Traced a PDF timeout to oversized cover images and fixed the cause, and added HEIC photo uploads.',
                    tech: ['PHP', 'Charts', 'Gotenberg'],
                },
                {
                    title: 'Sign-in security and performance',
                    description: 'Two-factor for Google sign-in and passkeys, a fast locality query for the dashboard city filter, and ranking for search results.',
                    tech: ['MySQL', 'Elasticsearch', 'Passkeys'],
                },
            ],
            // level: 3 = day to day, 2 = regularly, 1 = now and then.
            stack: [
                { group: 'Backend', items: [{ name: 'PHP 8', level: 3 }, { name: 'Slim', level: 2 }, { name: 'Composer', level: 2 }] },
                { group: 'Data', items: [{ name: 'MySQL', level: 3 }, { name: 'Elasticsearch / OpenSearch', level: 1 }] },
                {
                    group: 'Front end',
                    items: [
                        { name: 'Next.js', level: 3 }, { name: 'TypeScript', level: 3 }, { name: 'React', level: 3 },
                        { name: 'JavaScript', level: 3 }, { name: 'HTML email', level: 3 }, { name: 'SCSS', level: 2 },
                    ],
                },
                { group: 'Tooling', items: [{ name: 'GitHub', level: 2 }, { name: 'Docker Compose', level: 1 }, { name: 'AWS S3', level: 1 }, { name: 'Gotenberg', level: 1 }] },
                { group: 'AI', items: [{ name: 'Claude', level: 3 }, { name: 'Claude Code', level: 3 }, { name: 'Claude skills', level: 2 }] },
            ],
        },
        {
            company: 'Bizzy',
            logo: '/logos/bizzy.png',
            about: 'B2B business intelligence company in Ghent',
            role: 'Fullstack Developer Intern',
            period: 'April to June 2025',
            since: 'April 2025',
            highlights: [
                {
                    title: 'HubSpot sync',
                    description: 'Syncing contacts, legal entities and vacancies between the Bizzy platform and HubSpot.',
                    tech: ['TypeScript', 'GraphQL', 'HubSpot'],
                },
                {
                    title: 'Knowing where new users come from',
                    description: 'Recording the source of new sign-ups, so the team can see which channels bring users in.',
                    tech: ['React', 'TypeScript', 'MySQL'],
                },
                {
                    title: 'Sidebars and lead feedback',
                    description: 'Worked on product sidebars and a feedback page shown after a user receives a lead.',
                    tech: ['React', 'TypeScript'],
                },
                {
                    title: 'Working in a product team',
                    description: 'First experience in a large codebase with daily stand-ups, Jira tickets and code review.',
                    tech: ['Jira', 'Git', 'GitHub'],
                },
            ],
            stack: [] as { group: string; items: { name: string; level: number }[] }[],
        },
    ],

    education: [
        {
            title: 'Graduate in Programming',
            school: 'Arteveldehogeschool, Ghent',
            period: '2023 – 2025',
            description: 'Fullstack web development: React, Next.js, Node.js, PHP/Laravel, databases and UX prototyping, with real client projects such as Wings of Belgium for the Belgian Air Force.',
        },
        {
            title: 'Bachelor Electronics & ICT',
            school: 'Odisee',
            period: '2020 – 2023',
            description: 'Electronics and ICT fundamentals before switching fully to software development.',
        },
    ],
};

// The CV at /cv (English) and /cv/nl (Dutch), and the PDFs made from them
// (see the note at the top of src/components/CvSheet.tsx). Written in the first person.
export type CvLang = 'en' | 'nl';

export interface CvContent {
    file: string;           // the downloadable PDF in /public
    page: string;           // the route that shows it
    location: string;
    headings: { profile: string; experience: string; projects: string; skills: string; education: string; languagesOther: string; references: string };
    labels: { languages: string; other: string; builtWith: string; print: string; download: string };
    summary: string;
    experience: { company: string; role: string; about: string; period: string; bullets: string[] }[];
    // CV line per project, by slug (projects in src/data/projects.ts). Order is the order on the CV.
    projects: Record<string, string>;
    skills: { group: string; items: string[] }[];
    education: { title: string; school: string; period: string }[];
    languages: string[];
    other: string[];
}

const aiSkills = ['Claude', 'Claude Code', 'Claude skills', 'MCP'];

export interface CvReference {
    name: string;
    role?: Record<CvLang, string>;   // e.g. { en: 'Lead developer, Realo', nl: 'Lead developer, Realo' }
    linkedin: string;
}

export const cv: { photo: string; projectTech: Record<string, string[]>; references: CvReference[] } & Record<CvLang, CvContent> = {
    photo: '/arno-portrait.jpg',   // square head-and-shoulders crop, used on the CV only
    // "Built with" on the CV, where it differs from the project's tech tags: only what Arno has worked with himself.
    projectTech: {
        munto: ['Next.js', 'Electron', 'Node.js', 'SQLite', 'Claude'],
    },
    references: [
        { name: 'Vincent Verlee', linkedin: 'https://www.linkedin.com/in/vincentverlee/' },
    ],

    en: {
        file: '/Arno-Boenders-CV.pdf',
        page: '/cv',
        location: 'Ghent, Belgium',
        headings: { profile: 'Profile', experience: 'Experience', projects: 'Projects', skills: 'Skills', education: 'Education', languagesOther: 'Languages and other', references: 'References' },
        labels: { languages: 'Languages', other: 'Other', builtWith: 'Built with', print: 'Print', download: 'Download PDF' },
        summary:
            'I am a fullstack developer at Realo (part of Immoweb), where I build features with PHP, SQL, JavaScript and React. ' +
            'I work with AI every day, mainly Claude, and build side projects such as Pickly and Munto.',
        experience: [
            {
                company: 'Realo (Immoweb)',
                role: 'Fullstack Developer',
                about: 'Belgian real-estate platform',
                period: 'September 2025 – present',
                bullets: [
                    'Built Realo Pro self-upgrade: agents book extra seats themselves, with a handover to sales.',
                    'Integrated the Belgian government login (CSAM) over OIDC for white-label sites.',
                    'Own the lifecycle and transactional emails, in Dutch, French and English.',
                    'Use Claude daily, and helped integrate and refine the team\'s Claude skills.',
                    'Built address pages for a Next.js rewrite of the front end, later stopped by a management decision.',
                ],
            },
            {
                company: 'Bizzy',
                role: 'Fullstack Developer Intern',
                about: 'B2B business intelligence, Ghent',
                period: 'April 2025 – June 2025',
                bullets: [
                    'Built a HubSpot sync for contacts, companies and vacancies (React, TypeScript, GraphQL).',
                    'Added sign-up source tracking, and worked on product sidebars and a lead feedback page.',
                ],
            },
        ],
        projects: {
            pickly: 'Group polls by link with live results, also usable from Claude as an MCP server.',
            munto: 'Local-first budgeting app for Belgian banks, with AI categorisation through Claude.',
        },
        skills: [
            { group: 'Languages', items: ['PHP', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS', 'SCSS'] },
            { group: 'Frameworks and libraries', items: ['Next.js', 'React', 'Node.js', 'Laravel', 'Slim', 'React Native', 'Vue'] },
            { group: 'Data', items: ['MySQL', 'PostgreSQL', 'SQLite', 'Elasticsearch / OpenSearch', 'GraphQL'] },
            { group: 'AI', items: aiSkills },
            { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'AWS S3', 'Electron', 'Cloudflare Workers'] },
        ],
        education: [
            { title: 'Graduate in Programming', school: 'Arteveldehogeschool, Ghent', period: '2023 – 2025' },
            { title: 'Electronics & ICT (bachelor programme, not completed)', school: 'Odisee', period: '2020 – 2023' },
        ],
        languages: ['Dutch (native)', 'English (fluent)', 'French (basic)'],
        other: ['Driving licence B'],
    },

    nl: {
        file: '/Arno-Boenders-CV-NL.pdf',
        page: '/cv/nl',
        location: 'Gent, België',
        headings: { profile: 'Profiel', experience: 'Werkervaring', projects: 'Projecten', skills: 'Vaardigheden', education: 'Opleiding', languagesOther: 'Talen en overige', references: 'Referenties' },
        labels: { languages: 'Talen', other: 'Overige', builtWith: 'Gebouwd met', print: 'Afdrukken', download: 'Download pdf' },
        summary:
            'Ik ben fullstack developer bij Realo (onderdeel van Immoweb), waar ik features bouw met PHP, SQL, JavaScript en React. ' +
            'Ik werk elke dag met AI, vooral Claude, en bouw zijprojecten zoals Pickly en Munto.',
        experience: [
            {
                company: 'Realo (Immoweb)',
                role: 'Fullstack Developer',
                about: 'Belgisch vastgoedplatform',
                period: 'september 2025 – heden',
                bullets: [
                    'Bouwde de Realo Pro self-upgrade: makelaars boeken zelf extra seats, met overdracht naar sales.',
                    'Integreerde de Belgische overheidslogin (CSAM) via OIDC voor white-label sites.',
                    'Verantwoordelijk voor de lifecycle- en transactionele e-mails, in het Nederlands, Frans en Engels.',
                    'Werk dagelijks met Claude, en hielp de Claude-skills van het team te integreren en verfijnen.',
                    'Bouwde adrespagina\'s voor een Next.js-herschrijving van de front-end, later stopgezet door een managementbeslissing.',
                ],
            },
            {
                company: 'Bizzy',
                role: 'Stagiair Fullstack Developer',
                about: 'B2B business intelligence, Gent',
                period: 'april 2025 – juni 2025',
                bullets: [
                    'Bouwde een HubSpot-sync voor contacten, bedrijven en vacatures (React, TypeScript, GraphQL).',
                    'Voegde tracking van de herkomst van nieuwe gebruikers toe, en werkte aan productzijbalken en een feedbackpagina voor leads.',
                ],
            },
        ],
        projects: {
            pickly: 'Groepspolls via een link met live resultaten, ook te gebruiken vanuit Claude als MCP-server.',
            munto: 'Local-first budgetapp voor Belgische banken, met AI-categorisering via Claude.',
        },
        skills: [
            { group: 'Programmeertalen', items: ['PHP', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS', 'SCSS'] },
            { group: 'Frameworks en libraries', items: ['Next.js', 'React', 'Node.js', 'Laravel', 'Slim', 'React Native', 'Vue'] },
            { group: 'Data', items: ['MySQL', 'PostgreSQL', 'SQLite', 'Elasticsearch / OpenSearch', 'GraphQL'] },
            { group: 'AI', items: aiSkills },
            { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'AWS S3', 'Electron', 'Cloudflare Workers'] },
        ],
        education: [
            { title: 'Graduaat Programmeren', school: 'Arteveldehogeschool, Gent', period: '2023 – 2025' },
            { title: 'Elektronica-ICT (bacheloropleiding, niet afgerond)', school: 'Odisee', period: '2020 – 2023' },
        ],
        languages: ['Nederlands (moedertaal)', 'Engels (vloeiend)', 'Frans (basis)'],
        other: ['Rijbewijs B'],
    },
};

// The typed-in summary at the top of each results page.
export const overviews = {
    all:
        'Arno Boenders is a fullstack developer from Ghent, Belgium. Since September 2025 he has worked at Realo, part of Immoweb, building features with PHP, SQL, JavaScript and React, and using Claude for AI-assisted development. ' +
        'He graduated in Programming at Arteveldehogeschool in 2025. Side projects: Pickly, live group polls by link, and Munto, a local-first budgeting app for Belgian bank accounts.',
    projects:
        'The two most recent are side projects: Pickly, live group polls by link that also runs as an MCP server, and Munto, a local-first budgeting app that reads Belgian bank accounts over PSD2. ' +
        'Earlier work includes Wings of Belgium, a recruitment game for the Belgian Air Force built in a team of four.',
    experience:
        'Since September 2025 Arno has worked as a fullstack developer at Realo, a Belgian real-estate platform that is part of Immoweb (AVIV Group). ' +
        'He works across the whole platform, from the MySQL schema and PHP domain layer to templates and email, and regularly ships features that span three to five repositories. ' +
        'He also built pages for a Next.js and TypeScript rewrite of the front end, which was later stopped by a management decision, and uses Claude daily, helping the team integrate and refine its Claude skills. ' +
        'Before that he did his internship at Bizzy, a B2B business intelligence company in Ghent, working with React, TypeScript and GraphQL.',
    contact:
        'The fastest way to reach Arno is email. He currently works as a fullstack developer at Realo, part of Immoweb, and is open to hearing about fullstack developer roles. ' +
        'He is based in Ghent, Belgium, and works day to day with PHP, MySQL, JavaScript and Claude.',
};

export const faq = [
    { q: 'Is Arno open to work?', a: 'Yes. Open to fullstack developer roles.' },
    { q: 'Where does Arno work?', a: 'At Realo, a Belgian real-estate platform that is part of Immoweb, as a fullstack developer since September 2025.' },
    { q: 'What does Arno build with?', a: 'PHP, MySQL and JavaScript day to day at Realo, with Claude for AI-assisted development. Next.js, TypeScript, React, Node.js, Laravel, Vue and GraphQL in side projects and earlier work.' },
    { q: 'Where did Arno study?', a: 'Graduate in Programming at Arteveldehogeschool, Ghent (2023 to 2025), after a Bachelor in Electronics & ICT at Odisee (2020 to 2023).' },
    { q: 'Where did Arno do his internship?', a: 'At Bizzy, a B2B business intelligence company in Ghent, from April to June 2025.' },
    { q: 'Where is Arno based?', a: 'Ghent, Belgium.' },
];

// Queries the landing page types into its search box and offers as chips.
export const suggestedSearches = ['arno boenders projects', 'arno boenders experience', 'next.js', 'contact arno'];

export const pages = {
    about: {
        query: 'Arno Boenders fullstack developer',
        results: [
            {
                url: profile.linkedin,
                title: 'Arno Boenders - Fullstack Developer | LinkedIn',
                description:
                    'Fullstack development graduate of Arteveldehogeschool. Strong foundation in JavaScript, TypeScript, React, Node.js, Next.js, PHP and CSS, with a focus on clean, user-centric applications.',
                source: 'linkedin',
            },
            {
                url: profile.github,
                title: 'Arno Boenders (@Arno-Boenders) · GitHub',
                description:
                    'Projects in React, TypeScript and backend integrations. From personal experiments to fullstack assignments, the code behind everything on this site.',
                source: 'github',
            },
            {
                url: '/projects',
                title: 'Projects - Arno Boenders',
                description:
                    'Pickly, a live group-poll app at usepickly.com; Munto, a local-first budgeting app for Belgian banks; Wings of Belgium for the Belgian Air Force and more, with screenshots, tech stacks and live demos.',
                source: 'site',
            },
            {
                url: '/experience',
                title: 'Experience - Arno Boenders',
                description: 'Fullstack developer at Realo, part of Immoweb, since September 2025: PHP, MySQL, transactional email and AI-assisted development with Claude.',
                source: 'site',
            },
            {
                url: '/contact',
                title: 'Contact Arno Boenders',
                description: 'Open to fullstack developer roles. Reach out by email or LinkedIn.',
                source: 'site',
            },
        ] satisfies Result[],
    },
    projects: {
        query: 'Arno Boenders projects',
    },
    contact: {
        query: 'Arno Boenders contact',
        results: [
            {
                url: `mailto:arnoboenders@gmail.com`,
                title: 'Email Arno Boenders - arnoboenders@gmail.com',
                description: 'The fastest way to reach Arno for job opportunities, collaborations or project inquiries. Open to fullstack development roles.',
                source: 'email',
            },
            {
                url: profile.linkedin,
                title: 'Arno Boenders - LinkedIn',
                description: 'Connect on LinkedIn for his work history, project updates and professional achievements.',
                source: 'linkedin',
            },
            {
                url: profile.github,
                title: 'Arno Boenders - GitHub',
                description: 'Browse the code, follow along with new projects, or open an issue on any of them.',
                source: 'github',
            },
        ] satisfies Result[],
    },
};
