import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const exercises = JSON.parse(readFileSync(new URL("../lib/exercises.generated.json", import.meta.url), "utf8"));

const categories = ["lower", "upper", "core", "cardio", "mobility"];
const kinds = ["cycle", "alternating", "hold", "sequence"];
const views = ["front", "side", "floor"];

test("the catalog lists all 52 exercises", () => {
  assert.equal(exercises.length, 52);
});

test("exercise ids are unique, URL-safe slugs", () => {
  const ids = exercises.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/);
});

test("every exercise has valid fields", () => {
  for (const e of exercises) {
    assert.ok(e.name && e.unit && e.tip, `${e.id}: name, unit and tip are required`);
    assert.ok(categories.includes(e.category), `${e.id}: bad category ${e.category}`);
    assert.ok(kinds.includes(e.kind), `${e.id}: bad kind ${e.kind}`);
    assert.ok(views.includes(e.view), `${e.id}: bad view ${e.view}`);
    assert.ok(Number.isInteger(e.difficulty) && e.difficulty >= 1 && e.difficulty <= 5, `${e.id}: bad difficulty`);
    assert.ok(Number.isInteger(e.target) && e.target > 0, `${e.id}: bad target`);
    assert.equal(typeof e.needsFloor, "boolean");
    assert.equal(typeof e.jumping, "boolean");
  }
});

test("every category has at least one exercise", () => {
  for (const c of categories) assert.ok(exercises.some((e) => e.category === c), `no exercises in ${c}`);
});
