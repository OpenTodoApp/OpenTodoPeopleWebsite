---
title: "App collegate"
order: 21
---

Fai usare People a un assistente, a un terminale o a uno script. Ognuno ha un token suo, che puoi togliere quando vuoi in **Impostazioni › App collegate**.

## Un assistente

Claude, Claude Code e qualsiasi assistente che parli MCP possono cercare, ricordare e scrivere. Per esempio: «Ho pranzato con Tom, si trasferisce a Porto», o «A chi dovrei farmi sentire oggi?».

- Scegli **Claude**, **Claude Code** o **Un altro assistente** e segui i passi mostrati.
- Il tuo server deve essere raggiungibile da dove gira l’assistente. Claude sul web ha bisogno di un indirizzo https aperto a internet.

Quello che l’assistente legge va a chi lo gestisce. Non vede mai quello che è [privato](/it/docs/guide/privacy/), e tutto quello che cambia è nella [cronologia](/it/docs/guide/tidy/) con il suo nome e un Annulla.

## La riga di comando

**otpe** fa da un terminale quello che fa l’app: **otpe today**, **otpe add "Caffè con Marta ieri"**, **otpe people quiet:3m**. **otpe help** dice il resto.

## Uno script

L’API è descritta in **/api/v1/openapi.json** sul tuo server. Un **webhook** avvisa un tuo indirizzo quando qualcosa cambia: che cosa e di chi, mai le parole.

## Solo leggere

Qualsiasi token può essere fatto per leggere soltanto. Nessun token può cambiare il tuo account, creare altri token o vedere la chiave dell’AI.
