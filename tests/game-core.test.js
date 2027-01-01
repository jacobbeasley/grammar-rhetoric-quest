import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { GAME_CONFIG } from "../src/config.js";
import { LEVELS, LEVEL_LESSONS, generateGrammarQuestion } from "../src/data/grammar-levels.js";
import { generateLevelMaze, findPath } from "../src/maze-gen.js";
import { createProfile, loadState, setResumeScene, addHallOfFameEntry, STORAGE_KEY } from "../src/storage.js";

function makeMemStorage() {
  const map = new Map();
  return { getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, String(v)), removeItem: (k) => map.delete(k) };
}

test("same-origin isolation guard: unique storageKey, cachePrefix, and manifest id", () => {
  assert.equal(GAME_CONFIG.storageKey, "grq_game_state_v1");
  assert.equal(STORAGE_KEY, "grq_game_state_v1");
  assert.equal(GAME_CONFIG.cachePrefix, "grq-pwa-");
  const manifest = JSON.parse(fs.readFileSync(path.resolve("manifest.webmanifest"), "utf8"));
  assert.equal(manifest.id, "/grammar-rhetoric-quest/");
  const sw = fs.readFileSync(path.resolve("sw.js"), "utf8");
  assert.ok(sw.includes('const CACHE_PREFIX = "grq-pwa-"'));
});

test("all 7 Grammar & Rhetoric worlds have valid mazes, sprites, 10+ quips, hints, and valid questions", () => {
  assert.equal(LEVELS.length, 7);
  for (const lvl of LEVELS) {
    const maze = generateLevelMaze(lvl, 3033);
    const p = findPath(maze.grid, maze.w, maze.h, maze.start.x, maze.start.y, maze.exit.x, maze.exit.y);
    assert.ok(p && p.length > 0);
    for (const m of [...lvl.monsters, lvl.boss]) {
      assert.ok(m.quips.length >= 10);
      assert.ok(m.defeatQuips.length >= 4);
      assert.ok(fs.existsSync(path.resolve(m.sprite)));
    }
    for (let i = 0; i < 6; i++) {
      const q = generateGrammarQuestion(lvl.id);
      assert.ok(q.prompt && q.answer && q.hint);
      assert.ok(q.choices.includes(q.answer));
      assert.equal(new Set(q.choices).size, q.choices.length);
    }
  }
});

test("all 7 Grammar & Rhetoric worlds have 3 lesson slides (21 total) and 15 unique questions each (105 total)", () => {
  let totalSlides = 0;
  let totalUniqueQuestions = 0;
  for (const lvl of LEVELS) {
    const slides = LEVEL_LESSONS[lvl.id];
    assert.ok(Array.isArray(slides) && slides.length === 3, `Expected 3 lesson slides for ${lvl.id}`);
    totalSlides += slides.length;
    for (const s of slides) {
      assert.ok(s.icon && s.title && Array.isArray(s.bullets) && s.bullets.length >= 2 && s.spoken);
    }

    const seenPrompts = new Set();
    for (let i = 0; i < 45; i++) {
      const q = generateGrammarQuestion(lvl.id);
      assert.ok(q.prompt && q.answer && q.hint);
      assert.ok(q.choices.includes(q.answer));
      assert.equal(new Set(q.choices).size, q.choices.length, `Duplicate choice in ${lvl.id}: ${q.prompt}`);
      seenPrompts.add(q.prompt);
    }
    assert.equal(seenPrompts.size, 15, `Expected 15 unique questions in ${lvl.id}, got ${seenPrompts.size}`);
    totalUniqueQuestions += seenPrompts.size;
  }
  assert.equal(totalSlides, 21);
  assert.equal(totalUniqueQuestions, 105);
});

test("profile & Hall of Fame storage", () => {
  const mem = makeMemStorage();
  const { profile } = createProfile("Jennifer", "jennifer", mem, 111);
  setResumeScene({ screen: "maze", profileId: profile.id, levelId: "roots" }, mem);
  assert.equal(loadState(mem).resumeScene.screen, "maze");
  addHallOfFameEntry({ name: "Jennifer", heroId: "jennifer", stars: 28, levelReached: 7, levelName: "Essay Spell-Builder", outcome: "victory" }, mem);
  assert.equal(loadState(mem).hallOfFame[0].stars, 28);
});
