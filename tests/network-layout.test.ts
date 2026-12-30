import assert from "node:assert/strict";
import { test } from "node:test";
import { edges, marginPositions, positions, sceneAt, type Anchor } from "../components/illustrations/network/layout";

test("the home web frames the text on desktop and moves above and below it on small screens", () => {
  for (const width of [320, 390, 768, 831, 832, 1024, 1511, 1920]) {
    for (const right of [false, true]) {
      const points = positions("home", { width, height: 740, left: 0, top: 0 }, right);
      for (const [a, b] of edges) assert.ok(points[a] && points[b]);
      for (const { x, y, radius } of points.slice(0, 3)) {
        assert.ok(x > radius && x + radius < width);
        assert.ok(y > radius && y + radius < 740);
        if (width < 832) assert.ok(y + radius < 128 || y - radius > 740 - 160, String(width));
        else assert.ok(Math.abs(x - width / 2) - radius > width * .27, String(width));
      }
    }
  }
});

test("the web follows scroll in both directions and skips interpolation for reduced motion", () => {
  const home: Anchor = { name: "home", top: 64, height: 740, layout: [] };
  const demo: Anchor = { name: "demo", top: 960, height: 365, layout: [] };
  const anchors = [home, demo];
  assert.equal(sceneAt([], 200, true), undefined);
  assert.equal(sceneAt(anchors, 400, true)?.to, home);
  const mid = sceneAt(anchors, 800, true)!;
  assert.equal(mid.from, home);
  assert.equal(mid.to, demo);
  assert.ok(mid.progress > 0 && mid.progress < 1);
  assert.equal(sceneAt(anchors, 1100, true)?.from, demo);
  assert.deepEqual(sceneAt(anchors, 800, true), mid);
  assert.equal(sceneAt(anchors, 800, false)?.to, home);
  assert.equal(sceneAt(anchors, 815, false)?.from, demo);
});

test("chapter backgrounds leave the main illustration in the foreground", () => {
  for (const width of [272, 352, 448]) {
    const frame = { left: 70, top: 90, width, height: width * 260 / 480 };
    const left = positions("chapter", frame, false);
    const right = positions("chapter", frame, true);
    for (const [i, p] of left.entries()) {
      assert.ok(p.radius <= 5 && right[i].radius <= 5);
      assert.ok(Math.abs(p.x + right[i].x - 2 * frame.left - width) < 0.001);
      assert.equal(p.y, right[i].y);
    }
  }
});

test("chapter signals stay outside the reading column as the page scrolls", () => {
  for (const width of [320, 390, 1024, 1280, 1440, 1920]) {
    const left = marginPositions(width, 900, false);
    const right = marginPositions(width, 900, true);
    assert.equal(left.length, positions("chapter", { left: 0, top: 0, width, height: 260 }, false).length);
    for (const [i, p] of left.entries()) {
      assert.ok(p.x >= 0 && p.x + p.radius <= Math.max(18, (width - 1180) / 2));
      assert.ok(Math.abs(p.x + right[i].x - width) < .001);
    }
  }
});
