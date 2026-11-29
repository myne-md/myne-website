---
title: "Calendar"
category: "calendar"
updated: 2026-11-29
summary: "The calendar over your notes: what an event actually is inside the vault, where the calendar opens, what happens to a note whose date does not read, and the one surface that leaves events out."
tags: ["calendar", "notes", "basics"]
---

The calendar draws the notes that carry a date on a timeline. Month, week, day and agenda views, events with times and repeating rules, and nothing stored anywhere you cannot read: an event in Myne is an ordinary note with a date in its properties, so it is encrypted, synced, backed up, searchable and linkable by the same machinery that carries every other note. There is no separate event database, no second file format, and nothing to migrate when you stop using the calendar.

## Opening the calendar

On a computer, the calendar is a tab in the workspace. Open it with **Open the calendar** in the command palette, which has the default chord ⌘⇧K on macOS and Ctrl Shift K elsewhere, or with **Open the calendar** on the home surface. **Close the calendar** in the pane's own header closes the tab again.

On a phone, the calendar is one of the client's own tabs.

The calendar needs the vault open. With the vault locked it says **Unlock the vault to see the calendar** rather than drawing an empty grid, because an empty grid is a statement about your schedule and a locked vault cannot make one.

## An event is a note

Create an event and Myne writes a note whose properties mark it as one: `kind: event` and a `start`. Everything else about it is the note machinery you already have. It sits in a folder like any note, it is encrypted with the vault key, it syncs if you have sync on, it is in your backups, its text is in full-text search, a wikilink to it resolves, and the AI and the CLI see it through the same grants as any other note.

The properties that make it an event are documented where the rest of the note properties are, in [Frontmatter properties](/user-guide/markdown/frontmatter-properties/). You do not have to touch them: the form writes them for you. They matter when you want to know what the calendar is actually reading, and when you hand-edit a note or move events between apps with an `.ics` file.

Times are wall clock, on purpose. `09:00` means 09:00 wherever the note is read, and no offset and no time zone name is ever stored in the file. A stored offset would be a coarse location datum inside a document that exports as plain text.

## When a date does not read

A note that says it is an event but whose date does not parse is **not** hidden. The calendar keeps it and lists it in an unreadable group, with the reason named on each row: it has no start, its start is not a date this app can read, it ends before it starts, it has an end time and no start time, or its calendar name is not usable.

That is deliberate. The note claims to be an event, so a reader that silently dropped it, or quietly repaired it, would have removed something you wrote. Fix the property and the event comes back into the view on the next read.

## Limits

- **The notes tree leaves events out.** Your sidebar list and the phone's notes list do not show them, because the calendar is where an event lives and is edited, and listing it twice gives one note two entries. Search, backlinks, the graph, exports and backups all still include it.
- **The calendar is not a second store.** Removing an event means deleting its note, with the same consequences as deleting any note; see [Trash](/user-guide/notes-and-organization/trash/).
- **No time zones.** An event is at its wall-clock time on every device. A schedule that means "wherever I am" needs a different tool, and Myne does not pretend an offset it never stored.
- **Reminders follow the client's tier.** On a computer they appear only while Myne is open and unlocked; on a phone they are registered as local notifications up to a short horizon. [Create an event](/user-guide/calendar/create-an-event/#reminders) states both tiers and why the phone's horizon exists.

## Shortcuts

| Action | macOS | Windows / Linux |
|---|---|---|
| Open the calendar | ⌘⇧K | Ctrl Shift K |

The chord is rebindable in [Settings → Hotkeys](/user-guide/settings-and-privacy/custom-hotkeys/).
