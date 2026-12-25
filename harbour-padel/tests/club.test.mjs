// Node tests for the club's booking rules and its action definitions. Run: node --test "tests/*.test.mjs"
import { test } from "node:test";
import assert from "node:assert/strict";
import { ClubStore } from "../js/club-store.js";
import { ActionRegistry } from "../runtime/actions.js";

const NOW = new Date("2026-12-14T09:00:00Z");
const tomorrow = "2026-12-15";

test("free slots are the same for every caller and inside opening hours", () => {
  const a = new ClubStore(NOW).findFreeSlots({ date: tomorrow, durationMinutes: 90 });
  const b = new ClubStore(NOW).findFreeSlots({ date: tomorrow, durationMinutes: 90 });
  assert.deepEqual(a, b);
  assert.equal(a.ok, true);
  for (const c of a.courts) for (const s of c.free) {
    assert.ok(s.start >= a.opening.open && s.end <= a.opening.close);
  }
});

test("past, far-off and closed days are refused with a reason", () => {
  const s = new ClubStore(NOW);
  assert.match(s.findFreeSlots({ date: "2026-12-01" }).reason, /passed/);
  assert.match(s.findFreeSlots({ date: "2027-02-01" }).reason, /days ahead/);
  assert.equal(s.findFreeSlots({ date: "2026-12-15", durationMinutes: 45 }).ok, false);
});

test("a hold takes the slot, gives a code and refuses a changed price", () => {
  const s = new ClubStore(NOW);
  const r = s.findFreeSlots({ date: tomorrow, durationMinutes: 60 });
  const court = r.courts.find((c) => c.free.length);
  const slot = court.free[0];
  const args = { courtId: court.courtId, date: tomorrow, start: slot.start, durationMinutes: 60 };
  assert.match(s.holdProblem({ ...args, expectedPrice: slot.price + 1 }), /price is now/);
  const receipt = s.hold({ ...args, expectedPrice: slot.price, name: "Sam" });
  assert.equal(receipt.ok, true);
  assert.match(receipt.code, /^[A-Z]{3}-\d{4}-\d{4}-/);
  assert.equal(s.free(court.courtId, tomorrow, slot.start, 60), false);
  assert.match(s.hold({ ...args, expectedPrice: slot.price, name: "Kim" }).reason, /not free/);
});

test("a hold needs a name", () => {
  const s = new ClubStore(NOW);
  const court = s.findFreeSlots({ date: tomorrow }).courts.find((c) => c.free.length);
  assert.equal(s.hold({ courtId: court.courtId, date: tomorrow, start: court.free[0].start, durationMinutes: 60, name: " " }).ok, false);
});

test("the bridge registers its reads for every site and its write for named callers only", async () => {
  const reg = new ActionRegistry();
  const mod = await import("../bridge/bridge-actions.js");
  mod.registerActions({ register: (d) => reg.register({ base: "https://club.example", network: "club" }, d) });
  const byName = Object.fromEntries([...reg.entries.values()].map((e) => [e.name, e]));
  assert.deepEqual(byName.find_free_slots.callerOrigins, ["*"]);
  assert.equal(byName.request_hold.effect, "irreversible");
  assert.equal(byName.request_hold.confirmsInWindow, true);
  assert.ok(!byName.request_hold.callerOrigins.includes("*"));
  assert.ok(!("name" in byName.request_hold.inputSchema.properties), "the agent never handles the visitor's name");
});

test("a hold survives a reload, without the visitor's name, and can be given back", () => {
  const kept = new Map();
  globalThis.localStorage = { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, String(v)) };
  try {
    const s = new ClubStore(NOW);
    const court = s.findFreeSlots({ date: tomorrow }).courts.find((c) => c.free.length), slot = court.free[0];
    const receipt = s.hold({ courtId: court.courtId, date: tomorrow, start: slot.start, durationMinutes: 60, name: "Samira Example" });
    assert.ok(![...kept.values()].join().includes("Samira"));
    const later = new ClubStore(NOW);
    assert.equal(later.free(court.courtId, tomorrow, slot.start, 60), false);
    assert.equal(later.release(receipt.code).ok, true);
    assert.equal(new ClubStore(NOW).free(court.courtId, tomorrow, slot.start, 60), true);
    assert.equal(new ClubStore(new Date("2026-12-20T09:00:00Z")).holds.length, 0, "old holds are dropped");
  } finally { delete globalThis.localStorage; }
});

test("a search can ask for one sport", () => {
  for (const sport of ClubStore.sports()) {
    const r = new ClubStore(NOW).findFreeSlots({ date: tomorrow, sport });
    assert.ok(r.courts.length && r.courts.every((c) => c.sport === sport));
  }
});
