import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { preview } from "vite";

let browser;
let server;

before(async () => {
  server = await preview({
    preview: { host: "127.0.0.1", port: 0, open: false },
  });
  browser = await chromium.launch({ channel: "chrome" });
});

after(async () => {
  await browser?.close();
  await server?.close();
});

async function mobileMenu(t) {
  const page = await browser.newPage({
    viewport: { width: 320, height: 800 },
    locale: "pl-PL",
  });
  t.after(() => page.close());
  page.setDefaultTimeout(4000);
  await page.goto("http://127.0.0.1:" + server.httpServer.address().port);
  const toggle = page.locator("header button[aria-expanded]");
  await toggle.waitFor();
  const panel = page.locator("nav > div.md\\:hidden");
  const projects = panel.locator('a[href="/#projekty"]');
  return { page, toggle, projects, panel };
}

async function expectClosed(toggle, panel) {
  await panel.waitFor({ state: "hidden" });
  assert.equal(await toggle.getAttribute("aria-expanded"), "false");
}

test("Mobile menu starts collapsed", async (t) => {
  const { toggle, panel } = await mobileMenu(t);
  await expectClosed(toggle, panel);
});

test("Clicking the menu button expands it and updates aria-expanded", async (t) => {
  const { toggle, projects } = await mobileMenu(t);
  await toggle.click();
  await projects.waitFor();
  assert.equal(await toggle.getAttribute("aria-expanded"), "true");
  await projects.click({ trial: true });
});

test("Escape closes the menu from a focused link", async (t) => {
  const { page, toggle, projects, panel } = await mobileMenu(t);
  await toggle.click();
  await page.keyboard.press("Tab");
  assert.ok(await projects.evaluate(link => link === document.activeElement));
  await page.keyboard.press("Escape");
  await expectClosed(toggle, panel);
});

test("Clicking outside the header closes the menu", async (t) => {
  const { page, toggle, panel } = await mobileMenu(t);
  await toggle.click();
  await panel.waitFor();
  await page.locator("h1").click();
  await expectClosed(toggle, panel);
});

test("Following the projects anchor closes the menu without reloading", async (t) => {
  const { page, toggle, projects, panel } = await mobileMenu(t);
  await toggle.click();
  const originalDocument = await page.evaluateHandle(() => document);
  await projects.click();
  await page.waitForURL("**/#projekty");
  assert.ok(await originalDocument.evaluate(doc => doc === document));
  await expectClosed(toggle, panel);
});

test("Tab skips the collapsed menu and reaches the page content", async (t) => {
  const { page, toggle } = await mobileMenu(t);
  await toggle.focus();
  await page.keyboard.press("Tab");
  assert.ok(await page.evaluate(() => !!document.activeElement.closest("main")));
});

async function openRoute(t, path, width = 1280) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  t.after(() => page.close());
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("http://127.0.0.1:" + server.httpServer.address().port + path);
  await page.locator("main h1").waitFor();
  return { page, errors };
}

async function expectSection(page, id) {
  await page.waitForURL("**/#" + id);
  await page.locator("#" + id + ":focus").waitFor();
  const heading = page.locator("#" + id + " h2");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  assert.ok(await heading.evaluate(node => {
    const rect = node.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + 1, rect.top + 1);
    return window.scrollY > 0 && rect.top >= 0 &&
      rect.bottom <= window.innerHeight && node.contains(hit);
  }), "Expected a fully visible heading for " + id);
}

test("About to Contact focuses the section, then Tab reaches the email link", async t => {
  const { page } = await openRoute(t, "/o-mnie");
  await page.locator('header a[href="/#kontakt"]:visible').press("Enter");
  await expectSection(page, "kontakt");
  await page.keyboard.press("Tab");
  assert.equal(await page.locator('#kontakt a[href^="mailto:"]:focus').count(), 1);
});

test("Mobile project navigation reveals the Projects heading", async t => {
  const { page } = await openRoute(t, "/projekty/tsm/", 320);
  await page.locator("header button[aria-expanded]").click();
  await page.locator('header a[href="/#projekty"]:visible').click();
  await expectSection(page, "projekty");
});

for (const id of ["kontakt", "projekty"]) {
  test("Direct mobile URL focuses #" + id, async t => {
    const { page } = await openRoute(t, "/#" + id, 320);
    await expectSection(page, id);
  });
}

test("Back and Forward restore the selected homepage section", async t => {
  const { page } = await openRoute(t, "/#projekty");
  await expectSection(page, "projekty");
  await page.locator('header a[href="/#kontakt"]:visible').click();
  await expectSection(page, "kontakt");
  await page.goBack();
  await expectSection(page, "projekty");
  await page.goForward();
  await expectSection(page, "kontakt");
});

test("An unknown hash leaves the homepage usable without page errors", async t => {
  const { page, errors } = await openRoute(t, "/#missing-section");
  await page.locator('main a[href="/#projekty"]').click();
  await expectSection(page, "projekty");
  assert.deepEqual(errors, []);
});
