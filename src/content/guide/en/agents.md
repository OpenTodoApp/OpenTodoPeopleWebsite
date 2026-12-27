---
title: "Connected apps"
order: 19
---

Let an assistant, a terminal or a script use your People. Each gets a token of its own, which you can remove at any time in **Settings › Connected apps**.

## An assistant

Claude, Claude Code and any assistant that speaks MCP can look up, remember and write down. For example: “I had lunch with Tom, he is moving to Porto”, or “Whom should I say hello to today?”.

- Choose **Claude**, **Claude Code** or **Another assistant** and follow the steps shown.
- Your server must be reachable from where the assistant runs. Claude on the web needs an https address open to the internet.

What the assistant reads goes to whoever runs it. It never sees what is [private](/docs/guide/privacy/), and everything it changes is in the [history](/docs/guide/tidy/) with its name and an Undo.

## The command line

**otpe** does from a terminal what the app does: **otpe today**, **otpe add "Coffee with Marta yesterday"**, **otpe people quiet:3m**. **otpe help** says the rest.

## A script

The API is described at **/api/v1/openapi.json** on your server. A **webhook** tells an address of yours when something changes: what and whose, never the words.

## Only reading

Any token can be made to only read. No token can change your account, make other tokens or see the AI’s key.
