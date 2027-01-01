---
title: "Quick unlock with a PIN, Touch ID or fingerprint"
category: "settings-and-privacy"
updated: 2027-01-01
summary: "Opt in to re-entering a vault after auto-lock with a PIN, macOS Touch ID or Linux fingerprint instead of the full master password. Device-local and off by default; a PIN still needs the master password after a restart. A vault shared with you instead uses the password you set on this device when you accept."
tags: ["security", "privacy", "settings"]
---

Quick unlock lets you re-enter a vault after it auto-locks with a short PIN, macOS Touch ID or a Linux fingerprint instead of retyping the full master password. It is a convenience layered over the already-encrypted vault: it is device-local, off by default, and with a PIN your master password is still required after the app restarts. A configured Touch ID credential can be redeemed on a cold start, and a Linux fingerprint credential works for the current session and is re-armed after one master-password unlock. This article covers turning it on, using it, what wipes it, and where its limits are.

![The Quick unlock section of the Privacy settings, where a device PIN can be set up.](./quick-unlock.png)

## Turning on quick unlock

Quick unlock is opt-in and off by default. You set it up per device, while the vault is unlocked, from **Settings → Privacy → Locking → Quick unlock**, the control below **Auto-lock**.

The helper text under the toggle states the trade plainly, and it names the path the device offers:

- On macOS and other platforms with no fingerprint provider: "Re-enter after auto-lock with a PIN or Touch ID instead of the full master password. A convenience over the encrypted vault: with a PIN the master password is required again after a restart; Touch ID covers a restart too, until the fingerprints enrolled on this device change."
- On Linux: "Re-enter after auto-lock with a PIN or fingerprint instead of the full master password. This is a convenience over the encrypted vault: with a PIN the master password is required again after a restart; a fingerprint works until Myne quits, and after a restart you enter the master password once and fingerprint works again."

Switch it on and the setup controls appear:

- **Set PIN** stores a PIN. The PIN must be **at least 6 digits and digits only** — the **Set PIN** button stays disabled until what you type meets that floor.
- **Use Touch ID** binds quick unlock to this Mac's Touch ID instead of a PIN. It is offered on macOS only.
- **Use fingerprint** binds quick unlock to your Linux fingerprint reader through fprintd instead of a PIN. It is offered on Linux only, and only when the system reports a fingerprint provider.

The note beside those buttons is honest about each path: on macOS it says "Touch ID is macOS-only and currently experimental (pending hardware verification). PIN works everywhere." On Linux it says "Fingerprint unlock uses the system fingerprint reader through fprintd. It works for this session: after Myne quits, you enter your master password once and then fingerprint works again. PIN works everywhere."

Touch ID is offered only where it can actually work. On Windows no biometric button is shown. On a Mac, if setting it up fails Myne says why, and the two failures behave differently. The message "Touch ID isn't available in this build. It needs a signed macOS build with Touch ID enrolled." means the build itself cannot use Touch ID (see the limits below); the button is then hidden for the rest of the session, because retrying cannot succeed until the build is signed, and you should use a PIN. A different message, "Touch ID couldn't be set up. Make sure a fingerprint is enrolled in System Settings, or use a PIN instead.", means no fingerprint is enrolled (or Touch ID is otherwise unavailable right now); the button stays, so you can enroll a fingerprint in System Settings and try again.

On Linux the two failures have their own wording. "Fingerprint unlock isn't available on this system. It needs a fingerprint reader and the fprintd service." means this machine cannot offer the provider; "Fingerprint couldn't be set up. Make sure a fingerprint is enrolled for your user, or use a PIN instead." means the reader and service are there but no fingerprint is enrolled for your user.

Once it is configured, the row's own toggle is the off switch. Flip it back off and Myne wipes the quick-unlock credential from this device; you then unlock with your master password as before. If that wipe cannot complete — the credential file could not be removed — Myne leaves quick unlock **on** and reports **Couldn't turn off quick unlock**, rather than claiming it is off while a credential that still opens the vault remains on disk. Retry the toggle, or check that the vault folder is writable.

Each device opts in separately, and so does each vault — setting up quick unlock for one vault leaves your other vaults on the same computer untouched. The credential never syncs, and the Touch ID variant is bound to that one machine's hardware; it does not travel to another computer even if you later sync your vault.

## Re-entering after auto-lock

When [auto-lock](/user-guide/settings-and-privacy/auto-lock-and-screen-capture/) closes a vault during a running session and quick unlock is redeemable, the Unlock screen leads with the quick-unlock affordance — a PIN field with **Unlock with PIN**, an **Unlock with Touch ID** button on macOS, or an **Unlock with fingerprint** button on Linux — and shows one credential at a time rather than stacking them.

Quick unlock never replaces the password path. A **Use password instead** link switches to the master-password form, and an **Unlock with PIN instead** link switches back, so neither side is a dead end and you can always type your password.

With Touch ID or fingerprint, Myne's own screen says it is waiting for the biometric prompt while the operating system's prompt is up, and its button stays disabled until the prompt is answered or dismissed. The prompt itself belongs to the operating system and is never drawn by Myne: it is the boundary that decides whether your fingerprint matches, and a prompt Myne could imitate would be worth nothing. **Use password instead** stays available underneath, so a prompt you cannot satisfy is not a dead end.

