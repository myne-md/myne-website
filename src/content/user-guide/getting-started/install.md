---
title: "Install Myne"
category: "getting-started"
updated: 2026-12-05
summary: "How Myne is distributed: source only, with a Nix package that compiles the desktop client from the same checkout. What you need to build a desktop, web or mobile client, which platforms the project tests, and where the guarantees stop."
tags: ["basics", "security"]
---

Myne is **source-only**. The repository flake can build the desktop client for
you (`nix build .#default`), but it compiles the same checkout on your machine;
it is not a prebuilt binary. There are no installers, no app-store listings and
no binary update channel. Every install path builds the client on the machine
that will run it, with your own toolchain.

This article covers what that means in practice, what you need, and which parts
of the build the project actually tests.

## What source-only means

There is nothing to download and run. The flake's package is a build, not a
download.
Myne publishes no stable `.dmg`, `.deb`, `.rpm`, AppImage, Flatpak, snap, Arch
package, `.apk`, `.ipa` or Windows installer, and no store listing. The desktop
and mobile clients are built from the application repository:

- `https://github.com/myne-md/myne` — desktop client, web client and mobile
  clients, with the build instructions in its `README.md` and `AGENTS.md`

The browser client is a separate target in the same tree; [Run your own browser
client](/user-guide/getting-started/run-your-own-browser-client/) covers serving
it yourself. Myne operates no hosted client and no sync service of its own.

## What you need

- **Node.js 22.23.4 or newer** and the pnpm version pinned in `package.json`
  (`packageManager`).
- **Rust**, installed through `rustup`; the repository's `rust-toolchain.toml`
  pins the exact toolchain.
- **The Tauri 2 system dependencies** for your platform. On Linux that means
  the WebKitGTK 4.1, GTK 3, librsvg and related development packages; macOS
  needs Xcode Command Line Tools; Windows needs the WebView2 runtime and the
  MSVC build tools. The application README carries the current package names.
- Disk space and memory for a Rust build. A first desktop build is measured in
  gigabytes, not megabytes.

## Build

From a clone of the application repository:

```bash
pnpm install --frozen-lockfile
pnpm tauri build          # desktop bundle under target/release/bundle/
pnpm web:build            # browser client under web/
```

The mobile clients build through their own Tauri targets; see `mobile/README.md`
in the same repository. The flake also exposes a source-built Nix package
(`nix build .#default`) that compiles the desktop client and its sidecars on
NixOS; there is no prebuilt binary and no stable Nix package. From another
flake: `inputs.myne.url = "github:myne-md/myne/develop";` and
`inputs.myne.packages.${pkgs.stdenv.hostPlatform.system}.default`. `nix develop`
remains the development shell.

## What is verified

- **Linux** is what the project's CI builds and tests.
- **macOS and Windows** build instructions exist, but those platforms are not
  covered by CI. A report from them is welcome and is treated as unverified
  until someone reproduces it.
- **Android and iOS** are built from source by the person who wants them. No
  public APK, IPA or TestFlight build is offered.
- No build is code-signed or notarized by the project. Your operating system
  will warn on first launch; that warning is the honest state of an unsigned
  local build.
- The desktop build is **not reproducible** yet. Two builds of the same commit
  can differ, and nobody outside the project can rebuild a binary and compare
  it to one the project shipped. There is no shipped binary to compare.

## Updating and verifying

There is no vendor update channel. To update a source build, pull the source and
rebuild, or with Nix let the flake input move (`nix flake update`) and rebuild;
the in-app updater cannot replace a store path. Keep your own copy of the build
you rely on. Because a source build comes from your checkout and toolchain, the
verification is the source and the toolchain, not a publisher signature on a
downloaded file.

Historical binaries distributed before the source-only switch are not
maintained and are not a current download channel. The application repository's
`LICENSING.md` explains how to request the corresponding source for one of
those binaries.

## Limits

A local build protects you from a substituted download, not from a compromised
machine, a malicious dependency, or a bug in the source. The application
repository's threat model is the normative description of what Myne defends
against; this page does not add a guarantee to it.
