---
title: "When a page asks for your recovery phrase"
category: "safety-and-recovery"
updated: 2027-01-01
summary: "Where Myne's 24-word phrase is asked for: the identity actions it belongs to, the situations it does not belong to, what someone gains if they get the words, and what Myne cannot check for you."
tags: ["recovery", "security", "privacy"]
---

Myne has one phrase that proves who you are, and older vaults may still carry a recovery phrase of their own. Myne asks for the phrase only inside an action you started and only for a job that credential actually does. This article says where the words belong, where they do not, what someone gains if they get them out of you, and what Myne cannot check for you.

## Where the words belong

In a browser, Myne asks for your identity's 24 words only inside an action **you** started, and only for one of these:

- **Creating your identity**, and typing four of its words back to prove you wrote them down.
- **Registering the identity** with a sync server, where the words prove the identity is yours.
- **Unlocking the identity** on a device that holds it but has it locked.
- **Joining a device or accepting an invitation** addressed to your identity, where the words prove the identity is yours. The app's QR join asks an existing device to approve a new one, but that is a client posture, not a server gate: a device that presents the phrase on the recovery path self-approves at the server with no existing device asked.
- **Opening an older vault that still carries its own recovery phrase**, on that vault's own recovery path after you forgot its password.

Two situations the words do not belong to, and they are the half you can act on:

- **Opening a password-only vault the identity owns** takes its own master password, not the phrase. The identity phrase recovers who you are on a new device; on those vaults it decrypts no notes, and each still asks for its own password.
- **Unlocking the vault of someone who invited you on a device that has already joined** takes the password you set there, not the phrase. Your identity phrase proves your membership, and a phrase holder can accept or rejoin a shared vault addressed to the identity and choose a new device password, so the phrase does expose shared vaults you are a member of.

A page that asks outside those actions is not Myne. That inference is weaker than it used to be, because the list is longer than one line, and this article will not pretend otherwise: **read the address, and never type the words into a page a message or an email sent you to.**

This rule is newer than the app. The browser client could not create an account or recover one until recently, so it had no reason to ask for the phrase at all, and for a while "a web page asking for your Myne phrase is fake" needed no thought. It can create and recover now, and it asks on the deliberate identity actions above. That is why the check is worth learning rather than assuming.

## What someone gains if you type them

This comes before the advice, because it is what the advice is for. What the words buy depends on the vault, and the honest bound is narrower than it used to be.

**On a password-only vault the identity owns, the identity phrase does not decrypt its notes.** The vault's key is sealed under the password alone, so the phrase holder still needs that password to read it. What the phrase does is impersonate your identity: register a device as you (**self-approved at the server**, with no existing device asked), list the vaults the account owns by name, sign as you, accept invitations addressed to you, and receive future shares.

**Shared vaults addressed to the identity are exposed.** A phrase holder can accept or rejoin a shared vault that is addressed to the identity, set a device password for that device, and read that vault's notes. The identity phrase is therefore not harmless merely because your own password-only vaults stay shut.

**On a legacy identity-wrapped vault (`NTV7`), the identity phrase can still open the vault and any backup taken before its wrap was removed.** The wrap is removed by an unlock or the format upgrade; until then a phrase holder can open the vault from anywhere with the account's identity material, and keep it open:

- **Your device is not involved.** They do not need a machine of yours, and nothing on your side approves the access or notices it.
- **Changing your password does not help.** The phrase is a separate wrapped copy of that older vault's key, and a password change rewrites only the password's copy. The words keep working.
- **There is no revoke and no rotate.** Myne cannot cancel an identity phrase or a vault recovery phrase, replace either with a new one, or recover either for you, because it never held a copy. See [Your recovery phrase](/user-guide/getting-started/your-recovery-phrase/).
- **It reaches backwards too.** A backup of a legacy identity-wrapped vault taken before the identity wrap was removed still opens with the identity phrase, including the history it holds.

**A vault recovery phrase is a different credential, and it opens its own vault and every backup ever made of that vault.** The bullets above apply to it too: your device is not involved, changing your password does not help, and there is no revoke or rotate. It belongs to one older vault rather than to the identity.

