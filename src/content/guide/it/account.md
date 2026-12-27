---
title: "Il tuo account"
order: 26
---

People è di una persona sola: tu. In **Impostazioni › Account** cambi il nome, l’immagine, l’indirizzo email e la password con cui entri.

## La tua immagine

Premi **Cambia** accanto alla tua immagine: le tue iniziali, uno di cinque disegni nel colore che scegli, o una foto. Viene mandato solo il quadrato che vedi, senza il luogo o la data che il file può contenere. Resta sul tuo server.

## Il tuo indirizzo email

È quello con cui entri, quindi per cambiarlo serve la password. People non manda email per controllare il nuovo indirizzo: rileggilo prima di salvare. I dispositivi già dentro restano dentro, e i tuoi token continuano come prima.

## Un tuo fornitore di accesso

Se il tuo server ha un fornitore OpenID Connect, come Authentik o Keycloak, sotto la password c’è **Accedi con** e il suo nome. Premi **Collega**, scrivi la password, ed entra lì. Da quel momento la pagina di accesso ha lo stesso pulsante, e solo l’account che hai collegato può entrare.

- Chi gestisce il server può spegnere la password.
- **Scollega** chiede la password e fa uscire gli altri dispositivi.
- Uscire da People non ti fa uscire dal fornitore.

Per dare un fornitore al tuo server, vedi [Installare People](https://github.com/OpenTodoApp/OpenTodoPeople/blob/main/docs/install.md).

## Se non riesci a entrare

Sul computer dove gira People, **opentodopeople reset-password** scrive il tuo indirizzo email e una nuova password, e scollega il fornitore.
