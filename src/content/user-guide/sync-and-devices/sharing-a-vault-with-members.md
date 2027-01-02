---
title: "Sharing a vault with members"
category: "sync-and-devices"
updated: 2027-01-01
summary: "Invite other people into one shared vault. Each member joins with their own identity and sets a password for their own device; your master password stays yours, and the recovery phrase recovers your identity and can rejoin shared vaults with a new device password. Covers roles, inviting, names, and removal."
tags: ["devices", "sync", "security"]
---

A Myne vault can be shared with the people you work with. Each member joins the vault with their own identity and sets their own password for it on their own device. Your master password stays yours: nobody you invite ever needs it, and no vault key is handed across when you invite someone.

A shared vault has no vault password of its own to share. It opens, on each member's device, with the password that member set there. That is a change from earlier versions, where the recovery phrase opened a shared vault directly on any device; the phrase is no longer an unlock on an already-joined device, though a member's new device still uses the identity phrase to fetch the sealed package and set its own device password.

## What sharing is

Sharing is per person. Each member holds their own identity, a keypair derived from their own recovery phrase, so the same phrase gives the same identity on every device they own. The vault's content key is wrapped to each member separately; the vault's master password is never shared, and a vault created today has no recovery phrase of its own to share.

A shared vault has exactly one owner, the person who created it, and zero or more members. The member list is carried inside the encrypted vault metadata: your sync server relays it but cannot read it.

## Before you start

- Sharing requires sync. A vault that has never been synced cannot have members.
- The owner and each invited person need a Myne identity. An identity can be created on its own, without a personal vault, from the welcome screen.

## Invite someone

