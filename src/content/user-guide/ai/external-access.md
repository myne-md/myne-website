---
title: "Let an AI tool read your vault"
category: "ai"
updated: 2027-01-01
summary: "External access lets a program you configure reach your vault through the myne-mcp helper that ships inside Myne. It is off until you turn it on, shares the same door as the CLI, lets you choose each connection's folders, verbs and visible states, and leaves what the connected tool does with what it reads outside Myne."
tags: ["ai", "privacy", "security"]
---

External access opens your unlocked vault to programs you configure yourself, usually AI clients that speak the Model Context Protocol. Myne ships the half that talks to those clients (`myne-mcp`) inside its own bundle, and the half that decides what may be read or written stays in the app, behind the same door the `myne` terminal client uses. It is off by default, every connection carries its own grant and tool switches, and Myne cannot see what a connected tool does with what it reads.

This is the surface to reach for when you want an assistant you already run to look things up in Myne, rather than asking Myne's own chat to do it. If you want Myne's chat instead, see [Turning on AI](/user-guide/ai/turning-on-ai/).

## Prerequisites

- The desktop app on a computer. External access is absent on the web client and on a phone, and an absent control is not the same as a disabled one: those clients have no sidecar to run.
- **Connections** visible: **Settings → Connections**. That panel is top-level and needs no Developer mode; it lists the CLI, the browser clipper and the external MCP clients in one place, because all three are doors into the same vault (myne-md/myne#1077).
- The client you want to connect, installed and able to start a program as its MCP server. Myne does not install or configure that program.
- An unlocked vault. The connection list can be read while the vault is locked, but nothing on the other side of it answers until you unlock.

## Turning it on and adding a connection

1. Open **Settings → Connections** and find the **External MCP clients** section. Its **External access** switch reads **Off. No AI tool can reach this vault through `myne-mcp`.** while it is off.
2. Turn the switch on. It is the **same switch** as **Terminal access**: one door with two ways in, `myne` for you and `myne-mcp` for a program you configure. Turning either one off closes both. Once on, the helper says **On while this vault is unlocked. Myne cannot see what a connected tool does with what it reads.**
3. Press **Add a connection**. The wizard has three steps: **Tool**, **Setup** and **Access**.
4. In **Tool**, choose the client you are connecting, or open **Other clients** to copy the raw command for any MCP client. Myne names the client you picked and shows the matching configuration path.
5. In **Setup**, copy the snippet into that client's configuration and restart the tool. You also name the connection. **Connection name** is what the grant is keyed on, so it must be the name your client sends. The panel says what that means: a connection name is a label, not a password, and any program running as you can use any name it likes.
6. In **Access**, decide the grant:
   - **Read and write the whole vault** is on by default. While it is on, the connection reads every folder except the ones you add under **Leave out**, and writes follow that same readable scope, including the vault root and folders created later. A write keeps a restore point you can take back.
   - Switch **Read and write the whole vault** off to choose exact folders instead. Then the picker lists the folders the connection may use, and both reads and writes are limited to the folders you name; a folder created later stays out until you add it.
   - Under **Tools**, every verb the build can serve has its own switch. All except the version probe can be switched off for that connection. The note under the list states the read budget: reads are budgeted per connection in a moving window, and the count lives in memory, so quitting Myne clears it.
   - Under **Other states**, choose whether the connection may address **Archived notes**, **Conflicted notes**, **Templates** and **Trash** as well as live notes. Live notes are always included; a state left off is refused for that connection.
7. Press **Approve**. What you approved is stored per connection on this device.

The connection row then shows the connection's name, what it may read, what it may write, which tools it has, and when you approved it and last used it. **Change what it may use** reopens the Access step; **Revoke** removes the grant and takes effect on its next call rather than at the next restart, and leaves the other connections alone. If a connection was approved by an older build under the opposite scope rule, the row asks you to **Approve again** before it will read anything.

When a tool asks outside what its grant allows, nothing is written and the request waits under **Waiting for you**. It names the connection and the folder, and offers **Allow** (which extends that one grant by that one folder, never past what the connection may read), **Allow all**, or **Dismiss**. Dismissing changes no grant and does not tell the client, so its next attempt asks again. While the approval dialog is open the vault is open; once you close Myne, the door closes.

Below the connections, **Recent calls** lists the last calls this session answered, newest first: time, connection, verb, target, outcome and duration. It never shows note text, titles or queries.

## What a connection can do

**Reading** covers the folders in its grant and nothing else. **Writing** covers the same folders when the whole-vault switch is on, or only the exact folders you selected when it is off. A connection approved with every write verb switched off can look and cannot change anything.

The shipped surface has 28 verbs. The read verbs are: search notes, read one note, read several notes, list notes, list folders, report the vault state, list attachments, find notes embedding a file, read a file's text, read the calendar, list saved views, list a note's saved revisions, and read recent vault changes. The write verbs are: create a note, append to a note, set one note field, edit an exact passage, move a note, move a note to Trash, restore a trashed note, archive or unarchive a note, mark or unmark a note as a template, restore a saved revision, import a file, rename an attachment, and move an attachment. No verb deletes a note permanently or runs a shell, fetches a URL, reads the clipboard or writes outside the vault; a note sent to Trash can be restored again. Whole-body replacement exists only as **Restore a saved revision**, whose body comes from your own snapshot store under the same scope gate and restore point. An attachment rename changes its display name, not the content-addressed id.

### What a write actually does

Every write is checked by the app, not by the client. Before a single byte changes, the app re-reads the target from disk, re-checks the grant against the vault as it is at that moment, and takes a restore point, which is the same snapshot history your own edits enter: undo is yours, and it is in the place you already look. **If the restore point cannot be taken, the write does not happen.** A note whose editor tab is open is refused rather than merged, so a change arriving while you are typing cannot disappear into a merge you cannot see. An edit names an exact passage, and a passage that has moved since the client read it is refused rather than applied to the wrong text.

A create has no restore point, and that is arithmetic rather than an omission: before it runs there is no note to snapshot and no id to snapshot it under. Undoing one means deleting the note, which you do in the app.

### When a write or read lands outside the grant

Nothing is written and nothing is silently dropped. The attempt waits as a request under **Waiting for you** naming the connection, the folder and the verb. **Allow** extends that one grant by exactly that one folder, never past what the connection may read; **Dismiss** drops the row and changes no grant, and the client is not told, so its next attempt asks you again rather than being quietly narrowed. A request is a proposal: nothing has been applied while it waits, and accepting re-reads the grant as it is at that moment, so a request left in a synced backup cannot re-apply a decision you have since changed.

In whole-vault mode an entry in **Leave out** takes its whole subtree, so leaving out `private` also leaves out `private/2026`, while a folder named `privatestuff` is a different folder and stays readable. The vault root is a folder like any other: leaving it out stops notes filed at the top level from being read and leaves every named folder alone. In exact-folder mode the set works the other way round: only the folders you named are in scope, including their subtrees.

The scope is resolved in the app from the approval it stored, by name, on every call. A client cannot widen its own scope, name a folder it was not granted, or claim another connection's name to borrow its scope. An approval has no expiry: it stands until you revoke it.

### When the door will not answer

Four states are told apart, because each one has a different fix, and each arrives as a refusal the client can show you rather than as a failure it can only report as broken:

- The vault is **locked**: unlock it, and the next call works.
- The door is **off**: either the External access switch or Terminal access is off, and both close it.
- The app is **not running**: start Myne, and open the vault.
- The approval **needs re-approving**. An approval made by an earlier build named the folders that *were* readable rather than the folders left out, and Myne will not guess which of the two a stored approval meant, so it refuses rather than answering under the wrong reading. The connection row says so and offers **Approve again**, which rewrites the approval under the current wording; check what it will cover before pressing it.

Asking a client what tools it has keeps working in all four states, because that answer comes from the helper rather than from the app. A refused call still counts against the same rate limit the terminal client is held to, so a client that retries in a loop is throttled rather than free to probe.

## Limits

- **The connection name is a label, not a password.** Any program running as you on this machine can present any name it likes, and Myne cannot tell one program from another under your account. The approval decides what is shared with whom; it is not a check that the program asking is the one you meant.
- **Approvals are per device.** They are stored on the device you made them on. A second computer or a phone starts with none and has to be asked again, so approving on this machine shares nothing with your other machines.
- **What the connected tool does with what it reads is outside Myne.** That program runs on your machine, ships separately, has its own network access, and is not covered by Myne's no-egress guarantee, which binds the app's own window and nothing else. Once text is handed over, where it goes is the other program's decision. This is stated on the section itself and again at the moment you approve, because that is the moment the decision is made.
- **In whole-vault mode a new folder is readable and writable by default.** An approval covers your vault except for the folders you left out, so a folder you create afterwards is already covered, and a folder you create as a *sibling* of one you left out is not protected by it. That is the trade this model makes, and it is why the connection row states the count of folders left out rather than a count of folders shared. In exact-folder mode the reverse holds: a new folder is out until you add it. Revoking is the only way to take a grant back, and it takes it back for that name only.
- **A write grant is not a per-write prompt.** You are not asked to approve each change. What you approved is the folder scope, the door and the enabled verbs, and the compensating controls are the restore point every write to an existing note takes, the refusal path for a note you have open, and the request queue for anything outside the scope. If you want to be asked each time, switch the write verbs off and let requests arrive in the queue.
- **A connected tool can act, and it reads what it writes.** It can create, append, edit, move, archive and trash inside its grant, so a note it wrote is content it also saw, and text it copied from anywhere is now in your vault. Permanent deletion is your act, since no verb here deletes a note permanently.
- **Developer mode is not a security boundary.** It hides and reveals settings. Turning it off does not turn External access off, and anything you left on keeps running. Switch the feature off from its own control first.

For the wider picture of what AI in Myne may and may not see, including the models that run on your device and what a remote provider receives, see [AI privacy and limits](/user-guide/ai/ai-privacy-and-limits/).
