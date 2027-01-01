---
title: "What Myne doesn't do"
category: "settings-and-privacy"
updated: 2027-01-01
summary: "The things Myne deliberately does not do (no plaintext mode for your vault, no email recovery, no telemetry, no request for your recovery phrase to unlock a password-only vault, no egress until you name where it goes) and why each omission is a commitment rather than a missing feature."
tags: ["privacy", "security"]
---

Some of what defines Myne is what it refuses to do. These are not features that haven't been built yet; they are commitments, and building them would break the promise the rest of the app makes. Here is the list, in plain terms.

## Commitments

- **No plaintext mode for your vault, and no way to turn encryption off.** Encryption is the only mode. There is no "skip encryption for speed" switch, because a switch like that gets left off. The one surface that edits plaintext on purpose is the [plain-file editor](/user-guide/editor-and-writing/plain-files/), an optional desktop tool for your own `.md` files that already live outside any vault: Myne does not encrypt, sync, or back up those files, and it never turns a note into a plain file.
- **No email at sign-up, and no email recovery, ever.** Adding an email reset would mean someone other than you could trigger access to your vault. You hold the only keys; that is the whole point.
- **Myne never asks for your recovery phrase to unlock a password-only vault created today.** The phrase proves who you are, and it decrypts no password-only vault created under an identity. It still opens a legacy identity-wrapped vault, and any backup of that vault taken before its wrap was removed, until an unlock or the format upgrade removes it. A phrase holder can also accept or rejoin a shared vault addressed to the identity with a new device password, and can self-approve a device at the server. In a browser Myne asks for the 24 words only inside an identity or recovery action you started: creating or registering your identity, accepting or joining a vault or device, unlocking an identity, or recovering a vault that still carries its own recovery phrase. It never asks as a side effect of loading a page or signing in to an existing account. That list is longer than one line, which is why the check is yours: read the address before you type the words, and treat a page that asks outside those actions as not Myne.
- **No telemetry and no analytics.** Myne sends no usage data — no counters, no crash pings, nothing about how you use the app. This holds whether or not you turn on sync: sync moves your *encrypted* notes between your devices, never usage data, and the server can never read them.
- **Nothing leaves your device until you name where it goes, with one small exception you can turn off.** Sync is off by default. A remote AI provider is off by default and has to be named, with a consent step stating what is sent, before anything reaches it. The exception, added 2026-10-07, is the desktop update check: on by default, it sends your version and platform to Myne's own origin, which keeps no IP logs, and it is disablable under Settings → About. Beyond that, Myne makes no request of its own, no telemetry and no reachability probe, and the only model it fetches is one you click to download, from Myne's own origin, which keeps no IP logs and no analytics. What Myne cannot promise is what a provider you named does with what it receives; it can only tell you what it sent and to whom.
- **No way to disable auto-lock.** You can make the timer longer, but auto-lock is always on. See [Auto-lock and screen-capture protection](/user-guide/settings-and-privacy/auto-lock-and-screen-capture/). You can opt in to [quick unlock](/user-guide/settings-and-privacy/quick-unlock/), which lets a fast credential (a PIN, Touch ID or a Linux fingerprint) reverse an auto-lock instead of retyping the master password — but that is a convenience layer over the always-on lock, not a way to switch it off. The PIN path is honestly bounded: someone who copies the vault can try to guess the PIN offline, slowed only by the PIN's length and the same memory-hard key derivation Myne uses elsewhere, so a short PIN buys less protection than the master password does.
- **No claim to protect a compromised machine.** Myne encrypts your notes on disk. It does not claim to defend against malware running on your computer or someone using it while a vault is open, and it won't pretend to.
- **No hidden or deniable vaults.** Myne doesn't offer a secret second vault behind a decoy password; it doesn't claim a property it can't actually provide.

## On attachments

The walk-away promise (that your notes are plain markdown once decrypted) is about your **notes**. Attachments live as encrypted files inside the vault; the app is the only thing that reads them there. There is no attachments-only export, but the whole-vault Markdown export writes every attachment the exported notes embed into an `attachments/` folder beside them, decrypted. An attachment no note embeds is not carried out that way — export those one at a time from the library. See [Attachments](/user-guide/attachments-and-import/attachments/) and [Exporting notes and your vault](/user-guide/editor-and-writing/export-notes/).

## On sync

Two opt-ins move data off this device, and both are off until you turn them on: sync, and naming a remote AI provider. Sync is **off by default**. Until you turn on sync or name a remote AI provider, Myne runs on your device alone. It makes one request you did not ask for: the desktop update check, on by default since 2026-10-07, which sends your version and platform to Myne's own origin (which keeps no IP logs) and can be turned off under Settings → About. When you do turn sync on, it is zero-knowledge: only encrypted blobs move between your devices, and the server, whichever one you point the app at, never holds a key and can never read your notes. Myne operates no sync service of its own: sync runs on [a server you set up yourself](/user-guide/sync-and-devices/), and that server is available to run today. See [Sync and devices](/user-guide/sync-and-devices/).

## On AI

Myne fetches a model only when you ask it to, from its own origin, and that fetch carries no note content. The speech-to-text and image-text models ship inside the app; the tag model is downloaded on your click and checked against a fingerprint built into the app before use; the text models for chat, summaries and writing are files you fetch yourself and point Myne at. Myne never sends your notes anywhere you have not named, and every provider setting starts unset — unset means the path is unreachable, not merely switched off.

The features that fire without you asking — inline suggestions as you type, automatic tag suggestions, and the search index — can never reach a remote provider at all. That is a rule in the code rather than a setting you could flip. A remote provider serves only work you ask for.

And there is still no telemetry here: naming a provider sends the work you asked for, and nothing about how you use the app. What Myne cannot see, and so does not claim, is what a provider keeps, how long it keeps it, or whether it forwards the request onward. See [Where your AI runs](/user-guide/ai/where-your-ai-runs/).

## On folding the device

On a device with a folding screen, Myne uses the wider layout when the device is open: the note gets the full width of the inner display, with the line length capped so it stays readable, and the list slides over the note rather than replacing it. Fold the device in the middle of a note and the note stays where you left it, with the same text, the same caret and the same scroll position. What does not survive the fold is the undo history: the text is saved as usual, but the steps you could have stepped back through start again.

## Limits

This list reflects what Myne is today and the lines it commits not to cross. The full, precise account of what it defends against and what it doesn't lives in Myne's public threat model, and the everyday version of it is in [How Myne protects your notes](/user-guide/settings-and-privacy/privacy-model/).
