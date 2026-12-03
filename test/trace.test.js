const test = require("node:test");
const assert = require("node:assert/strict");
const { simplify } = require("../index.js");
const { lineString } = require("@turf/helpers");

test("simplify keeps the name and the ends", () => {
  const trace = lineString([[0, 0], [0.2, 0.05], [2, 0], [2, 1], [4, 0]], { name: "wire" });
  const thin = simplify(trace, { tolerance: 0.5 });
  assert.equal(thin.properties.name, "wire");
  assert.equal(thin.geometry.coordinates[0][0], 0);
  assert.equal(thin.geometry.coordinates[0][1], 0);
  assert.ok(thin.geometry.coordinates.length < 5);
  assert.equal(trace.geometry.coordinates[1][0], 0.2);
});

test("zero tolerance keeps every point", () => {
  const trace = lineString([[0, 0], [1, 0.2], [2, 0]], { name: "wire" });
  const thin = simplify(trace, { tolerance: 0 });
  assert.equal(thin.geometry.coordinates.length, 3);
  assert.equal(thin.geometry.coordinates[1][0], 1);
});
