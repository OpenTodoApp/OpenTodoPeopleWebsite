---
title: "Integrations"
order: 19
---

What People works with, and how. Everything here is optional, and nothing is reached until you connect it.

## At a glance

- **iCloud, Fastmail, Nextcloud**: [contacts](/docs/guide/contacts/) by CardDAV and [calendars](/docs/guide/calendars/) by CalDAV, with a password for apps.
- **Google**: the calendar by its secret iCal address; the contacts by a file from contacts.google.com, which [your data](/docs/guide/data/) reads.
- **Outlook**: a calendar published as ICS, and the contacts by a CSV file.
- **LinkedIn and Monica**: a file, once.
- **iPhone, Android, Mac, Thunderbird**: People as [the address book of the device](/docs/guide/contacts/), both ways.
- **OpenTodo**: [promises as tasks](/docs/guide/opentodo/), appointments, and the tasks about someone on their page.
- **OpenTodo Read**: [something to send](/docs/guide/read/) to whoever cares about it.
- **Claude and other assistants**: MCP, in [connected apps](/docs/guide/agents/).
- **Anything else**: the API, the **otpe** command and webhooks.

The recipes below use a token from **Settings › Connected apps**. Write your own server in place of `people.example.com`.

## Write it down from an iPhone

A shortcut that takes a sentence you say and writes it down. In the Shortcuts app add these actions:

1. **Dictate text**.
2. **Get contents of URL**: `https://people.example.com/api/v1/capture`, method POST, a header `Authorization` with `Bearer` and your token, and a JSON body with `text`, the dictated text.
3. **Get contents of URL** again: `https://people.example.com/api/v1/capture/save`, with the same method and header, and as its body the file from step 2.

Say “Coffee with Marta, she is moving to Lisbon”, and it is on Marta’s page. When several people have that name nothing is saved: say the surname too.

## Today in Home Assistant

A sensor with how many people to say hello to, and their names. A token that only reads is enough.

In the `rest` part of your configuration, a sensor with these values:

- `resource`: `https://people.example.com/api/v1/today`
- in `headers`, `Authorization`: `Bearer` and your token
- `value_template`, for how many are left: `{{ value_json.hellos | selectattr('state', 'eq', 'open') | list | count }}`
- `value_template`, for their names: `{{ value_json.hellos | map(attribute='name') | join(', ') }}`

## When something changes, in n8n

1. In n8n add a **Webhook** node, method POST, and copy its address.
2. In People, **Settings › Connected apps**, add it as a webhook, and press **Test**.
3. Each change arrives with what it was and the ids of whom, never what you wrote. An **HTTP Request** node with a token reads the rest from `/api/v1/people/` and the id.

The same works with Node-RED, Activepieces or a script of yours. Every message is signed: `X-People-Signature` is the HMAC-SHA256 of the time in `X-People-Timestamp`, a full stop and the body, with the key shown when you added the address.

## From a terminal, every morning

With **otpe** signed in, a line in cron sends you the day where you like: `0 8 * * * otpe today | mail -s "Today" you@example.com`.
