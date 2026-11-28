---
title: "Create an event"
category: "calendar"
updated: 2026-11-28
summary: "The event form on a computer and the sheet on a phone: title, start and end, all day or at a time, the calendar name that gives an event its colour, and the reminder lead and the horizon it has to fit inside."
tags: ["calendar", "notes"]
---

An event starts from the grid: a click on a day, or a range drawn on the hour axis, opens a form with the date already filled in. Fill in what it is and when it happens, give it a calendar name, optionally add a repeat and a reminder, and save. Myne writes a note, and the calendar reads it back.

## The form on a computer

| Field | What it takes |
|---|---|
| **Event title** | What the event is. Required; **Give the event a title** is the refusal. |
| **Starts** | A date, and a time or **All day**. |
| **Ends** | Optional. **Add an end** reveals it, **Remove the end** takes it away. It cannot precede the start. |
| **Repeats** | **Never** by default; see [Repeating events](/user-guide/calendar/repeating-events/). |
| **Remind** | A lead before the start, or **No reminder**. |
| **Calendar** | A name for the event's calendar. Required on the desktop form. |

**Save event** writes the note. Two refusals are worth knowing before you hit them: **The event cannot end before it starts. Change the end date**, and **Give the event a calendar. It is what colours the event, and what this view can switch off.** The calendar name is not paperwork: it is what gives the event its colour and it is the unit **Calendars shown** hides.

A name is one calendar, whatever its case. **Work** and **work** are the same calendar, so a name typed differently later does not split your events into two colours.

## The sheet on a phone

The phone's sheet asks the same questions in fewer words: **What is it?**, **Starts**, **Ends (optional)** and **Calendar (a name)**, then **Add to the calendar**. It validates as you type and names the problem in place: **Use YYYY-MM-DD** for a date, and **A time is written like 09:00, 24-hour** for a time. Its repeat choice is the short form, **Once**, **Daily**, **Weekly** or **Monthly**; anything more involved is edited on a computer.

## Reminders

A reminder fires before the start, by a lead you pick from the form's list, from a minute to a week. Three things bound what can actually arrive, and all three are settings rather than promises:

1. **The switch.** **Settings → Editor → Writing → Task reminders** decides whether this device sends them at all; it is on unless you turn it off. That panel also holds **Show task text**, which decides whether the notification carries the event's title or only that something is due, and **Exact timing**, which asks the operating system for a precise delivery rather than an approximate one. Those three are device settings, so a computer can send notifications while your phone stays quiet.
2. **The horizon.** **Schedule ahead** decides how many days of reminders are registered at once: one, three, five or seven, a week by default. Myne can only register reminders while the vault is open and unlocked, so the row states where the current horizon reaches: **Reminders are registered through <date>. Open Myne before then to keep them coming.** A lead longer than the horizon is refused by the form with **A reminder reaches at most N days ahead. Pick a shorter lead** rather than stored and silently dropped.
3. **The anchor for all-day events.** An all-day event has no time for a lead to count back from, so it fires at the time set in **Settings → Editor → Calendar → All-day reminder time**, 09:00 unless you change it. A timed event counts back from its own start instead.

Pending reminders are the one part of this that leaves the vault's encrypted files: to be delivered while Myne is closed, a reminder's time and text have to be registered with your operating system, where they are the operating system's data and appear on a lock screen. That is why the horizon is short and why its length is yours to set. The panel states the same thing in its own words beside the switch.

## Editing and removing

Selecting an event opens the form with **Edit event** and **Save event**. If the note changed on another device while the form was open, Myne refuses the save with **This event changed elsewhere, so nothing was saved. Reopen it**, rather than overwriting the newer value.

Removing an event means deleting its note, with the same effect and the same recovery window as any other note; see [Trash](/user-guide/notes-and-organization/trash/).

## Limits

- **A reminder cannot outlive the horizon**, and Myne has to be opened inside it for the next batch to be registered. A reminder that was never registered does not arrive late; it does not arrive.
- **The reminder switch is per device.** Whether this computer or phone sends notifications is a property of that device, not of the vault.
- **A form left open does not hold a lock.** Myne compares what it is about to write against what the note says now and refuses a raced save; it never merges two edits of one event.
- **An event is a note, not an appointment with an owner.** Two people with access to the same vault can both edit it, and the last accepted save wins, as with any note in a shared vault.
