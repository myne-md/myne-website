---
title: "Export a vault without the app"
category: "command-line"
updated: 2027-01-01
summary: "The myne-decrypt command exports a vault to plain Markdown without the app installed, using your master password or the vault's recovery phrase. This article covers building it from source, running it, what it writes, and the two device-local folders it cannot open."
tags: ["backup", "recovery", "privacy", "notes"]
---

The `myne-decrypt` command reads a vault folder (or a `.myne-backup` file) and writes the notes and their attachments out as plain Markdown, without the app installed. It is the tool for the moment you want to walk away with your files and no longer have Myne running.

## Prerequisites

- A vault folder on disk, or a `.myne-backup` file made by the app.
- Your master password, or the credential the vault uses: a vault that still carries its own recovery phrase accepts that phrase; an older vault wrapped to your identity accepts the identity phrase with `--identity`. A vault created today opens with its master password alone.
- macOS, Linux, or Windows. The command is a crate in the application workspace, so you build it from source with the repository's Rust toolchain.

## Building the command

`myne-decrypt` is not distributed as a prebuilt download. It lives in `decrypt/` in the public application repository (`https://github.com/myne-md/myne`), alongside the `myne` CLI and the app. From a checkout of that repository, with the pinned Rust toolchain installed:

```sh
cargo build -p myne-decrypt --release
```

The binary is written to `target/release/myne-decrypt`. Nothing fetches it from a release page, and there is no publisher signature to check on a local build; the source you compiled is the trust anchor.

## Running it

Open a terminal and run:

```
myne-decrypt [--recovery | --identity] [--history] [--yes] <vault-or-backup> <out-dir>
```

`<vault-or-backup>` is the path to your vault folder or your `.myne-backup` file. `<out-dir>` is where the plain Markdown tree is written; it must not already exist.

The command asks for your master password with the prompt hidden as you type. To unlock with a vault's own recovery phrase instead, add `--recovery`. For an older vault whose second credential is your identity phrase, add `--identity`; on a vault created today the identity phrase is not a vault credential, and the command says so rather than trying it. The two flags are different credentials and passing both is a usage error. For scripting, pipe the credential on standard input; there is no `--password` flag and no environment variable, so the credential never appears in a process listing and typed entry never lands in shell history. A piped credential inherits the pipe's own exposure: `echo SECRET |` puts the secret in the invoking shell's history and in the echo process itself, so prefer a file-descriptor redirect or a file only your user can read.

## What it writes

The command writes one `.md` file per note, in the same folder structure the app shows, with attachments in an `attachments/` folder beside them and links rewritten to point at the exported files. Notes you deleted but did not purge are not exported. Note snapshots are not exported unless you add `--history`, which also writes each note's version history under `snapshots/`.

When it finishes it prints the directory it wrote to. Read that line: it names where your plaintext now lives.

## Limits

The command decrypts your vault, so the exported folder is plaintext on disk. If you point `<out-dir>` at a folder that syncs to a cloud service, the command warns you and asks you to confirm with `--yes` before it proceeds.

Two things the command cannot open, because they are sealed under a key held only by the device that made them: a non-empty `captures/` folder (notes dictated from a watch while the vault was locked) and a non-empty `pending-shares/` folder (files shared into the app while it was locked). If either is present, the command says so. Recover those from inside the app on the device that made them.

The command exports the notes and attachments the vault holds. It does not export your custom themes, your personal dictionary, or your saved views.
