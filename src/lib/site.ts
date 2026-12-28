// Every address the site links to, in one place. Facts about the app come from its repository
// (README.md, docs/coolify.md, PLAN.md); re-read them when the app changes.
export const SITE = {
  name: 'OpenTodo People',
  url: 'https://people.open-todo.app',
  demo: 'https://demo-people.open-todo.app',
  repo: 'https://github.com/OpenTodoApp/OpenTodoPeople',
  siteRepo: 'https://github.com/OpenTodoApp/OpenTodoPeopleWebsite',
  /** The address the app's own feedback page uses (web/src/settings/feedback.ts in the app repository). */
  email: 'info@open-todo.app',
  coolify: 'https://github.com/OpenTodoApp/OpenTodoPeople/blob/main/docs/coolify.md',
  changelog: 'https://github.com/OpenTodoApp/OpenTodoPeople/blob/main/CHANGELOG.md',
  security: 'https://github.com/OpenTodoApp/OpenTodoPeople/blob/main/SECURITY.md',
  plan: 'https://github.com/OpenTodoApp/OpenTodoPeople/blob/main/PLAN.md',
  coffee: 'https://buymeacoffee.com/pixari',
  sponsor: 'https://github.com/sponsors/pixari',
  // Plain links, as on OpenTodo's website: nothing is loaded from these services.
  merch: 'https://opentodo.myspreadshop.de',
  discord: 'https://discord.gg/mmSsuCRduD',
  x: 'https://x.com/opentodoapp',
  openTodoSupport: 'https://open-todo.app/support/',
  /** Self-hosted Umami (no cookies), as OpenTodo's website: this website only; the app never loads analytics. */
  analytics: { src: 'https://analytics.pixari.dev/script.js', websiteId: '2d136e72-41a7-4c2d-95a9-038679fe3747' },
};

/** Who is responsible for the site, for /impressum/ (the legal notice), as the maintainer gave it. The project's websites carry the same one. */
export const IMPRESSUM = {
  name: 'OpenTodo — Raffaele Pizzari',
  address: ['c/o Online-Impressum 14658', 'Europaring 90', '53757 Sankt Augustin'],
  email: 'info@open-todo.app',
};

/** The OpenTodo ecosystem: one look, one way to run, one set of promises. People is one of four. */
export const ECOSYSTEM = [
  {
    id: 'opentodo',
    name: 'OpenTodo',
    what: 'Tasks',
    line: 'The task manager you host yourself: projects, reminders, sharing, offline on every device.',
    href: 'https://open-todo.app',
    demo: 'https://demo.open-todo.app',
    repo: 'https://github.com/OpenTodoApp/OpenTodo',
  },
  {
    id: 'family',
    name: 'OpenTodo Family',
    what: 'Home',
    line: 'For people who live together: chores, shopping by aisle, meals and lists, on your OpenTodo server.',
    href: 'https://family.open-todo.app',
    demo: 'https://demo-family.open-todo.app',
    repo: 'https://github.com/OpenTodoApp/OpenTodoFamily',
  },
  {
    id: 'read',
    name: 'OpenTodo Read',
    what: 'Reading',
    line: 'A long-term memory for what you follow, with an AI that reads first.',
    href: 'https://read.open-todo.app',
    demo: 'https://demo-read.open-todo.app',
    repo: 'https://github.com/OpenTodoApp/OpenTodoRead',
  },
  {
    id: 'people',
    name: 'OpenTodo People',
    what: 'People',
    line: 'The people who matter, remembered: when you last spoke, what to ask next, what you promised.',
    href: '/',
    demo: 'https://demo-people.open-todo.app',
    repo: 'https://github.com/OpenTodoApp/OpenTodoPeople',
  },
] as const;

/** How the apps fit together: one page for all of them, on OpenTodo's website, in English. */
export const ECOSYSTEM_PAGE = 'https://open-todo.app/ecosystem/';
export type AppId = (typeof ECOSYSTEM)[number]['id'];

/** The ecosystem's one blog, on OpenTodo's website, in English. People's posts go there. */
export const BLOG = 'https://open-todo.app/blog/';

/** The header's destinations; their names are in src/i18n/ under the same ids. */
export const NAV = [
  { id: 'features', href: '/features/' },
  { id: 'learn', href: '/learn/' },
  { id: 'run', href: '/run/' },
  { id: 'agents', href: '/agents/' },
  { id: 'docs', href: '/docs/' },
  { id: 'blog', href: BLOG },
  { id: 'support', href: '/support/' },
] as const;

/** The maintainer (as OpenTodo's website, src/content/authors.json). */
export const AUTHORS = {
  raffaele: { name: 'Raffaele Pizzari', url: 'https://pixari.dev' },
} as const;
