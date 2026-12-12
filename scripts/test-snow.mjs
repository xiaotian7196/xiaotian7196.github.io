import assert from "node:assert/strict";
import test from "node:test";
import { createFlake, flakeCountForWidth, stepFlake } from "../src/snow.ts";

function makeRand(values) {
  let i = 0;
  return () => values[i++ % values.length];
}

test("flakeCountForWidth scales within bounds and rejects non-positive widths", () => {
  assert.equal(flakeCountForWidth(0), 0);
  assert.equal(flakeCountForWidth(-100), 0);
  assert.equal(flakeCountForWidth(Number.NaN), 0);
  assert.equal(flakeCountForWidth(360), 28);
  assert.equal(flakeCountForWidth(1200), 60);
  assert.equal(flakeCountForWidth(4000), 80);
});

test("createFlake distinguishes crystal flakes from fine snow dots", () => {
  const crystal = createFlake(1000, 800, true, makeRand([0.1, 0.5, 0.25, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.8]));
  assert.equal(crystal.crystal, true);
  assert.ok(crystal.radius >= 3.2);
  assert.ok(crystal.x >= 0 && crystal.x <= 1000);
  assert.ok(crystal.y >= 0 && crystal.y <= 800);

  const dot = createFlake(1000, 800, false, makeRand([0.9, 0.5, 0.25, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.2]));
  assert.equal(dot.crystal, false);
  assert.ok(dot.radius >= 1 && dot.radius < 3.2);
  assert.ok(dot.y < 0);
});

test("stepFlake advances motion, rotates crystals, and wraps viewport edges", () => {
  const flake = {
    x: 100,
    y: 100,
    radius: 4,
    speedY: 50,
    driftAmp: 20,
    driftSpeed: 1,
    phase: 0,
    opacity: 0.7,
    rotation: 0,
    spin: 0.5,
    crystal: true,
  };

  stepFlake(flake, 800, 600, 0.5, () => 0.4);
  assert.equal(flake.y, 125);
  assert.ok(flake.x > 100);
  assert.equal(flake.rotation, 0.25);

  // Bottom wrap resets above the top edge with a fresh x coordinate.
  flake.y = 610;
  stepFlake(flake, 800, 600, 0.5, () => 0.25);
  assert.equal(flake.y, -12);
  assert.equal(flake.x, 200);

  // Horizontal wrap across left edge.
  flake.x = -13;
  flake.y = 100;
  flake.driftAmp = 0;
  stepFlake(flake, 800, 600, 0.1);
  assert.equal(flake.x, 812);

  // Horizontal wrap across right edge.
  flake.x = 813;
  stepFlake(flake, 800, 600, 0.1);
  assert.equal(flake.x, -12);
});
