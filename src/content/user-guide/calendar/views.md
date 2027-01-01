---
title: "Month, week, day and agenda"
category: "calendar"
updated: 2027-01-01
summary: "The desktop calendar's four views and the phone's three, how to move between them, the gestures that create, move and resize an event on the hour axis, and where a hidden calendar goes when you untick it."
tags: ["calendar", "notes"]
---

On a computer the calendar has four views over the same events: month, week, day and agenda. The phone has three of them, month, week and day; it has no agenda. One switcher called **Calendar view** moves between them, **Previous** and **Next** step the current view, and **Today** brings you back. The week and day views are where an event's time is edited by hand, because a block on an hour axis can be dragged and its ends can be pulled.

## Month

**Month** lays the month out as a grid of days, Monday first. Each day holds up to three event chips; when a day has more, the last line reads **+N more** and opening that day shows the rest.

The phone's month view is a dot grid instead: a dot marks a day with events, and picking a day lists its events below the grid rather than drawing chips inside the cell. On a computer, a day with nothing on it offers **Add an event on <date>** when you point at it, which opens the form on that date; on a phone, tapping a day in the month grid selects it for the list below, and tapping an empty hour in the week or day view opens the composer. On a computer, the day's own header is marked when it is today.

## Week and day

**Week** and **Day** draw an hour axis with the day's hours down the left and the current time as a line across it. The axis counts the display zone — the **Time zone** under Settings → Editor → Editing, or this device when that is empty — and when that differs from the device's own zone a second, smaller clock sits under each hour. A timed event is drawn at the instant its own stored zone names, converted onto that axis, and a block whose zone differs from the axis names its zone on the block. All-day events sit in a band above the axis rather than at midnight, so an all-day event never looks like a 00:00 appointment.

Three gestures work on the axis, and each has a keyboard or form equivalent, because a drag is never the only way to do something:

- **Draw a range in empty space** to create an event with a start and an end.
- **Drag a block by its body** to move it.
- **Drag a block by an end** to change that one instant.

Dragging snaps to a quarter of an hour, so a block lands on 09:00 or 09:15 rather than wherever the pointer stopped. Nothing is written until you let go, so a drag you abandon changes nothing on disk.

## Agenda

**Agenda** lists what is coming instead of drawing it, over the next 30 days. It is the view to read when the question is "what is next" rather than "what does this week look like", and it is the one that fits a narrow pane without shrinking the day columns. It is a desktop view; the phone has month, week and day only.

## What a row can be

Most rows are events, and one that repeats is labelled with the day it stands for: **One occurrence of a series, on <date>**. On a computer, a task with a due date also appears, labelled **A task due <date>**, because a due date is a date on your schedule and hiding it would make the calendar lie about the day; the phone lists events only. Two events occupying the same time say **overlaps another event** on the row rather than being merged or stacked out of sight.

Selecting an event opens it: the desktop opens its inline form, the phone opens its sheet. Selecting an event's **Open note** control opens the note itself, which is where its body, links and history are.

## Calendars shown

**Calendars shown** lists every calendar name your events carry, each with its colour. Unticking one takes it off the view, and nothing is deleted: the events are still there, still in the note list's search, and the tick brings them back. If that switch cannot be saved, Myne says **That calendar was not switched. It is still as it was** rather than showing a view that disagrees with what it stored.

The list of hidden calendars is a vault preference, not a device preference, so a calendar you switch off on your laptop is switched off on your phone too once the vault syncs.

## Limits

- **The desktop agenda covers 30 days.** It is a list of what is coming, not a search over all time; the month grid and a search over the notes are the way to look further out.
- **The desktop month grid shows three chips per day.** The fourth event is not hidden, it is behind **+N more**, because a cell that grew to fit every event would make the month unreadable. The phone's month is a dot grid with the selected day's list below it.
- **Both clients draw the same event rows.** The desktop pane and the phone screen share one layout and one drag-write implementation, so they cannot disagree about what is on Thursday or where 10:30 is. The views and the extra rows are where they differ: the phone has month, week and day, and it does not add due-task rows.
- **A hidden calendar is still your data.** Hiding is a view setting, not a delete; the only way to remove an event is to delete its note.

## Shortcuts

| Action | macOS | Windows / Linux |
|---|---|---|
| Open the calendar | ⌘⇧K | Ctrl Shift K |