1. Open **Settings → Sync**. At the top, under **Identity**, choose **Unlock** and enter your recovery phrase if the identity is locked. Once unlocked on a device, the vault remembers the identity there (sealed with the vault's own key), so a later unlock of that vault installs it automatically and you are not asked for the phrase again. **Lock identity**, in the **Vault members** panel below, stands it down until you unlock it again.
2. Share your own **identity code**, shown in the **Vault members** panel, with the person you are inviting. It contains only public information, never your phrase.
3. Ask them for their identity code and paste it into the invite field. Nothing leaves your device yet.
4. Choose **Invite member**. On a vault that is not shared yet, Myne first states that sharing it is permanent and asks you to confirm; then your device seals the invite and posts it to the relay, and the recipient is told when an invite is waiting. There is no fingerprint to compare before sending.
5. Once the invite is sent, the panel shows the invited member's fingerprint, which you can read to them to confirm the invite went to the right person.
6. The **Invitations you sent** list shows each invitation in one of three states: **Not accepted yet**, **Accepted**, or **Declined**. A member moves to "accepted" once that person takes the invite, and to "declined" if they refuse it, which means the invitation is gone and nobody can accept it later. Invite them again if you still want them in the vault.

## Accept an invite

1. Open Myne. At zero vaults, an identity-only home shows the invites addressed to you, each named by the vault's account hash.
2. Open the invite. Myne asks for the owner's identity code, so paste the code they shared with you. It is checked against the invite when you accept, and a code that does not match is refused. There is no out-of-band fingerprint comparison in this flow, and no owner name to confirm.
3. Enter your own recovery phrase. This is your phrase, not the vault owner's.
4. Choose a password for this vault **on this device**. It is separate from the owner's password and from your recovery phrase: it is what opens this shared vault here, and it is the only credential that does. Myne checks it against its minimum strength as you type, and on the desktop the field labels how strong it is, from **Too weak** to **Strong**. You can put a PIN or a device biometric in front of it later under **Settings → Vault**, in the **Shared vault unlock** row.
5. Choose a display name. This is what the other members see beside your fingerprint in the member list. Myne asks for it before the accepted vault reaches the editor, and skips the question when the vault's list already holds a verified name for you, as it does if you were invited to a vault you are already named in.

The shared vault then unlocks as a member. You keep your own credentials, and you are never shown an owner-only control.

If you do not want the invitation, choose **Decline** beside it instead. Myne asks once, because the invitation is deleted from your server when you confirm: it can never be accepted afterwards, and the person who sent it sees **Declined** rather than an invitation that was never opened. Declining tells the owner you said no, so they can invite somebody else instead of waiting. If you already accepted and want out, ask the owner to remove you from the vault; that is a different act, and it rotates the vault's keys.

## Your name in the member list

Every row of the **Vault members** panel (Settings → Sync → Devices and members) follows one rule: the name when that member has one, the short fingerprint when they do not, and the role badge either way. A row with no name is still identified, just less usefully, which is why the name step is part of accepting.

A row also counts the devices that member has claimed in this vault, and every claim here is a **claim**: a device record is signed by the person it names and carries nothing that proves they run that machine, so a member can claim a device they do not use and miss one they do. The count is a hint about who is here, never an inventory of who owns what, which is why it reads `device claims` and never `devices`.

A name is **per vault**, not per person. The same person can be called one thing in your vault and something else in another they belong to, and nothing about it follows them between vaults. Your own name syncs to the other members, so they see it without you telling them.

You can change your name later from your own row, or clear it and go back to the fingerprint. A name is a label rather than a credential. It is signed by the person it names, which stops another member claiming your row, and the list marks a name it could not verify rather than showing it as that member's name. It still proves nothing about who a person is beyond the key they hold, so compare fingerprints out of band when identity matters.

## After acceptance

Every member of a shared vault can read and write the vault's notes and attachments, because they hold the vault's content key. Roles are administrative, not cryptographic: there is no read-only viewer role, and a member can change anything the owner can.

When you and another member have the same note open at the same time, you see each other's cursors, selections and names as you type. See [Live collaboration](/user-guide/sync-and-devices/live-collaboration/) for what is shown and what it does and does not prove.

The password you chose when you accepted is stored on this device only, and it is not the owner's password. On a later start the Unlock screen says the vault is shared with you and asks for the password you set here.

That password is the only everyday unlock of a shared vault on a device that has already joined. Your identity phrase does not replace it there: the phrase recovers your identity and fetches the sealed package the owner addressed to you, which is what a **new** device needs to join, and then that device sets its own password. A device whose password is gone can join again from the identity phrase and choose a new password while the membership still names that identity; if the owner has removed the member, it needs a fresh invite. Myne offers no phrase arm on a shared vault's unlock screen at all, and a device with no credential says so instead of showing a grid that cannot open it. **A leaked identity phrase exposes every shared vault addressed to that identity**, because its holder can join a new device, set a device password, and read those notes.

To change that password, or put a PIN or device biometric in front of it, use **Settings → Vault → Shared vault unlock**. The row requires a password before a fast slot can be added, and **Turn off fast unlock** returns it to the password alone. A device with no local credential for the vault needs either a fresh invite from the owner or a new-device join from the identity phrase while the membership still names that identity. The stored copy also carries your identity, so a leaked shared-vault password would open your identity in your other vaults too; leave it off if a stolen device is part of your threat model.

## Unlocking your identity on a device

Sync signs everything you push with a key that stays on this device. The first time you unlock the identity, this device derives its own signing key from it and stores that key in the operating system's keychain, sealed to this device and excluded from backups. From then on the vault syncs without asking for your identity, and the identity can stay locked.

Your identity is still needed for the things that belong to you rather than to the device: registering the account, joining a new device, and inviting or removing members. Those actions ask for the recovery phrase even while sync is running. Putting a vault on a server is not one of them, so it does not ask: it happens on its own once the device has a server and a registered identity.

On a device with no stored signing key, the sync status reads **Unlock your identity to sync** with an action that opens the **Identity** block's recovery-phrase entry, and it asks again after every lock until a device key is stored. That is the state of a device whose operating system refused to store the key, and of any device before its first identity unlock.

You only do this once per device. The first time you unlock the identity, the vault remembers it in a device-local file sealed with the vault's own key, so a later unlock of that vault installs it for you. To stand it down, use **Lock identity** in the **Vault members** panel; it stays down until you unlock the identity again. To erase the remembered copy, [delete the vault](/user-guide/settings-and-privacy/delete-a-vault/) on this device. The remembered copy is never synced and never leaves the device.

Because that copy is sealed with the vault's own key, anyone who can unlock the vault on that device (your master password, or a quick-unlock PIN or biometric) can also act as your identity there. Myne records this trade-off in its threat model, and a later release will decouple the identity from the vault credential.

## Key changes

Myne does not yet show a key-change or owner-confirmed-relink state on the member list: identities are derived from the recovery phrase, so re-enrolling on a new device with the same phrase yields the same fingerprint rather than a key change. A future release will surface a genuine key change for out-of-band review. Until then, compare the fingerprint shown for a member out of band if you need certainty about who they are.

## Removing a member

Only the owner can remove a member. Removing someone rotates the vault's keys, so they no longer receive future changes, and the server stops accepting their access.

The remaining members pick up the new key on their next sync or unlock. If a member's device was offline through the removal, it keeps working from the key it had and catches up the first time it reaches the server; nothing has to be re-invited or re-enrolled. A member's stored shared-vault password, PIN or biometric still unlocks after a rotation, so they are not sent back to a fresh invite.

Notes and attachments a member wrote while offline are moved to the new key on that same catch-up, before the new key is installed, so content that never reached the server also survives the removal. That step is what makes removal safe for a member who was working offline; it is not a way to keep access, because the old key no longer opens anything the owner writes afterwards.

## Limits

- **Removal stops future access only.** It cannot erase anything a removed member already synced, copied, or exported, and it does not recall content from their device or their AI provider. Anyone who already holds a copy of the vault keeps it.
- **There is no viewer role.** Every member can read and write. If you need someone to look without changing anything, sharing is not the tool for that today.
- **Authorship is attributable, not preventable.** Each sync push is signed, so a change can be traced to the person who pushed it. The note's [version history](/user-guide/safety-and-recovery/note-snapshots/) also labels each revision with the device that made it, and [live presence](/user-guide/sync-and-devices/live-collaboration/) shows the person while the note is open. None of that is a block on what a member can do, and none of it is a signature: the revision label is a data-model fact a member can set, so it shows you who edited a revision, it does not prove it.
- **AI provider settings are shared, writable, and each member's consent is their own.** A shared vault's preferences sync, so the AI provider, the provider key and the chosen model are part of the shared vault settings. Every member of the vault can read them **and change them**: there is no owner of the provider key and no per-member copy of it, so the key that sends your notes is whichever one the shared settings currently hold, and another member can replace it. Whether to send to that provider at all is a per-device consent, and each member grants it on their own device, but consent is not authorship: consenting on one device does not pin the key that device will use. Treat a shared vault's provider credential as visible to everyone in the vault and changeable by everyone in it. The practical consequence is that a provider key another member pasted badly, with a stray line break from a copy out of a terminal, leaves every member who has consented to send unable to send, until it is replaced. Myne does not repair a key on your behalf and cannot show you the stored one, so the fix is for a member to paste a fresh one from the provider's own page, and the other members see the effect of that paste the way they see any other shared setting.
- **A removed member's private AI profile is scheduled for deletion after a retention period**, an operator policy rather than a cryptographic guarantee; anything they already copied is not recalled.
- **The identity list and the membership graph.** Your sync server knows only the pseudonymous account-to-vault mapping, the accepted exposure described in [How sync works](/user-guide/sync-and-devices/how-sync-works/); it reads no names, no fingerprints, and no note content.
- **Sharing is not on the web client.** Myne in a browser does not offer member sharing, because it depends on your identity as a credential and on signing membership rows with it, which does not belong in a served page.
