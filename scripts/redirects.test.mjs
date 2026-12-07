// The sticker URL must stay a temporary redirect.
//
// A printed QR code cannot be recalled, so https://myne.md/repo is served by nginx as a 302:
// the destination is expected to change when the repo moves. A 301 is cached by browsers
// and by scanner in-app browsers, so a code scanned once would keep following the old
// target with no way to fix it. This guard reads the shipped nginx config rather than a
// build artifact, because the redirect exists only in front of the container.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const nginx = readFileSync(new URL("../nginx.conf", import.meta.url), "utf8");

/** Every `location = /path { … return <code> <target>; }` the config declares. */
function exactLocations(source) {
  const found = new Map();
  for (const match of source.matchAll(/location\s*=\s*(\S+)\s*\{([^}]*)\}/g)) {
    const ret = match[2].match(/return\s+(\d{3})\s+(\S+?);/);
    if (!ret) continue;
    found.set(match[1], {
      status: Number(ret[1]),
      target: ret[2],
      body: match[2],
    });
  }
  return found;
}

const locations = exactLocations(nginx);

test("the sticker entry point answers both spellings", () => {
  for (const path of ["/repo", "/repo/"]) {
    assert.ok(locations.has(path), `nginx.conf has no location for ${path}`);
  }
});

test("the sticker entry point is a 302, never a 301", () => {
  for (const path of ["/repo", "/repo/"]) {
    assert.equal(
      locations.get(path).status,
      302,
      `${path} must be temporary; a 301 would be cached by printed-code scans`,
    );
  }
});

test("the sticker entry point is not cacheable", () => {
  for (const path of ["/repo", "/repo/"]) {
    assert.match(
      locations.get(path).body,
      /Cache-Control\s+"no-store"/,
      `${path} must say no-store so no client keeps the old target`,
    );
  }
});

test("the sticker entry point leaves the origin and both spellings agree", () => {
  const bare = locations.get("/repo").target;
  const slashed = locations.get("/repo/").target;
  assert.equal(bare, slashed, "/repo and /repo/ must point at the same target");
  assert.match(
    bare,
    /^https:\/\//,
    "/repo must redirect off-origin to an absolute https URL",
  );
});
