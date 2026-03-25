import { strict as assert } from "assert";
import { test } from "node:test";
import { slugify, clamp, chunk, randomId, pick } from "../src/utils.js";

test("slugify", () => {
  assert.equal(slugify("Hello World"), "hello-world");
  assert.equal(slugify("  Spaces  "), "spaces");
});

test("clamp", () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(clamp(15, 0, 10), 10);
});

test("chunk", () => {
  assert.deepEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
});

test("randomId", () => {
  const id = randomId();
  assert.equal(typeof id, "string");
  assert.equal(id.length, 8);
});

test("pick", () => {
  assert.deepEqual(pick({ a: 1, b: 2, c: 3 }, ["a", "c"]), { a: 1, c: 3 });
});
