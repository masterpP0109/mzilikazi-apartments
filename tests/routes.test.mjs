import { before, after, test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout } from "node:timers/promises";

// Isolated local production server: external delivery is deliberately disabled.
const port = 3187;
let server;
before(async () => {
  const build = spawn(process.execPath, ["node_modules/next/dist/bin/next", "build"], {
    stdio: "inherit",
    windowsHide: true,
  });
  await new Promise((resolve, reject) => {
    build.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Next.js build failed with exit code ${code}`));
    });
    build.on("error", reject);
  });

  const env = {
    ...process.env,
    NODE_ENV: "production",
    DATABASE_URL: "",
    RESEND_API_KEY: "",
    RESEND_FROM_EMAIL: "",
    RESEND_TO_EMAIL: "",
    SUPABASE_SERVICE_ROLE_KEY: "",
    NEXT_PUBLIC_SUPABASE_URL: "",
    NEXT_PRIVATE_TEST_MODE: "1",
  };
  server = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "-p",
      String(port),
      "-H",
      "127.0.0.1",
    ],
    { env, stdio: "ignore", windowsHide: true },
  );
  for (let i = 0; i < 80; i++) {
    try {
      if ((await fetch(`http://127.0.0.1:${port}`)).ok) return;
    } catch {}
    await setTimeout(250);
  }
  throw new Error("Production test server did not start");
});
after(() => server?.kill());
const get = (path, init = {}) =>
  fetch(`http://127.0.0.1:${port}${path}`, { redirect: "manual", ...init });
test("all existing public routes render without unsupported public content", async () => {
  const routes = [
    "/",
    "/apartments",
    "/apartments/mzilikazi-suite",
    "/apartments/lobengula-suite",
    "/apartments/nkulumane-suite",
    "/offers",
    "/offers/december-accommodation-special",
    "/experiences",
    "/experiences/chobe-day-trip",
    "/experiences/victoria-falls-tour",
    "/experiences/village-cultural-visit",
    "/victoria-falls",
    "/faq",
    "/plan",
    "/our-story",
    "/plan/itineraries/two-nights",
    "/plan/itineraries/three-nights",
    "/plan/itineraries/five-nights",
    ...[
      "first-time",
      "when-to-visit",
      "how-many-days",
      "budget",
      "getting-here",
      "getting-around",
      "what-to-pack",
      "families",
      "money",
      "internet",
      "weather",
      "safety",
      "couples",
      "adventure",
      "wildlife",
      "food",
      "hotels-vs-self-catering-apartments",
      "december-holiday-guide",
    ].map((s) => "/victoria-falls/" + s),
    "/contact",
    "/transfers",
    "/reviews/new",
    "/corporate-stays-victoria-falls",
    "/family-group-accommodation-victoria-falls",
  ];
  for (const path of routes) {
    const res = await get(path);
    assert.equal(res.status, 200, path);
    const html = await res.text();
    assert.doesNotMatch(
      html,
      /\[PLACEHOLDER|TBC|TBD|Lorem ipsum|personally vetted|Best direct rate guaranteed|images\.unsplash\.com|wa\.me\/263770000000|Mzilikazi Guest Lodge|Photography coming soon|To be confirmed/i,
      path,
    );
    assert.match(html, /<h1[ >]/, path);
    assert.match(html, /rel="canonical"/, path);
    assert.doesNotMatch(html, /og-image\.jpg|src="\/logo\.png"/, path);
  }
});
test("legacy apartment aliases redirect to canonical paths", async () => {
  const family = await get("/apartments/family-suite");
  assert.equal(family.status, 308);
  assert.match(family.headers.get("location") ?? "", /\/apartments\/mzilikazi-suite$/);
});

test("legacy apartment aliases redirect to canonical paths", async () => {
  const family = await get("/apartments/family-suite");
  assert.equal(family.status, 308);
  assert.match(family.headers.get("location") ?? "", /\/apartments\/mzilikazi-suite$/);
});

test("health endpoint is live and safe for smoke checks", async () => {
  const res = await get("/api/health");
  assert.equal(res.status, 200);
  const payload = await res.json();
  assert.equal(payload.status, "ok");
  assert.equal(payload.service, "mzilikazi-apartments");
  assert.ok(payload.timestamp);
});
test("availability parameters prefill the enquiry", async () => {
  const html = await (
    await get(
      "/contact?arrival=2099-06-01&departure=2099-06-03&guests=4&preference=Family",
    )
  ).text();
  for (const value of ["2099-06-01", "2099-06-03", "Family"])
    assert.ok(html.includes(value));
});
test("unknown accommodation is a 404 and legacy aliases resolve to canonical pages", async () => {
  assert.equal((await get("/apartments/not-a-real-unit")).status, 404);
  assert.equal((await get("/victoria-falls/not-a-real-guide")).status, 404);
  assert.equal((await get("/plan/itineraries/not-a-real-plan")).status, 404);

  const alias = await get("/apartments/apartment-one");
  assert.equal(alias.status, 308);
  assert.match(alias.headers.get("location") ?? "", /\/apartments\/lobengula-suite$/);

  const sitemap = await (await get("/sitemap.xml")).text();
  assert.doesNotMatch(sitemap, /zambezi-suite|family-suite|batoka-suite/);
  for (const expectedPath of [
    "/transfers",
    "/offers",
    "/offers/december-accommodation-special",
    "/apartments/mzilikazi-suite",
  ]) {
    assert.ok(sitemap.includes(expectedPath), `sitemap missing ${expectedPath}`);
  }
  assert.equal((await get("/robots.txt")).status, 200);
});
test("enquiry API rejects invalid submissions and never reports undelivered success", async () => {
  const submit = (body) =>
    fetch(`http://127.0.0.1:${port}/api/enquiry`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  assert.equal((await submit({})).status, 422);
  const res = await submit({
    name: "Test Guest",
    email: "guest@example.org",
    arrivalDate: "2099-06-01",
    departureDate: "2099-06-03",
    guests: 2,
  });
  assert.equal(res.status, 503);
  assert.equal((await res.json()).success, undefined);
  const flexible = await submit({
    name: "Test Guest",
    email: "guest@example.org",
    guests: 2,
    dateMode: "flexible",
    message: "June if possible",
  });
  assert.equal(flexible.status, 503);
});
test("review API validates input and handles submissions", async () => {
  const submitReview = (body) =>
    fetch(`http://127.0.0.1:${port}/api/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  // Empty payload rejected
  assert.equal((await submitReview({})).status, 422);

  // Valid submission accepted
  const res = await submitReview({
    guestName: "Route Test Guest",
    guestEmail: "guest@example.org",
    guestOrigin: "London, UK",
    apartmentStayed: "Lobengula Suite",
    rating: 5,
    travellerType: "Couple",
    stayDate: "October 2026",
    title: "Exceptional experience",
    quote: "Wonderful peaceful stay in Victoria Falls with great facilities.",
    consent: true,
  });
  assert.equal(res.status, 201);
  const data = await res.json();
  assert.equal(data.success, true);
  assert.ok(data.review.id);

  // GET reviews
  const getRes = await fetch(`http://127.0.0.1:${port}/api/reviews`);
  assert.equal(getRes.status, 200);
  const getData = await getRes.json();
  assert.ok(Array.isArray(getData.reviews));
  assert.ok(getData.stats);
});

