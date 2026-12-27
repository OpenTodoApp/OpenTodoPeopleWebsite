---
title: "Your account"
order: 23
---

People belongs to one person: you. In **Settings › Account** you change your name, your picture, and the email address and password you sign in with.

## Your picture

Press **Change** beside your picture: your initials, one of five drawings in the colour you choose, or a photo. Only the square you see is sent, without the place or date the file may carry. It stays on your server.

## Your email address

It is what you sign in with, so changing it asks for your password. People sends no mail to check the new address: read it again before you save. The devices already signed in stay signed in, and your tokens go on as before.

## Your own provider

If your server has an OpenID Connect provider, such as Authentik or Keycloak, **Sign in with** and its name is under your password. Press **Connect**, write your password, and sign in there. From then on the sign-in page has the same button, and only the account you connected can come in.

- Whoever runs the server can turn the password off.
- **Disconnect** asks for your password and signs your other devices out.
- Signing out of People does not sign you out of the provider.

To give your server a provider, see [Installing People](https://github.com/OpenTodoApp/OpenTodoPeople/blob/main/docs/install.md).

## If you cannot sign in

On the computer that runs People, **opentodopeople reset-password** prints your email address and a new password, and disconnects your provider.
