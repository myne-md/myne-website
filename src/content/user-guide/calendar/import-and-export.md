---
title: "Import and export calendar files"
category: "calendar"
updated: 2027-01-01
summary: "What an .ics file carries into your vault and what it cannot, why a re-import matches instead of duplicating, what the export writes and what it leaves out, and why neither direction is a backup."
tags: ["calendar", "import", "backup"]
---

A calendar file is how an event leaves Myne and how one arrives from another app. **Export as .ics** writes one file with the events in your vault, and **Import an .ics file** reads one back into notes. Both directions go through the same codec a shared file is read with, and the import writes notes through the same writer a click in the grid uses, so an imported event is not a second kind of event.

## Importing

1. Open the calendar and press **Import an .ics file**.
2. Pick the file. Myne reads it from disk rather than passing its bytes through the page, and enforces its size limit while reading.
3. Read the result line. **Imported N events from file** means exactly that. **Imported N events from file, and left M that this vault already has** means some of the file was already here.

Import needs the desktop app. It takes a file path, and the browser client has no file-path dialog to offer, so the control is absent there rather than present and broken. Export works in both, because a download needs no dialog.

**A re-import matches, it does not duplicate.** Each imported event keeps the identity its `.ics` file gave it, and a second import of the same file recognises the events this vault already holds and writes nothing for them. That is what makes importing an updated copy of the same calendar an everyday action rather than a cleanup.

**A refusal names the reason.** Myne reads a foreign file defensively, and refuses the whole file rather than importing part of it, because a half-read calendar is worse than a rejected one. The messages say which of these it was:

- **That file is larger than Myne will read (1 MiB).** A calendar file that size is not a calendar.
- **That file is not an .ics calendar.** A line is neither `NAME:value` nor `NAME;param:value`.
- **That file carries a start time Myne cannot read**, or **names a time zone this device does not know**, so nothing was imported.
- **That file marks an event as a date and also gives it a time**, which is two contradictory statements about one event.
- **That file repeats on a rule Myne does not support**, so nothing was imported.
- **That file has an event with no start time**, and an event without a start is not a place on a calendar.
- **That file has no events in it.**

**A named zone is kept.** A timed event that arrives with a `TZID` the device knows keeps that name, and its `start` wall clock stays the file's clock in that zone; a UTC time arrives as `timezone: UTC`. A floating time with no zone takes the target calendar's zone, then the default zone. A `TZID` this device does not know refuses the whole file rather than guessing, and nothing is moved onto the device's clock behind your back.

**Cancellations arrive as cancellations.** A series whose file excludes certain dates keeps those exclusions: importing, exporting and importing again does not resurrect the weeks you removed.

## Exporting

**Export as .ics** writes one file named for the day the calendar is anchored on, such as `myne-calendar-2026-11-28.ics`, and reports **Wrote N events to file**. On a computer it opens your save dialog; in a browser it downloads the file. With nothing on the calendar it says **There is nothing in the calendar to export yet**, and a write that fails says **Could not write that .ics file** rather than leaving you with a filename and no file.

The export covers your calendar rather than the view you happen to be looking at, so a filtered month does not decide what the file contains. A repeating event is written once with its rule, not once per appearance, so the file stays a description of the series. A rule Myne cannot read is exported without a rule instead of being written back as if it were one.

## Limits

- **An `.ics` file is not a backup.** It holds events and their times, not notes: no body text, no attachments, no history, no snapshots, and nothing encrypted. The vault's own backup is [Back up your vault](/user-guide/safety-and-recovery/back-up-your-vault/); notes from another app come through [Import your notes](/user-guide/attachments-and-import/import-your-notes/).
- **A file outside the vault is plaintext.** Whatever an `.ics` carries is readable by anything that can open it, including a mail attachment of it, and that includes the event's zone name. That is the price of exchanging events with another app, and it is why export is something you do rather than something Myne does on a schedule.
- **Import only creates.** A file whose events were edited between two imports updates nothing, because the writer does not modify an event it did not write. The new values arrive only for events the vault does not already have.
- **An event you typed has no imported identity.** If a file names an event that was created in Myne by hand, the vault cannot know the two describe the same meeting, so the import adds a second note. The alternative would be guessing by title and time, which is how an importer silently deletes the wrong thing.
