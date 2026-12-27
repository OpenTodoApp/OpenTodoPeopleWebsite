---
title: "Integrazioni"
order: 19
---

Con che cosa lavora People, e come. Qui tutto è facoltativo, e niente viene raggiunto finché non lo colleghi.

## In breve

- **iCloud, Fastmail, Nextcloud**: i [contatti](/it/docs/guide/contacts/) con CardDAV e i [calendari](/it/docs/guide/calendars/) con CalDAV, con una password per le app.
- **Google**: il calendario con il suo indirizzo segreto iCal; i contatti con un file da contacts.google.com, che [i tuoi dati](/it/docs/guide/data/) legge.
- **Outlook**: un calendario pubblicato come ICS, e i contatti con un file CSV.
- **LinkedIn e Monica**: un file, una volta.
- **iPhone, Android, Mac, Thunderbird**: People come [rubrica del dispositivo](/it/docs/guide/contacts/), nei due sensi.
- **OpenTodo**: [le promesse come attività](/it/docs/guide/opentodo/), gli appuntamenti, e le attività su qualcuno nella sua pagina.
- **OpenTodo Read**: [qualcosa da mandare](/it/docs/guide/read/) a chi interessa.
- **Claude e altri assistenti**: MCP, nelle [app collegate](/it/docs/guide/agents/).
- **Tutto il resto**: l’API, il comando **otpe** e i webhook.

Le ricette qui sotto usano un token di **Impostazioni › App collegate**. Scrivi il tuo server al posto di `people.example.com`.

## Scrivere da un iPhone

Un comando rapido che prende una frase detta a voce e la scrive. Nell’app Comandi rapidi aggiungi queste azioni:

1. **Detta testo**.
2. **Ottieni contenuti di URL**: `https://people.example.com/api/v1/capture`, metodo POST, un’intestazione `Authorization` con `Bearer` e il tuo token, e un corpo JSON con `text`, il testo dettato.
3. Ancora **Ottieni contenuti di URL**: `https://people.example.com/api/v1/capture/save`, con lo stesso metodo e la stessa intestazione, e come corpo il file del passo 2.

Di’ “Caffè con Marta, si trasferisce a Lisbona”, ed è sulla pagina di Marta. Se più persone hanno quel nome non si salva niente: di’ anche il cognome.

## Oggi in Home Assistant

Un sensore con quante persone salutare, e i loro nomi. Basta un token che legge soltanto.

Nella parte `rest` della configurazione, un sensore con questi valori:

- `resource`: `https://people.example.com/api/v1/today`
- in `headers`, `Authorization`: `Bearer` e il tuo token
- `value_template`, per quante ne restano: `{{ value_json.hellos | selectattr('state', 'eq', 'open') | list | count }}`
- `value_template`, per i nomi: `{{ value_json.hellos | map(attribute='name') | join(', ') }}`

## Quando qualcosa cambia, in n8n

1. In n8n aggiungi un nodo **Webhook**, metodo POST, e copia il suo indirizzo.
2. In People, **Impostazioni › App collegate**, aggiungilo come webhook, e premi **Prova**.
3. Ogni modifica arriva con che cosa era e gli id di chi, mai quello che hai scritto. Un nodo **HTTP Request** con un token legge il resto da `/api/v1/people/` e l’id.

Lo stesso vale per Node-RED, Activepieces o un tuo script. Ogni messaggio è firmato: `X-People-Signature` è l’HMAC-SHA256 dell’ora in `X-People-Timestamp`, un punto e il corpo, con la chiave mostrata quando hai aggiunto l’indirizzo.

## Da un terminale, ogni mattina

Con **otpe** collegato, una riga di cron ti manda la giornata dove vuoi: `0 8 * * * otpe today | mail -s "Oggi" tu@example.com`.