If a PIN is wrong, the screen tells you how many tries remain — "Incorrect. <N> attempt(s) left." — counting down toward the cap described next.

On a fresh app start, a configured **PIN** hides itself until one full master-password unlock has happened in this session. So after you launch the app cold, you use the password form, and the PIN becomes available only once the vault has been opened with the master password at least once that session. A configured **Touch ID** credential is not gated this way: because macOS's own biometric prompt already guards it, it can be used on a cold start. A **Linux fingerprint** credential is also not available before that first unlock, because its wrap key exists only in process memory and is released after a fingerprint match during a session: after a restart, enter the master password once, then fingerprint works again.

## What invalidates quick unlock

Quick unlock is wiped, and you fall back to the master password, when any of these happen:

- You [change your master password](/user-guide/settings-and-privacy/change-your-password/).
- You [unlock with your recovery phrase and set a new password](/user-guide/safety-and-recovery/if-you-forget-your-password/). Recovering is a password reset, so it clears the quick-unlock credential for the same reason a password change does.
- You [delete the vault](/user-guide/settings-and-privacy/delete-a-vault/).
- A PIN is entered wrong **5 times in a row**. After the fifth consecutive wrong attempt the credential is wiped — a successful unlock resets the count before then.
- For Touch ID, the enrolled set of fingerprints changes at the operating-system level.

After any of these, quick unlock is simply gone until you set it up again from Settings. Nothing about your vault, your notes, or your recovery phrase is affected — only the convenience credential on this device.

## A vault that was shared with you

A vault someone invited you into has no password of its own and no master password to fall back on. Opening it on a new device needs your identity phrase to fetch the sealed package the owner addressed to you, then a password you choose for that device. The phrase does not decrypt the vault in place and is not the everyday unlock of an already-joined device, but a phrase holder can accept or rejoin a shared vault addressed to the identity and set a new device password that opens its notes.

When you accept an invite you choose a **Vault password** for this vault on this device. The Unlock screen asks for it on later starts, the row that manages it is **Settings → Vault → Shared vault unlock**, and it is not the owner's password. That credential is device-local like the one above: it never syncs, and on a new device you set it again. You can put a PIN or a device biometric in front of it from the same row with **Use a PIN** or **Use Touch ID** (where offered), and **Turn off fast unlock** returns the row to the password alone. Setting a fast method requires the password to be set first; the row says so rather than offering a fast slot with no password behind it.

Two differences from the quick unlock above are worth knowing. The member credential is not gated behind a full password unlock after a restart, because for a shared vault it is the primary path rather than a convenience layered on one. And if you accepted the invite before this step existed, no credential is set: the row offers **Set**, and reopening the vault here needs a fresh invite from the owner, or joining again from the identity phrase while the membership still names that identity, until you set one.

The same limits below apply here. A PIN is short, the credential is device-local, and the stored copy also carries your identity, so a leaked shared-vault password would open your identity in your other vaults too.

## Limits

Quick unlock is a convenience gate over a vault that is already encrypted. It does not change Myne's zero-knowledge root: your master password stays the primary credential, and the quick-unlock credential only wraps an extra copy of the vault key. On a vault that still carries its own recovery phrase, that phrase remains a separate way in for the vault; a vault created today has none. Turning quick unlock on does not weaken the encryption of your notes, and turning it off does not strengthen it.

It does not defend against software already running on your device. Like the rest of Myne's protection, it guards the encrypted files at rest, not a compromised machine; a program with access to your running session can read an unlocked vault regardless of how you re-entered it.

The PIN path has a specific, honest bound. The 5-attempt cap only limits an attacker typing at your keyboard. It does not limit an attacker who copies the PIN credential's file off your device: that copy can be guessed offline as fast as their hardware allows, bounded only by Argon2id's cost and the entropy of your PIN. A 6-digit PIN is short; choose a longer one if this matters to you, and do not treat the PIN as equivalent in strength to your master password.

The Touch ID path is experimental and hardware-unverified — its own setup note calls it "experimental (pending hardware verification)". It is offered so you can try it, not as a verified security boundary; until that verification lands, rely on the PIN as the path Myne stands behind, and on your master password as the credential that always works. It also needs a macOS build whose Keychain entitlement the OS accepts. A locally built copy that does not carry it refuses Touch ID with the "Touch ID isn't available in this build" message, and the button disappears for the session. That is the app telling you the truth rather than a fault you can retry your way out of. A separate message, that Touch ID couldn't be set up, points at enrolling a fingerprint instead; that one does clear once you enroll one in System Settings and try again.

The Linux fingerprint path is a session-scoped presence gate, not a hardware-bound key. There is no Apple-Keychain equivalent on Linux and fprintd only answers match or no-match, so the wrap key lives only in Myne's process memory, is released only after a match, and does not survive a restart. That also means an attacker who copies your disk gets no brute-forceable copy of the key from this path; the trade is that changing your enrolled fingerprint set is not detected automatically, and a running session can be unlocked with any fingerprint the system accepts.

## Shortcuts

| Action | macOS | Windows / Linux |
|---|---|---|
| Open Settings | ⌘, | Ctrl , |
