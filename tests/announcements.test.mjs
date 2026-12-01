import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const items = JSON.parse(readFileSync(new URL("../data/announcements.json", import.meta.url), "utf8"));

test("there is at least one announcement", () => {
  assert.ok(items.length > 0);
});

test("every announcement has id, title and body", () => {
  for (const a of items) {
    assert.ok(a.id, "missing id");
    assert.ok(a.title && a.title.trim(), `announcement ${a.id} has no title`);
    assert.ok(a.body && a.body.trim(), `announcement ${a.id} has no body`);
  }
});
