# people-website Specification

## Purpose
The public website of OpenTodo People at people.open-todo.app: what People does, how to run it, how agents use it, and that it is an app of the OpenTodo ecosystem.

## Requirements

### Requirement: People is visibly part of the OpenTodo ecosystem
Every page SHALL open with the ecosystem bar, above the header: the marks and names of OpenTodo, Family, Read and People, People marked as the current one, each linking to its own website, and a link to the ecosystem page of OpenTodo's website. The site SHALL use OpenTodo's design tokens, its Inter font and its icon set.

#### Scenario: A visitor on a phone
- **WHEN** a visitor opens any page at 360 px wide without JavaScript
- **THEN** the ecosystem bar shows the apps with their marks, People marked as current, without the page scrolling sideways

#### Scenario: An address of the other sites
- **WHEN** a visitor opens `/ecosystem/` or `/blog/`
- **THEN** they are redirected to that page on OpenTodo's website, the one for all the apps

### Requirement: A light home
The home page SHALL stay light: the opening with the app on a computer and a phone, three screens with one title and one sentence each (write it as you would say it, before you see someone, a few hellos a day), the promises, and the way in. Detail SHALL live on the other pages.

#### Scenario: A first visit
- **WHEN** a visitor opens the home page
- **THEN** they see what People is, three screens and how to try it, without long lists or tables

### Requirement: Pages of the site
The site SHALL have a home page, Features, Learn, Docs, Run it, For agents, Support, Contact, Privacy and a 404 page. The header SHALL link the main ones and the ecosystem's blog, and Try the demo SHALL be the only primary button in it. Below 768 px the links SHALL sit in a menu that opens without JavaScript.

#### Scenario: The menu without JavaScript
- **WHEN** a visitor at 360 px with JavaScript off opens the menu
- **THEN** the links to every page are shown

### Requirement: Features
The Features page SHALL list every feature on the app's main branch, grouped, a card each, with a real screen of the app in light and dark or an icon. A card's title SHALL lead to the page that explains the feature, and the card SHALL open, without JavaScript, its REST routes, MCP tools and `otpe` commands. A feature kept to people on purpose SHALL say so instead.

#### Scenario: A new feature in the app
- **WHEN** a feature reaches the app's main branch
- **THEN** it is added to the Features page with its screen or icon, its guide, its API, MCP and CLI

### Requirement: Screens of the real app
Every picture of the app SHALL come from the running app with its made-up people, taken by `scripts/app-shots.mjs`, in light and dark, and in Italian on Italian pages where it exists. No real person SHALL appear.

#### Scenario: Dark at night
- **WHEN** a visitor whose device is dark opens a page with a picture of the app
- **THEN** the picture is the app in dark

### Requirement: Learn
The site SHALL have a Learn section at `/learn/`: real cases, each told from what someone would say, in steps with a real picture of the app each, then what is good to know and the features it used with their commands. A case SHALL be one file in `src/content/learn/`.

#### Scenario: A case on a phone
- **WHEN** a visitor opens `/learn/keep-in-touch/` at 360 px wide without JavaScript
- **THEN** they read the need, the steps with their pictures and a link to the next case, without horizontal scroll

### Requirement: Run it and Install
Run it SHALL give one Docker command, how to make the account, the variables, the AI and backups. The install page at `/run/install/` SHALL have one card per platform from the app's `docs/install.md`. A platform whose app is not in its store yet SHALL say so and never be described as listed.

#### Scenario: A home server
- **WHEN** a visitor with Unraid opens the install page
- **THEN** they find Unraid under "A home server", with the commands and where the setup code is

### Requirement: People in Claude and other assistants
The Docs SHALL explain how to use People from Claude and from any assistant that speaks MCP, with and without the plugin, and SHALL say that what an assistant reads goes to whoever runs it and is about other people.

#### Scenario: No AI key
- **WHEN** a visitor has no AI key and reads the page
- **THEN** they can connect their assistant with a token and tell it how lunch went

### Requirement: The guide
The Docs SHALL have the app's guide at `/docs/guide/` in English and `/it/docs/guide/` in Italian, copied from the app's repository by `npm run guide:sync` and never edited here. The app's question marks link to these addresses, so a page SHALL keep its address.

#### Scenario: From the app
- **WHEN** a person reading about Orbit in the app chooses to open the page on the website
- **THEN** `/docs/guide/orbit/` shows the same text, and its links lead to the other pages of the guide

### Requirement: API reference
The Docs SHALL include an API reference at `/docs/api/`, built from the app's OpenAPI description copied by `npm run api:sync`, with every route, its authentication, parameters and fields. Routes named on the Features page SHALL link to their entry.

#### Scenario: A route on the Features page
- **WHEN** a visitor follows `GET /api/v1/today` on the Features page
- **THEN** it opens that route in the API reference

### Requirement: English and Italian
The home, Features, Run it, Support, Contact, Privacy and the guide SHALL exist in English and Italian, each linking the other. A link from an Italian page to one in English only SHALL carry `hreflang="en"`.

#### Scenario: To Italian and back
- **WHEN** a visitor on `/docs/guide/orbit/` chooses Italiano
- **THEN** `/it/docs/guide/orbit/` opens, and English leads back

### Requirement: Visits are counted without watching anyone
The site SHALL set no cookie and load nothing from another origin except the self-hosted Umami at analytics.pixari.dev (fragments not sent), which its Content-Security-Policy SHALL name alone beside the site itself. Besides page views it SHALL count only these events, named as on OpenTodo's website: `cta-demo` (which app), `app-switch` (to which app's website), `cta-github` (the path), `cta-coffee`, and `install-copy` when text in a command block is copied. No event SHALL hold what a visitor types or copies. The privacy page and the footer SHALL say what is counted. The app and its demo SHALL NOT load it.

#### Scenario: A visit
- **WHEN** a visitor opens any page
- **THEN** requests go only to people.open-todo.app and the self-hosted Umami, and no cookie is set

#### Scenario: From one app to another
- **WHEN** a visitor follows a link to the website of another app of the ecosystem
- **THEN** `app-switch` is counted with that app, and the link opens as it would without the analytics

### Requirement: Readable by everyone
Every page SHALL meet WCAG 2.2 AA in light and dark from 360 px, and read without JavaScript.

#### Scenario: A page that breaks it
- **WHEN** a page has a serious or critical violation, scrolls sideways or logs an error
- **THEN** `npm run test:browser` fails and names the page

### Requirement: Impressum
The site SHALL have an Impressum (legal notice) at `/impressum/` with the name, postal address and email address of who is responsible for it, as the maintainer gave them, from one place in the site constants. Every page SHALL link it as "Impressum" in the last line of the footer, visible at phone width without opening a menu. The email address SHALL be text and a link. The page SHALL read at 360 px wide and without JavaScript. It SHALL be in English and Italian.

#### Scenario: Looking for who runs the site
- **WHEN** a visitor at 360 px, without JavaScript, chooses "Impressum" in the footer of any page
- **THEN** they read the name, the postal address and info@open-todo.app
