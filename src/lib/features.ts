// Every feature of People on the app's main branch, for /features/: what it does, a real screen, and how
// to reach it besides the app (REST API, MCP tool, otpe command). Names come from the app's code
// (internal/server routes and mcp.go, cmd/otpe). A feature kept to the app on purpose says why in `only`.
import { FEATURES_IT, GROUPS_IT } from '../i18n/features.it';
import type { Lang } from '../i18n';

export interface Access { api?: string[]; mcp?: string[]; cli?: string[]; only?: string }
export interface Feature { id: string; title: string; text: string; /** A page of the app's guide, or an address. */ guide: string; /** A picture of the app, or an icon in its place. */ shot?: string; alt?: string; icon?: string; /** Two columns. */ wide?: boolean; /** The picture shows its lower half. */ end?: boolean; access: Access }
export interface Group { id: string; title: string; features: Feature[] }

export const GROUPS: Group[] = [
  {
    id: 'day', title: 'Each day',
    features: [
      { id: 'hello', title: 'A few hellos a day', text: 'Whom you have not heard from for a while, given the rhythm you chose, with what you wanted to ask. The list is short, and it ends.', guide: 'today', shot: 'wide-today', alt: 'Today on a computer: did you meet Nina, then three people to say hello to', wide: true,
        access: { api: ['GET /api/v1/today', 'POST /api/v1/today/more', 'POST /api/v1/people/{id}/rest'], mcp: ['get_today', 'more_hellos', 'not_now'], cli: ['otpe today', 'otpe today -more', 'otpe rest WHO -days N'] } },
      { id: 'capture', title: 'Write it as you would say it', text: '“Dinner with Nina yesterday, I’ll send her the recipe by Friday.” It becomes a moment and a promise, shown before it is kept. Plain rules, no AI, in English and Italian.', guide: 'capture', shot: 'phone-capture', alt: 'A sentence on a phone, read as a moment of yesterday, a promise for Friday and something for next time',
        access: { api: ['POST /api/v1/capture', 'POST /api/v1/capture/save'], mcp: ['read_sentence', 'save_items'], cli: ['otpe add SENTENCE', 'otpe add -look SENTENCE'] } },
      { id: 'met', title: 'Did you meet?', text: 'After an appointment with someone you know, one question. Yes keeps it as a moment, no forgets it.', guide: 'calendars', shot: 'phone-today', alt: 'Today on a phone: Did you meet? Lunch with Nina, Yes, keep it, or No',
        access: { api: ['GET /api/v1/appointments', 'POST /api/v1/appointments/{id}/keep'], mcp: ['list_appointments', 'keep_appointment'], cli: ['otpe appointments', 'otpe appointments -keep ID'] } },
      { id: 'plan', title: 'Plan to meet', text: 'From someone’s page to your calendar: what, when and where. In iCloud, Fastmail or Nextcloud, or as a file for any other. Nobody gets an invitation.', guide: 'calendars', shot: 'phone-plan', alt: 'Plan to meet on a phone: what, day, time, how long and where',
        access: { api: ['POST /api/v1/plans', 'DELETE /api/v1/plans/{uid}'], mcp: ['plan_meeting', 'cancel_meeting'], cli: ['otpe plan WHO -day DAY -calendar NAME'] } },
      { id: 'dates', title: 'Birthdays and dates, in time', text: 'Birthdays, anniversaries and any date that counts, some days before, so there is time for a present. Also as a calendar to subscribe to.', guide: 'today', shot: 'phone-coming', alt: 'Today on a phone: whom you see today, birthdays coming up and promises',
        access: { api: ['GET /api/v1/dates', 'POST /api/v1/people/{id}/dates'], mcp: ['upcoming_dates', 'add_date'], cli: ['otpe dates', 'otpe date WHO ON'] } },
      { id: 'promises', title: 'Promises, both ways', text: 'What you said you would do, and what they said. Tick it when it is kept.', guide: 'promises', shot: 'phone-promises', alt: 'Promises on a phone: four of yours with their days, and one of theirs',
        access: { api: ['GET /api/v1/notes', 'PATCH /api/v1/notes/{id}'], mcp: ['list_notes', 'add_note', 'change_note'], cli: ['otpe notes -kind promise', 'otpe done ID'] } },
      { id: 'notice', title: 'One notification, at your hour', text: 'Whom to greet, whom you see and what is coming, in one gentle message. On a day with nothing, nothing.', guide: 'notifications', shot: 'phone-notifications', alt: 'Settings, Notifications, on a phone: allow this device, and at what time',
        access: { only: 'Each device allows them in the app, for itself.' } },
    ],
  },
  {
    id: 'people', title: 'People',
    features: [
      { id: 'matters', title: 'What is open between you', text: 'What you are waiting on from them, what to talk about, and what is yours to do: your notes and your OpenTodo tasks together, on one page to tick while you talk. They need no account.', guide: 'matters', shot: 'wide-talk', alt: 'When you talk with Yusuf, on a computer: to talk about, waiting on Yusuf and yours to do, with tasks from OpenTodo among them', wide: true,
        access: { api: ['GET /api/v1/matters', 'GET /api/v1/opentodo/tasks'], mcp: ['open_matters', 'find_tasks', 'link_task'], cli: ['otpe matters WHO', 'otpe tasks -for WHO ID'] } },
      { id: 'person', title: 'A page for each person', text: 'How to reach them, what to ask next time, what to remember, dates, who is close to them, gift ideas, and everything that happened between you.', guide: 'people', shot: 'wide-story', alt: 'The page of Marta on a computer: promises, things to remember and moments, with her dates, ties and gift ideas beside', wide: true,
        access: { api: ['GET /api/v1/people/{id}', 'PATCH /api/v1/people/{id}', 'POST /api/v1/moments'], mcp: ['get_person', 'change_person', 'add_moment'], cli: ['otpe person WHO', 'otpe set WHO FLAGS', 'otpe moment WHO'] } },
      { id: 'life', title: 'What changed in their lives', text: 'A move, a new job, a wedding, a child, a loss. The year is enough when you know no more. When it is time to say hello, there is something to ask.', guide: 'diary', shot: 'phone-life', alt: 'The page of Marta on a phone: her new studio, a wedding in 2023, a studio opened in 2021 and a move in 2018',
        access: { api: ['GET /api/v1/moments?life=1', 'POST /api/v1/moments'], mcp: ['add_moment', 'list_moments'], cli: ['otpe moment WHO -kind job -day 2024', 'otpe moments -life'] } },
      { id: 'diary', title: 'A diary, with its photos', text: 'Everything that happened, month by month, or only the photos as an album. Where a photo was taken is never kept.', guide: 'diary', shot: 'wide-diary', alt: 'The diary on a computer: calls and visits of December, with who was there', wide: true,
        access: { api: ['GET /api/v1/moments', 'POST /api/v1/moments/{id}/photos'], mcp: ['list_moments'], cli: ['otpe moments -photos', 'otpe moment WHO -photo FILE'] } },
      { id: 'memories', title: 'In other years', text: 'At the end of Today, a moment of these days in a year before. Never a loss, nor someone who died. One switch turns it off.', guide: 'diary', shot: 'phone-memories', alt: 'Today on a phone: an evening in Lisbon of a year ago, with its photo',
        access: { api: ['GET /api/v1/memories'], mcp: ['memories'], cli: ['otpe memories'] } },
      { id: 'circles', title: 'Circles, with a rhythm', text: 'Family, climbing, old colleagues: who belongs together, and how often you like to be in touch. One person can have a rhythm of their own.', guide: 'circles', shot: 'phone-circles', alt: 'Circles on a phone, each with its people and how often',
        access: { api: ['GET /api/v1/circles', 'POST /api/v1/circles'], mcp: ['list_circles', 'add_circle', 'change_circle'], cli: ['otpe circles', 'otpe circles -add NAME -every DAYS'] } },
      { id: 'orbit', title: 'Orbit', text: 'Everyone around you in one picture. Someone you just saw is near; with time they drift outwards. Lines show who knows whom. A picture, not a score.', guide: 'orbit', shot: 'wide-orbit', alt: 'Orbit on a computer: faces on rings around you, and the list of who is furthest away', wide: true,
        access: { api: ['GET /api/v1/people'], mcp: ['list_people'], cli: ['otpe people quiet:3m'] } },
      { id: 'places', title: 'Places', text: 'Who lives where, and what time it is there: for a trip, or before you call.', guide: 'places', shot: 'phone-places', alt: 'Places on a phone: people under Milan, Berlin and Bologna, with the time in each',
        access: { api: ['GET /api/v1/people'], mcp: ['list_people'], cli: ['otpe people place:lisbon'] } },
      { id: 'search', title: 'Search by what you remember', text: '“The one who plays the sax.” People, moments and notes at once, with filters such as circle:friends quiet:3m.', guide: 'search', shot: 'wide-search', alt: 'A search for Lisbon: two people, a promise and moments', wide: true,
        access: { api: ['GET /api/v1/search'], mcp: ['search'], cli: ['otpe search WORDS', 'otpe people circle:friends quiet:3m'] } },
      { id: 'private', title: 'Private, really', text: 'Mark someone, or a single note, as private: agents, the AI, your phone’s contacts, webhooks and the calendar never see it. Not even that it exists.', guide: 'privacy', icon: 'lock',
        access: { only: 'Only you mark it, in the app: a token cannot see what is private, so it cannot change it either.' } },
    ],
  },
  {
    id: 'yours', title: 'Yours',
    features: [
      { id: 'fields', title: 'A page made your way', text: 'Turn the parts of the page on and off, order them, and add details of your own: what they eat, their shoe size, whatever you want to find again.', guide: 'customise', shot: 'phone-page', alt: 'Settings, Someone’s page: the parts of the page with a switch and arrows to order them',
        access: { api: ['GET /api/v1/fields', 'POST /api/v1/fields', 'PATCH /api/v1/choices'], mcp: ['list_fields', 'add_field', 'set_choices'], cli: ['otpe fields -add NAME', 'otpe choices -set hellos=3'] } },
      { id: 'themes', title: 'Light, dark and your theme', text: 'OpenTodo’s themes, one for the day and one for the night, or one you made.', guide: 'themes', shot: 'phone-themes', alt: 'Settings, Appearance: light or dark, and a theme for each',
        access: { api: ['GET /api/v1/appearance', 'PATCH /api/v1/appearance'], mcp: ['appearance', 'set_appearance', 'add_theme'], cli: ['otpe theme dark', 'otpe theme -file FILE'] } },
      { id: 'phone', title: 'On your phone, also offline', text: 'Install it from the browser. Without a network your people are there to read, and a sentence you write waits and is kept when the server answers again.', guide: 'phone', shot: 'phone-person', alt: 'The page of Marta on a phone',
        access: { only: 'The app on your phone. An agent has its tools, and otpe its commands.' } },
      { id: 'close', title: 'From nine hundred to forty', text: 'After an import, one person at a time, those you meet first: into a circle, or left alone. Stop when you like.', guide: 'circles', shot: 'phone-close', alt: 'One person at a time on a phone, with the circles to choose from',
        access: { api: ['GET /api/v1/people/loose', 'POST /api/v1/people/many'], mcp: ['people_without_circle'], cli: ['otpe people is:loose'] } },
      { id: 'tidy', title: 'Twice the same person', text: 'People finds who may be there twice and makes one of two without losing a word.', guide: 'tidy', shot: 'phone-tidy', alt: 'Tidy: two entries for Marta with the same email, Make them one or Two people',
        access: { api: ['GET /api/v1/tidy', 'POST /api/v1/people/{id}/merge'], mcp: ['list_duplicates', 'merge_people', 'keep_apart'], cli: ['otpe tidy', 'otpe merge WHO WHO'] } },
      { id: 'undo', title: 'Every change can be undone', text: 'The history says what changed and who did it, you, an agent or a phone, and takes it back for 30 days.', guide: 'tidy', icon: 'rotate-ccw',
        access: { api: ['GET /api/v1/history', 'POST /api/v1/history/{id}/undo'], mcp: ['history', 'undo'], cli: ['otpe history', 'otpe undo'] } },
      { id: 'data', title: 'In and out, any time', text: 'Bring in contacts, Google, LinkedIn, Dex, Clay or Monica, and see them before anything is written. Take everything out as vCard, CSV or JSON, or with the photos in an archive that another People reads.', guide: 'data', shot: 'phone-data', alt: 'Settings, Your data: choose a file to bring people in, or download everything',
        access: { api: ['GET /api/v1/export', 'POST /api/v1/import'], mcp: ['export_people'], cli: ['otpe import FILE -preview', 'otpe export -format vcf'] } },
      { id: 'backups', title: 'A backup every day', text: 'Seven are kept on your server. One now with a command, and a restore that checks every file first.', guide: 'https://github.com/OpenTodoApp/OpenTodoPeople/blob/main/docs/backups.md', icon: 'shield-check',
        access: { api: ['GET /api/v1/backups', 'POST /api/v1/backups'], mcp: ['list_backups', 'make_backup'], cli: ['otpe backups', 'otpe backup'] } },
    ],
  },
  {
    id: 'connect', title: 'Connect',
    features: [
      { id: 'opentodo', title: 'With OpenTodo', text: 'Your promises become tasks with their day, the people in your calendar are recognised, and done on one side is done on the other. A label with someone’s name puts a task on their page.', guide: 'opentodo', shot: 'wide-opentodo', alt: 'Settings, OpenTodo: promises become tasks, your calendar knows people, done once is done', wide: true,
        access: { api: ['GET /api/v1/opentodo', 'POST /api/v1/opentodo/sync', 'PUT /api/v1/opentodo/choices'], mcp: ['opentodo_state', 'sync_opentodo', 'set_opentodo_choices'], cli: ['otpe opentodo', 'otpe opentodo -sync'] } },
      { id: 'contacts', title: 'The contacts of your phone', text: 'People is an address book for iPhone, Android and computers, over CardDAV: a change on either side reaches the other. Or it reads the one you have in iCloud, Fastmail or Nextcloud: everyone, or only those you choose.', guide: 'contacts', shot: 'phone-contacts', alt: 'Settings, Contacts: connect a phone, or an address book elsewhere',
        access: { api: ['GET /api/v1/books', 'POST /api/v1/links/read'], mcp: ['list_address_books', 'read_links_now'], cli: ['otpe links', 'otpe links -now'] } },
      { id: 'calendars', title: 'Your calendars', text: 'iCloud, Fastmail, Nextcloud or any CalDAV account, choosing which calendars; Google and Outlook by their secret address. Only appointments with people you know are kept.', guide: 'calendars', shot: 'phone-calendars', alt: 'Settings, Calendars: an account or a secret address to read from, and everybody’s dates as a calendar',
        access: { api: ['GET /api/v1/calendars', 'POST /api/v1/links/read'], mcp: ['list_calendars', 'read_links_now'], cli: ['otpe links', 'otpe appointments'] } },
      { id: 'read', title: 'With OpenTodo Read', text: 'On Tom’s page, the articles you kept about what Tom likes: something to send, or to talk about. Read is never told for whom.', guide: 'read', icon: 'book-open',
        access: { api: ['GET /api/v1/people/{id}/reading'], mcp: ['reading_for'], cli: ['otpe reading WHO'] } },
      { id: 'ai', title: 'Your AI, or none', text: 'Ask who plays the sax, get ready before a dinner, draft a message. Anthropic, OpenAI, Gemini or a model at home with Ollama; it answers when asked and never writes, sends or judges.', guide: 'ai', icon: 'sparkles',
        access: { api: ['POST /api/v1/ask', 'POST /api/v1/people/{id}/brief', 'POST /api/v1/people/{id}/draft'], mcp: ['ask_people', 'prepare_for', 'draft_message'], cli: ['otpe ask QUESTION', 'otpe brief WHO', 'otpe draft WHO'] } },
      { id: 'claude', title: 'People in Claude', text: '“I had lunch with Yusuf, his sister is getting married.” Claude writes it down, on the web, on your phone, or in Claude Code with a plugin.', guide: '/docs/claude/', icon: 'bot',
        access: { api: ['POST /api/v1/capture/save', 'GET /api/v1/today'], mcp: ['save_items', 'get_today', 'search'], cli: ['otpe skill', 'otpe mcp'] } },
      { id: 'agents', title: 'Connected apps', text: 'Each agent or script has its own token, that can be made to only read. None can change your account, see what is private or erase someone for good.', guide: 'agents', shot: 'wide-apps', alt: 'Settings, Connected apps: Claude, Claude Code, another assistant, the command line, contacts, a script, and webhooks', wide: true,
        access: { only: 'You make tokens in the app. Then: the REST API with a Bearer token, the MCP server at /mcp, otpe login, and the plugin for Claude Code.' } },
      { id: 'integrations', title: 'With what you already use', text: 'Recipes to write from an iPhone by voice, see today in Home Assistant, or start something in n8n.', guide: 'integrations', icon: 'blocks',
        access: { api: ['POST /api/v1/capture', 'POST /api/v1/capture/save', 'GET /api/v1/today'], mcp: ['read_sentence', 'get_today'], cli: ['otpe add SENTENCE', 'otpe today'] } },
      { id: 'webhooks', title: 'Webhooks', text: 'A signed message to your own address when something changes: what and whose, never the words. For n8n, Home Assistant or a script.', guide: 'agents', icon: 'send',
        access: { only: 'A webhook sends news of your people elsewhere, so you add it yourself in the app.' } },
      { id: 'signin', title: 'Sign in with your provider', text: 'Any OpenID Connect provider you run, with its second factor and passkeys. Only the account you connect comes in.', guide: 'account', icon: 'key-round',
        access: { only: 'You connect it in the app. Agents and otpe go on with their own tokens.' } },
      { id: 'health', title: 'A server to keep an eye on', text: '/readyz, /metrics for Prometheus, traces and a log of requests, and none of it says whom you know.', guide: 'https://github.com/OpenTodoApp/OpenTodoPeople/blob/main/docs/observability.md', icon: 'server',
        access: { api: ['GET /api/v1/health'], mcp: ['server_health'], cli: ['otpe health'] } },
    ],
  },
];

/** The features in the words of a language; a missing one fails the build. */
export const groupsIn = (lang: Lang): Group[] => (lang === 'en' ? GROUPS : GROUPS.map((g) => {
  const words = GROUPS_IT[g.id];
  if (!words) throw new Error(`features.it.ts: no words for the group ${g.id}`);
  return { ...g, ...words, features: g.features.map((f) => {
    const { only, ...own } = FEATURES_IT[f.id] ?? {};
    if (!own.title || Boolean(own.alt) !== Boolean(f.alt) || Boolean(only) !== Boolean(f.access.only)) throw new Error(`features.it.ts: the words for ${f.id} are missing or incomplete`);
    return { ...f, ...own, access: f.access.only ? { ...f.access, only } : f.access };
  }) };
}));
