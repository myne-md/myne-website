---
title: "The home surface"
category: "notes-and-organization"
updated: 2027-01-01
summary: "The home surface is a tab you arrange yourself: cards for recent notes, today's tasks, the files you reach for, favorites and more. You move and resize cards by hand, add widgets from the page menu, and can make Myne open this surface on start on this device."
tags: ["notes", "workspace"]
---

The home surface is a tab like any other, except that it holds cards instead of a note. It is where a session can start, so the first thing you see is the work you were doing rather than a chooser. You arrange it directly on the surface, with no separate edit mode.

Open it from **Go to Home** in the command palette, or from the **Home** entry in a new tab's destination list. Once it is open it behaves like every other tab: it can sit beside a note in a split pane, it can be pinned, and closing it loses nothing.

## Arranging it

- **Add a card**: right-click anywhere on the page (or use the button beside **Home options** on the header) and open **Add a widget**. The menu groups the cards the build can draw under Write, Find, Time, Files, Vault and Agent. The Agent group is offered only when AI is on.
- **Move a card**: drag its title grip to another position on the grid. Hovering a card reveals the grip in its top-left corner; a headerless card such as **Start a chat** has the grip in that corner too.
- **Resize a card**: drag the corner handle at the card's bottom-right corner. Width moves in quarter steps and height in whole rows, and the rest of the board reflows around it.
- **From the keyboard**: focus a card's grip and use the arrow keys to move it; **Shift+Left** and **Shift+Right** change its width and **Up**/**Down** change its height; **Delete** or **Backspace** removes it, with an undo toast.
- **Remove a card**: right-click it and choose **Remove <name>**, or use its own `⋯` menu. The card it draws is not deleted with it: removing the recent-notes card removes a view, not a note.
- **Start on Home**: **Open this on start…** in the page menu opens the device-local setting that decides whether this surface is what Myne opens on startup.

Arranging is stored in the vault and syncs, so a layout you set on one device is the layout the others receive. The one exception is the start switch, which is device-local on purpose.

**Reset this board** in the page menu restores the default arrangement; it carries an undo, but it also destroys any text typed into the cards it brings back.

## What the cards are

| Card | What it shows |
|---|---|
| **Start a chat** | A composer that opens a conversation with the line you type already written |
| **Quick capture** | Starts a note without leaving the surface |
| **Note to self** | A line you keep on the board itself |
| **Templates** | Start from a note you have made before |
| **Recent notes** | The notes you have opened on this device, most recent first |
| **Favourites** | The notes you starred |
| **Saved views** | The views you saved in the library |
| **Reference sets** | The folders that hold files, so a file library is one press away |
| **Your vault** | The graph, with a count of the notes in it |
| **Today's tasks** | The open tasks across the vault |
| **Coming up** | What the calendar holds for the next week |
| **Recent files** | Attachments, as previews |
| **Unused files** | Attachments no note points at |
| **Writing** | The word counts as the vault grows |
| **Storage** | How many attachments the vault holds |
| **Sync** | Whether this vault is reaching your other devices |
| **Ask the agent** | Opens the agent from the surface, offered only when AI is on |

Each card says what is missing rather than showing an empty box: **Nothing is due today.** **No files yet. Import one from the file library.** A card whose folder holds nothing says so in the same voice.

## A card from a newer version

A card a newer build of Myne added stays where it is. The older build cannot draw it, so it shows **Not available yet.** and keeps the position, which means the layout survives a device that has not been updated yet. Nothing is dropped and nothing is reordered silently.

## Limits

The surface is a desktop and mobile surface, not a web one. It reads the same vault as the rest of the app, so a card shows what this device has: a note that has not synced yet is not in **Recent notes** on the other machine.

The start switch is device-local. If you turn it off, Myne goes back to whatever the app opened on before, which is the note list.
