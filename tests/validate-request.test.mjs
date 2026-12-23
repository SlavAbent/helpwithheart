import { strict as assert } from "node:assert";
import { test } from "node:test";
import { canSubmitHelpRequest } from "../app/entities/help/model/validate-request.ts";

const draft = {
  person: { permission: "approved" },
  service: "Купить продукты",
  date: "2027-01-02",
  time: "12:30",
  today: "2027-01-01",
};

test("accepts an approved person and a complete future request", () => {
  assert.equal(canSubmitHelpRequest(draft), true);
  assert.equal(canSubmitHelpRequest({ ...draft, date: draft.today }), true);
});

test("rejects requests without permission or required fields and past dates", () => {
  for (const change of [
    { person: null },
    { person: { permission: "denied" } },
    { person: { permission: "pending" } },
    { service: "" },
    { date: "" },
    { time: "" },
    { date: "2026-12-31" },
  ]) {
    assert.equal(canSubmitHelpRequest({ ...draft, ...change }), false);
  }
});
