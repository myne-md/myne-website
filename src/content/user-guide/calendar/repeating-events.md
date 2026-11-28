---
title: "Repeating events"
category: "calendar"
updated: 2026-11-28
summary: "How a series is one note rather than many events, the rules the form can build, how a month-end rule keeps or loses its day, and what cancelling or retiming a single appearance actually writes."
tags: ["calendar", "notes"]
---

A repeating event is one note. The rule lives in that note's properties, and the calendar projects the rule into one appearance per date inside the range it is drawing. There is no separate copy of the event for each Thursday, so changing the series changes every appearance at once, and cancelling one date is a field on the same note rather than a note to find and delete.

## The rules the form builds

**Repeats** starts at **Never**. The form offers four shapes:

| Shape | Controls | Reads as |
|---|---|---|
| Interval | **Every**, **How many**, **Per how long** (Days, Weeks, Months, Years) | every two weeks, every three months |
| Weekday set | **On a weekday**, then a day picker | every Tuesday and Thursday |
| Day of the month | **On a day of the month**, then **Day of the month** or **The last day** | the 15th of every month |
| Position in the month | **Which one** (**First**, **Second**, **Third**, **Fourth**, **Last**) plus a weekday | the second Wednesday of every month |

The phone's sheet offers the short form of the same idea, **Once**, **Daily**, **Weekly** and **Monthly**, and the longer rules are edited on a computer.

A rule is chosen, never typed. The bytes in the note are always the canonical English form of the rule, whatever language the app is in, so a vault opened on a differently configured device stays readable to its owner. If you hand-edit a rule into something the app does not recognise, the note keeps those bytes and the calendar reports the rule as unrecognised; it does not fall back to a default and start guessing.

## Month-end rules, and the one decision that matters

Two rules that look alike behave differently at the end of a short month, and the difference is worth knowing before you pick one:

- **Every month**, from 31 January, gives 28 February and then **28 March**. The rule counts from the previous date, so it drifts to the end of the month and stays there.
- **Day 31 of every month**, from 31 January, gives 28 February and then **31 March**. The rule is anchored to the position in the calendar, so a short month clamps only for its own occurrence.

The same clamping applies to positions: asking for the fifth Wednesday in a month that holds four gives that month's last Wednesday rather than spilling into the next month.

## One appearance at a time

Selecting one appearance of a series does not edit the series. It says **This is one occurrence of a series, on <date>. To change it, edit the series or add a one-off on this day**, and offers exactly three answers:

- **Edit the series** opens the series note's own form, where the rule and the time live.
- **Cancel this one** takes that date out of the series. The date is recorded in the note's own property, so the cancellation survives a sync, an export and a re-import, and it is not a deleted note.
- **Start this one at** retimes that date only: **Only this day changes. The rest of the series keeps its own time**, and **Change the time** writes it. The day stays the same and the duration stays the same; only the wall-clock start moves.

**Add a one-off on this day** is the fourth answer, and it is a new note: an event on that day carrying the series' duration and no rule. It exists because moving an appearance to a *different day* has nowhere to be stored in a series that is one note with one rule. A moved occurrence would be a second record of the same event, and the note would then disagree with itself. A one-off note is the honest version of that intent, and it is also what to make when a meeting moves rather than repeats.

## Limits

- **A series has no end date.** There is no "until March" and no "ten times": it repeats until you change the rule, cancel dates, or delete the note. Delete the note and every appearance goes with it, because they were never separate records.
- **An occurrence cannot move to another day.** The time on one date can change and the date can be cancelled; the day itself cannot. See the one-off path above.
- **A failed cancellation is reported, not hidden.** If the note changed while the cancellation was being written, Myne says **That occurrence could not be cancelled. It is still in the calendar** rather than showing a gap that is not in the note.
- **The rule vocabulary is closed on purpose.** It is the same vocabulary repeating tasks use, so a change in one place cannot mean two things in two places; see [Tasks](/user-guide/notes-and-organization/tasks/) for the task side of it.
