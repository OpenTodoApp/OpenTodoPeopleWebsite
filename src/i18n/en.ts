// The site's words in English. it.ts has the same shape (checked by `npm run check`). Strings that end up as HTML are named
// *Html; {placeholders} are filled where the string is used. The features' words are in src/lib/features.ts, and in Italian
// in features.it.ts.
export const en = {
  chrome: {
    skip: 'Skip to content', main: 'Main', menu: 'Menu', demo: 'Try the demo', run: 'Run it yourself',
    ecosystem: 'The OpenTodo ecosystem', groupEcosystem: 'Ecosystem', fit: 'How they fit',
    nav: { features: 'Features', learn: 'Learn', run: 'Run it', agents: 'For agents', docs: 'Docs', blog: 'Blog', support: 'Support' },
    install: 'Install',
    tagline: 'The people who matter, remembered. On your own server.',
    madeByHtml: 'Made by the people who make <a href="{opentodo}">OpenTodo</a>.',
    groupProject: 'Project', community: 'Community',
    supportPeople: 'Support People', contact: 'Contact', source: 'Source code', changelog: 'Changelog', plan: 'Plan', security: 'Security',
    coffee: 'Buy me a coffee', sponsor: 'Sponsor', sponsorOn: 'Sponsor on GitHub', merch: 'Merch',
    contributors: '© {year} the OpenTodo contributors', appLicence: 'App AGPL-3.0', siteLicence: 'Site MIT', siteSource: 'Site source', privacy: 'Privacy',
    counted: 'Visits counted with self-hosted Umami, no cookies.',
  },
  home: {
    title: 'OpenTodo People: the people who matter, remembered',
    description: 'OpenTodo People is a personal CRM you host yourself: when you last spoke, what to ask next time, birthdays and promises. A few people to say hello to each day, and it ends. Free and open source, from the makers of OpenTodo.',
    pillHtml: 'An app of the <strong>OpenTodo</strong> ecosystem',
    h1: 'The people who matter,', h1b: 'remembered.',
    lede: 'When you last spoke, what to ask next time, what you promised. Open source, on your own server, like OpenTodo.',
    wideAlt: 'OpenTodo People on a computer: Today, with an appointment to confirm and three people to say hello to', phoneAlt: 'Orbit on a phone: people as faces on rings around you, closer or further by when you last spoke',
    three: {
      capture: { title: 'Write it as you would say it.', text: 'One sentence becomes a moment, a promise and something to ask next time. No AI needed.', alt: 'A sentence about a dinner on a phone, read as a moment of yesterday, a promise for Friday and something for next time' },
      person: { title: 'Before you see someone.', text: 'One page says how they are, what you spoke of and what you meant to ask.', alt: 'The page of Marta: how to reach her, for next time, promises, dates and who is close to her' },
      today: { title: 'A few hellos a day.', text: 'Whom you have not heard from for a while, at the rhythm you chose. No scores, and nothing is ever overdue.', alt: 'Today on a phone: did you meet Nina, and two people to say hello to' },
    },
    yours: 'About them, so only yours.',
    promises: { server: 'On your server, one container', telemetry: 'No telemetry, no tracking', ai: 'Your AI, or none at all', out: 'Everything goes out: vCard, CSV, JSON, photos', source: 'Open source, AGPL-3.0' },
    end: 'Who would you like to hear from?', every: 'Every feature',
  },
  features: {
    title: 'Features of OpenTodo People',
    description: 'Everything OpenTodo People does, {count} features with screens of the real app, and how to reach each one from the REST API, the MCP server and the otpe command line.',
    h1: 'Everything People does.',
    groups: 'Groups of features', reach: 'API, MCP and command line',
    end: 'Try it with people we made up.', agents: 'People and your agents',
  },
  run: {
    title: 'Run it yourself',
    description: 'OpenTodo People is one program with its database inside: one Docker command, or a card for your platform, from Umbrel and Unraid to Coolify, Kubernetes and a Debian package.',
    h1: 'One container, on your server.',
    lede: 'People is a Go server with SQLite and the app inside, like OpenTodo. No other service, no required variable, nothing sent anywhere but to what you connect.',
    docker: 'With Docker', dockerHtml: 'Open <code>http://localhost:8082</code>: port 8082, so People can sit beside OpenTodo on 8080. Nothing to build: the image, the packages and the programs come with every release.',
    platform: 'Or on your platform', cards: 'Install, one card per platform',
    // The names of the groups of src/lib/install.ts, by id; the others keep theirs.
    groups: {} as Record<string, string>,
    account: 'Make your account', accountHtml: 'The first time, People asks for a setup code: the one you chose (<code>OTPE_SETUP_CODE</code>), the one your platform made, or the one in the log after <code>code=</code>. Then enter your name, email address and a password: that is your account. A server is for one person: whoever else wants People runs their own.',
    variables: 'Variables', optional: 'All optional.', variable: 'Variable', byDefault: 'Default', does: 'What it does',
    // [name, default, what it does]; `code` is shown as code.
    vars: [
      ['OTPE_PUBLIC_URL', 'the one in use', 'The address people open, such as `https://people.example.com`. Leave it empty at home. Set it on a server the internet reaches: changes from any other address are then refused.'],
      ['OTPE_DATA_DIR', '/data', 'Where the database is, and in `secrets/` the AI’s keys and the passwords and tokens of what you connect.'],
      ['OTPE_ADDR', ':8080', 'Where the server listens.'],
      ['OTPE_SETUP_CODE', 'in the log', 'The code that makes your account, 12 characters or more. Without it, a new one is in the log at each start.'],
      ['OTPE_ALLOW_PRIVATE', 'false', '`true` lets the server reach calendars, address books, webhooks and an OpenTodo on its own network, such as a home server’s.'],
      ['OTPE_OIDC_ISSUER, OTPE_OIDC_CLIENT_ID, OTPE_OIDC_CLIENT_SECRET', 'none', 'Your OpenID Connect provider, to sign in with it. Needs `OTPE_PUBLIC_URL`.'],
      ['OTPE_BACKUPS', '7', 'How many daily backups to keep in `/data/backups`; `0` turns them off.'],
      ['OTPE_LOG_LEVEL, OTPE_LOG_FORMAT', 'info, text', '`debug` adds a line per request; `json` for log collectors.'],
      ['OTPE_METRICS_TOKEN', 'none', 'A token that reads `/metrics`, for Prometheus, and nothing else.'],
      ['OTPE_OTLP_URL, OTPE_OTLP_HEADERS', 'none', 'An OpenTelemetry collector to send traces to.'],
      ['OTPE_DEMO', 'false', '`true` on a public demo: a People of their own for a day for each visitor, with made-up people and a pretend AI.'],
    ],
    ai: 'The AI, if you want one',
    aiHtml: [
      'You set it up in <strong>Settings → AI</strong>: Anthropic, OpenAI, Google Gemini, Ollama, or any server that speaks the OpenAI chat completions protocol. The key stays on your server and is never shown again. It answers when you ask and does nothing on its own. The names, moments and notes a question needs go to the provider, never what you marked private. At most 20 requests a minute.',
      'For Ollama in Docker, the address is usually <code>http://host.docker.internal:11434/v1</code>, not <code>localhost</code>.',
    ],
    backup: 'Back up', backupHtml: 'Everything is in <code>/data</code>. People copies its database and secrets to <code>/data/backups</code> once a day and keeps the newest seven; copy that folder somewhere else too. <code>opentodopeople restore</code> brings one back, with the server stopped.',
    besideHtml: '<strong>Already run OpenTodo?</strong> People sits next to it the same way: its own container, its own domain, the same habits. It keeps its own data and does not need an OpenTodo server. Link the two and your promises become tasks.',
  },
  support: {
    title: 'Support OpenTodo People', description: 'People is free and open source, like every app of the OpenTodo ecosystem. How you can help if you\'d like to.',
    h1: 'Support People',
    ledeHtml: '<strong>People is free, and it will stay free.</strong> Like OpenTodo, Family and Read, it is open source, with no paid tier, no "pro" features and no ads. What you give goes to the whole OpenTodo ecosystem: its servers, its domains and the AI that helps build it.',
    note: [
      'I\'ve been building on other people\'s open-source work for years: their tools, their answers, their evenings and weekends. OpenTodo is my way of giving some of that back.',
      'It\'s free, and nothing is locked behind a donation. If it\'s useful to you and you\'d like to chip in, your support helps pay for the servers, the demos and the app store fees, and it buys me a few more evenings to work on it. If you can\'t, that\'s completely fine. Enjoy the app.',
    ],
    monthly: 'Both take a one-off amount or a monthly membership.', costs: 'What it costs to run',
    other: 'Other ways to help',
    waysHtml: {
      star: 'A star on <a href="{repo}" data-star>GitHub</a>, so other people find it',
      tell: 'Telling a friend, or writing about how you use it',
      bug: '<a href="{repo}/issues">Reporting a bug</a> or suggesting a feature',
      docs: 'Improving the docs, or sending a pull request',
      hello: 'Saying hello on <a href="{discord}">Discord</a>',
      merch: '<a href="{merch}" data-merch>Wearing it</a>: tees, mugs and totes from the OpenTodo shop',
    },
    thanks: 'Thank you for being here.',
  },
  contact: {
    title: 'Contact',
    description: 'How to reach those who make OpenTodo People, by email or on GitHub.',
    h1: 'Contact', write: 'Write to us',
    waysHtml: [
      'Problems and ideas: <a href="{repo}/issues">GitHub issues</a>.',
      'A security problem: <a href="{security}">report it privately</a>.',
    ],
    // A heading, then its text.
    sections: [
      ['Who makes People', 'OpenTodo People is the personal CRM of the <a href="https://open-todo.app">OpenTodo</a> family of apps. The OpenTodo project makes it, and its <a href="{repo}">source code</a> is public.'],
      ['Somebody wrote about you?', 'People runs on the servers of those who use it, and the project cannot see what they write. Ask the person who keeps it.'],
    ] as [string, string][],
  },
  impressum: {
    description: 'The legal notice (Impressum) of people.open-todo.app: who is responsible for this website, their postal address and the email address to reach them.',
    lede: 'The legal notice of people.open-todo.app: who is responsible for this website and how to reach them.',
    privacyHtml: 'What this website does with your data is in the <a href="{privacy}">privacy policy</a>.',
  },
  privacy: {
    title: 'Privacy policy',
    description: 'What OpenTodo People, its demo and this website do with your data and that of the people you write about: it stays on your server, and nothing is sent to the developer or to third parties.',
    h1: 'What you write about people stays with you.',
    lede: 'OpenTodo People is software you run yourself. The developer runs no service that your people pass through, and the app sends nothing to the developer or to anyone else. This policy covers the app, the server, the public demo and this website. Last updated on {date}.',
    apps: 'The app and your server',
    appsHtml: [
      '<strong>Where your data goes:</strong> to your server, which you run, and nowhere else. The app in your browser or on your phone talks only to it.',
      '<strong>Collected by the developer:</strong> nothing. No analytics, no crash reporting, no advertising, no third-party code.',
      '<strong>On your device:</strong> a copy to read without a network, which you can turn off there. Signing out deletes it.',
      '<strong>What you connect:</strong> your server connects only to what you set up: an OpenTodo, an OpenTodo Read, your calendars and address books, webhooks, and an AI if you want one. The AI gets what a question needs when you ask it, never what you marked private.',
      '<strong>Notifications:</strong> encrypted for your browser. Its maker (Google, Apple, Mozilla…) sees the device and the time, never the text.',
      '<strong>Deleting:</strong> what you remove can be brought back for 30 days. <strong>Erase for good</strong> erases someone at once, with all that was written about them.',
    ],
    // A heading, then its text.
    sections: [
      ['The people you write about', 'You decide what to write about others, on your own server, for yourself. In the European Union, notes kept for purely personal use are outside the GDPR; if you use People for your work, you are responsible for that data as with any address book.'],
      ['The public demo', 'The demo at <a href="{demo}">demo-people.open-todo.app</a> gives each visitor a private, short-lived copy with made-up people. It needs no sign-up, and copies are deleted after a day. Please don\'t write about anyone real there.'],
      ['This website', 'people.open-todo.app counts page views with a self-hosted instance of Umami, and how often visitors open a demo, another OpenTodo website, GitHub or Buy Me a Coffee, or copy a command (never what they copy). It sets no cookies and stores no personal data or IP addresses, and the counts are kept only on the developer\'s own server. The app you run and its demo count nothing. Cloudflare may carry the traffic of this site, the demo and that server and, to do so, sees each visitor\'s IP address. The site loads no other third-party scripts.'],
      ['Changes and contact', 'When this policy changes, the date above changes with it, and the history is public in <a href="{siteRepo}">the website\'s repository</a>. For questions, open an issue on <a href="{repo}/issues/new">the app\'s issue tracker</a>.'],
    ] as [string, string][],
  },
  guide: {
    title: 'Guide', description: 'What each part of OpenTodo People is for and how to use it: Today, writing something down, promises, circles, Orbit, contacts, calendars and the AI.',
    lede: 'What each part of People is for. The question mark beside a title in the app opens the same pages.', next: 'Next:',
  },
};
export type Words = typeof en;
