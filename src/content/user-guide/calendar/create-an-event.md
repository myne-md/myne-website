---
title: "Create an event"
category: "calendar"
updated: 2027-01-01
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
| **Calendar** | The calendar the event belongs to. Required on the desktop form: an existing calendar is picked from the list, or named if the vault has none yet. |
| **Time zone** | The IANA zone the event's clock is in, shown for a timed event. Required; it seeds from the chosen calendar's zone, and an all-day event carries no zone. |
| **Repeats** | **Never** by default; see [Repeating events](/user-guide/calendar/repeating-events/). |
| **Remind** | A lead before the start, or **No reminder**. |

**Save event** writes the note. Three refusals are worth knowing before you hit them: **The event cannot end before it starts. Change the end date**, **Give the event a calendar. It is what colours the event, and what this view can switch off.**, and **Choose the zone this event's clock is in.** (or **That zone cannot be read on this device. Choose another.**). The calendar name is not paperwork: it is what gives the event its colour and it is the unit **Calendars shown** hides.

A name is one calendar, whatever its case. **Work** and **work** are the same calendar, so a name typed differently later does not split your events into two colours. The calendar list, each calendar's colour, visibility, order and time zone, the **Default calendar**, the **Default time zone** and the all-day **Reminder time** live under **Settings → Editor → Calendar**. A new event starts on the default calendar and inherits that calendar's zone unless you choose another.

While you set a timed event's zone, the form shows the same moment in the event's zone, the calendar's display zone and this device's zone (`{{eventTime}} {{eventZone}} = {{displayTime}} {{displayZone}}`), so you can check the conversion before saving. The display zone is the **Time zone** under Settings → Editor → Editing, or this device when that is empty.

## The sheet on a phone

The phone's sheet asks the same questions in fewer words: **Event title**, **Date**, **Starts**, **Ends (optional)**, **All day**, **Repeats**, **Remind** and **Calendar**, then **Save event**. The calendar is a choice from the vault's calendars with a **New calendar…** entry rather than free typing, and the phone does not show a separate time-zone field: a timed event there takes its calendar's zone (or the default zone). It names time and date problems in place, and its repeat choice is the short form, **Once**, **Daily**, **Weekly** or **Monthly**; anything more involved is edited on a computer.

## Reminders

A reminder fires before the start, by a lead you pick from the form's list, from a minute to a week. What can arrive depends on the client, and each client states its own tier rather than promising the other's:

1. **The switch.** On a computer it is **Settings → Editor → Writing → Task reminders**; on a phone it is in **Settings → Privacy**. Either switch decides whether that device reminds you at all, and it is on unless you turn it off. The setting is per device, so each computer and each phone has its own answer.
2. **The horizon.** **Schedule ahead** decides how far ahead reminders are armed: one, three, five or seven days, a week by default. Myne can only arm a reminder while the vault is open and unlocked, so a lead longer than the horizon is refused by the form with **A reminder reaches at most N days ahead. Pick a shorter lead** rather than stored and silently dropped.
3. **The anchor for all-day events.** An all-day event has no time for a lead to count back from, so it fires at the time set in **Settings → Editor → Calendar → Reminder time**, 09:00 unless you change it. A timed event counts back from its own start in its own zone instead.

On a computer, reminders are in-app only in this build: the notice appears while Myne is open and unlocked, and nothing is registered with the operating system. Closing Myne means the reminder does not arrive; it is not delivered late. The panel says so beside the switch, and there is no "registered through" date because there is no registration to date.

On a phone, the reminder is a local notification registered with the operating system, so it can arrive while Myne is closed. Registration happens only inside an unlocked session, which is why the phone states where the current horizon reaches: **Reminders are registered through <date>. Open Myne before then to keep them coming.** On Android, the phone's **Exact timing** row reports whether the platform delivers at the exact minute or only approximately, and offers to ask for the stricter alarm permission when it does not. iOS delivers at the requested instant and shows no such row.

Only the phone's registrations leave the vault's encrypted files: the operating system holds the reminder's time and an opaque identifier, and draws a fixed **Myne — reminder** body with no note or event text. That is why the horizon is short and why its length is yours to set. A computer registers nothing, so nothing leaves it.

## Editing and removing

Selecting an event opens the form with **Edit event** and **Save event**. If the note changed on another device while the form was open, Myne refuses the save with **This event changed elsewhere, so nothing was saved. Reopen it**, rather than overwriting the newer value.

Removing an event means deleting its note, with the same effect and the same recovery window as any other note; see [Trash](/user-guide/notes-and-organization/trash/).

## Limits

- **A reminder cannot outlive the horizon**, and Myne has to be opened inside it for the next batch to be registered. A reminder that was never registered does not arrive late; it does not arrive.
- **The reminder switch is per device.** Whether this computer or phone sends notifications is a property of that device, not of the vault.
- **A form left open does not hold a lock.** Myne compares what it is about to write against what the note says now and refuses a raced save; it never merges two edits of one event.
- **An event is a note, not an appointment with an owner.** Two people with access to the same vault can both edit it, and the last accepted save wins, as with any note in a shared vault.