If you have already typed your phrase into a page you are not sure about, treat the phrase as exposed. Because it cannot be changed, no setting revokes it. On a password-only vault the phrase still impersonates the identity and exposes shared vaults addressed to it; on a legacy identity-wrapped vault or backup whose wrap is still present, the phrase can open it; on a vault whose own recovery phrase is exposed, the phrase can open that vault and its backups. To contain an exposed vault recovery phrase or legacy identity wrap, run the unlock or format upgrade that removes the old wrap, move the notes into a vault created under a new identity and password, and replace old backups with new ones taken after that removal; an exposed identity phrase cannot be revoked, so stop using that identity for new shares.

## Before you type the words

1. **Check the address bar**, character by character, before the first word goes in. There is no Myne-run address to memorise: the browser client is one you or somebody you know runs, so the address is one you were told out of band. A lookalike address is the entire attack.
2. **Distrust the way you arrived.** If a link in a message, an email, a chat, or a search result put you on that page, do not type the phrase there. Close it, type the address yourself, or use a bookmark you made.
3. **Ask who started this.** A recovery is something you begin, from the unlock screen, by choosing **Forgot your password? Unlock with recovery phrase** on a vault that still carries its own phrase. A page that offers to recover your account before you asked is answering a question you did not ask.
4. **When in doubt, use an app instead.** Do the identity or recovery steps in the desktop or mobile app, where no web address can impersonate the app. The flow ends the same way. See [If you forget your password](/user-guide/safety-and-recovery/if-you-forget-your-password/).

Nothing here is urgent in the way a fake page will tell you it is. A recovery that waits ten minutes while you check the address costs you nothing.

## A browser extension can read the page

This one is not about a fake page, and no rule you apply prevents it. A browser extension you have granted access to a site reads everything that site shows and everything you type into it: your recovery phrase while it is on screen at creation, the words you type while recovering, and your master password every time you unlock.

That is how extensions work. No setting in Myne changes it, and the page cannot detect it or shield itself from it. Myne says so on the phrase step when you create an identity in a browser; it cannot say so usefully everywhere the exposure exists.

The remedy is to move the sensitive steps somewhere an extension is not: create your account and do any recovery in the desktop or mobile app, or use a clean browser profile for those steps. It matters most for the phrase, because it is the one credential a password change does not rotate.

## What this does not change

- **The desktop and mobile apps do not have this problem.** An app installed on your machine cannot be impersonated by a web address: it is a programme you built and kept, rather than code re-delivered from an address on every visit. See [Myne in your browser](/user-guide/getting-started/myne-in-your-browser/) for how the two differ.
- **A browser asks in more places than it used to**, and that is expected rather than suspicious: the identity actions above became possible when one phrase became the account. The [vault format upgrade](/user-guide/safety-and-recovery/upgrade-your-vault-format/) is still offered only in the desktop and mobile apps.
- **Nothing about how your notes are encrypted is affected.** This page is about a credential being talked out of you, not about the vault's protection failing.

## Limits

**Myne cannot tell you that a page is fake.** There is no check in the app, no warning, and no list of bad addresses. The rule at the top of this page is one you apply; it is not one the software applies for you. What Myne can do is state where it asks and where it does not, because the browser asks in several deliberate situations: creating or registering an identity, joining a device, unlocking an identity, and recovering a vault that still carries its own recovery phrase. There is no longer a one-place rule to learn, and this page will not pretend there is. That is disclosure, not prevention, and the difference is worth being clear about: it stops nobody who types 24 words into a lookalike address.

The protections that make the real client trustworthy do not touch this. Reproducible builds, the bundle-hash record, the strict content policy, and the certificate check against public authorities all address a Myne bundle or a Myne connection being tampered with. A phishing page is neither: it is an ordinary web page at an address that is not Myne's, and it can be served over a perfectly valid, perfectly secure connection. Likewise, the measures that bind the honest address to an encrypted connection say nothing at all about a different address that merely resembles it.

Myne holds no copy of your phrase, so it cannot verify one, cancel one, or reissue one, and it cannot tell that someone else has used yours. On a password-only vault the identity phrase decrypts no notes but still impersonates the identity and exposes shared vaults addressed to it. On a legacy identity-wrapped vault and the backups that carry its wrap, the identity phrase can open the vault. A vault recovery phrase opens its own vault and every backup of that vault. A vault recovery phrase can only be retired by the upgrade, and an identity phrase cannot be changed at all. See [How Myne protects your notes](/user-guide/settings-and-privacy/privacy-model/) and [What Myne doesn't do](/user-guide/settings-and-privacy/what-myne-doesnt-do/).
