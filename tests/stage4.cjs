const { execFileSync } = require("node:child_process");
const { mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const assert = require("node:assert/strict");
const dir = mkdtempSync(join(tmpdir(), "alliance-tests-"));
try {
  execFileSync(process.execPath, [
    require.resolve("typescript/bin/tsc"),
    "foundation/booking.ts",
    "foundation/hours.ts",
    "foundation/search.ts",
    "foundation/guide.ts",
    "--module",
    "commonjs",
    "--target",
    "es2022",
    "--skipLibCheck",
    "--outDir",
    dir,
  ]);
  const { today, slots, ethiopic, invalidField } = require(
    join(dir, "booking.js"),
  );
  const { time, status } = require(join(dir, "hours.js"));
  const { normalize, findServices } = require(join(dir, "search.js"));
  const { clinic } = require(join(dir, "content.js"));
  const now = new Date("2030-01-04T21:00:00Z");
  assert.equal(today(now), "2030-01-05");
  assert.equal(today(new Date(+now - 1)), "2030-01-04");
  assert.match(status(new Date("2030-01-05T12:59:00Z"), "en"), /4:00/);
  assert.match(status(new Date("2030-01-05T13:00:00Z"), "en"), /Monday/);
  assert.match(status(new Date("2030-01-06T09:00:00Z"), "en"), /Monday/);
  assert.deepEqual(slots("2030-01-06", now), []);
  assert.equal(slots("2030-01-05", now).at(-1), "15:00");
  assert.equal(slots("2030-01-07", now).at(-1), "17:00");
  assert.equal(
    slots("2030-01-05", new Date("2030-01-05T06:01:00Z"))[0],
    "10:00",
  );
  assert.deepEqual(slots("2030-02-30", now), []);
  clinic.hours.overrides["2030-01-07"] = null;
  assert.deepEqual(slots("2030-01-07", now), []);
  assert.match(ethiopic("2025-09-11"), /2018/);
  assert.match(time(8, "am"), /ጠዋት 2:00/);
  assert.equal(findServices("").length, 29);
  assert.equal(findServices("ultrasound")[0].id, 28);
  assert.equal(findServices("የደም ግፊት")[0].id, 8);
  assert.equal(findServices("hypertension")[0].id, 8);
  assert.equal(normalize("ሐሠዐፀ"), normalize("ሀሰአጸ"));
  assert.equal(normalize("ኀ"), normalize("ሀ"));
  const data = {
    type: "appointment",
    name: "Preview",
    phone: "0900000000",
    service: "unsure",
    date: "2030-01-05",
    time: "15:00",
  };
  assert.equal(invalidField(data, now), "");
  for (const k of ["phone", "name", "date", "time", "service"])
    assert.equal(invalidField({ ...data, [k]: "" }, now), k);
  assert.equal(invalidField({ ...data, email: "bad" }, now), "email");
  assert.equal(invalidField({ ...data, time: "16:00" }, now), "time");
  assert.equal(
    invalidField({ type: "feedback", message: "Test", mayContact: true }),
    "email",
  );
  const { urgent } = require(join(dir, "guide.js"));
  for (const msg of [
    "Chest pain",
    "I can't breathe",
    "ደረቴ ያመኛል",
    "መተንፈስ አልችልም",
  ])
    assert(urgent(msg));
  assert(!urgent("hours"));
  assert.equal(
    invalidField({ ...data, mayContact: "false" }, now),
    "mayContact",
  );
  console.log("Clinic checks passed");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
