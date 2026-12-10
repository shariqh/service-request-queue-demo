import { test } from "node:test";
import assert from "node:assert/strict";
import { requests, listRequests } from "../src/requests.mjs";

const ids = rows => rows.map(row => row.id);

test("omitted filter keeps all three requests", () => {
  assert.deepEqual(ids(listRequests(requests)), ["R-01", "R-02", "R-03"]);
});

test("OPEN keeps the streetlight and drain only", () => {
  assert.deepEqual(ids(listRequests(requests, "OPEN")), ["R-01", "R-03"]);
});

test("closed records only with OPEN returns an empty list", () => {
  assert.deepEqual(listRequests([requests[1]], "OPEN"), []);
});

test("no records with OPEN returns an empty list", () => {
  assert.deepEqual(listRequests([], "OPEN"), []);
});

test("typo OPNE is rejected instead of returning every row", () => {
  assert.throws(() => listRequests(requests, "OPNE"), RangeError);
});

test("filtering does not change the source list", () => {
  listRequests(requests, "OPEN");
  assert.equal(requests.length, 3);
});
