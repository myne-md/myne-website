---
title: "Calendar"
category: "calendar"
updated: 2027-01-01
summary: "The calendar over your notes: what an event actually is inside the vault, where the calendar opens, what happens to a note whose date does not read, and the one surface that leaves events out."
tags: ["calendar", "notes", "basics"]
---

The calendar draws the notes that carry a date on a timeline. Month, week, day and agenda views, events with times and repeating rules, and nothing stored anywhere you cannot read: an event in Myne is an ordinary note with a date in its properties, so it is encrypted, synced, backed up, searchable and linkable by the same machinery that carries every other note. There is no separate event database, no second file format, and nothing to migrate when you stop using the calendar.

## Opening the calendar

On a computer, the calendar is a tab in the workspace. Open it with **Open the calendar** in the command palette, which has the default chord ⌘⇧K on macOS and Ctrl Shift K elsewhere, or with **Open the calendar** on the home surface. **Close the calendar** in the pane's own header closes the tab again.

On a phone, the calendar is one of the client's own tabs.

The calendar needs the vault open. With the vault locked it says **Unlock the vault to see the calendar** rather than drawing an empty grid, because an empty grid is a statement about your schedule and a locked vault cannot make one.

## An event is a note

Create an event and Myne writes a note whose properties mark it as one: `kind: event`, a `start`, a `calendar`, and — for a timed event — a `timezone`. Everything else about it is the note machinery you already have. It sits in a folder like any note, it is encrypted with the vault key, it syncs if you have sync on, it is in your backups, its text is in full-text search, a wikilink to it resolves, and the AI and the CLI see it through the same grants as any other note.

The properties that make it an event are documented where the rest of the note properties are, in [Frontmatter properties](/user-guide/markdown/frontmatter-properties/). You do not have to touch them: the form writes them for you. They matter when you want to know what the calendar is actually reading, and when you hand-edit a note or move events between apps with an `.ics` file.

A timed event stores a wall-clock time and the IANA time zone that clock belongs to: `start: 2026-12-09 19:30` with `timezone: Europe/Istanbul` means half past seven in Istanbul. `09:00` with `timezone: Europe/Berlin` is therefore a different instant from `09:00` with `timezone: America/New_York`. An all-day event is a date only and carries no zone. The display zone in Settings decides which hours the calendar's axis counts, and an event is drawn at its own zone's instant; a stored numeric offset is never used.

## When a date does not read

A note that says it is an event but whose date does not parse is **not** hidden. The calendar keeps it and lists it in an unreadable group, with the reason named on each row: it has no start, its start is not a date this app can read, it ends before it starts, it has an end time and no start time, or its calendar name is not usable.

That is deliberate. The note claims to be an event, so a reader that silently dropped it, or quietly repaired it, would have removed something you wrote. Fix the property and the event comes back into the view on the next read.

## Limits

- **The notes tree leaves events out.** Your sidebar list and the phone's notes list do not show them, because the calendar is where an event lives and is edited, and listing it twice gives one note two entries. Search, backlinks, the graph, exports and backups all still include it.
- **The calendar is not a second store.** Removing an event means deleting its note, with the same consequences as deleting any note; see [Trash](/user-guide/notes-and-organization/trash/).
- **The event's zone is stored in the note.** A timed event carries its IANA zone name in its properties, so the name is protected at rest with the rest of the note but appears in a plaintext export of that note. Myne stores no numeric offset; a changing UTC offset is recomputed from the zone name and the date, including daylight saving.
- **Reminders follow the client's tier.** On a computer they appear only while Myne is open and unlocked; on a phone they are registered as local notifications up to a short horizon. [Create an event](/user-guide/calendar/create-an-event/#reminders) states both tiers and why the phone's horizon exists.

## Shortcuts

| Action | macOS | Windows / Linux |
|---|---|---|
| Open the calendar | ⌘⇧K | Ctrl Shift K |

The chord is rebindable in [Settings → Hotkeys](/user-guide/settings-and-privacy/custom-hotkeys/).
