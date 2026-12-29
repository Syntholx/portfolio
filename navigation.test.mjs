import { translations } from "./test-translations.mjs";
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
  assert.ok(await projects.evaluate((link) => link === document.activeElement));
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
  assert.ok(await originalDocument.evaluate((doc) => doc === document));
  await expectClosed(toggle, panel);
});

test("Tab skips the collapsed menu and reaches the page content", async (t) => {
  const { page, toggle } = await mobileMenu(t);
  await toggle.focus();
  await page.keyboard.press("Tab");
  assert.ok(
    await page.evaluate(() => !!document.activeElement.closest("main")),
  );
});

async function openRoute(t, path, width = 1280) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  t.after(() => page.close());
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(
    "http://127.0.0.1:" + server.httpServer.address().port + path,
  );
  await page.locator("main h1").waitFor();
  return { page, errors };
}

async function expectSection(page, id) {
  await page.waitForURL("**/#" + id);
  await page.locator("#" + id + ":focus").waitFor();
  const heading = page.locator("#" + id + " h2");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  assert.ok(
    await heading.evaluate((node) => {
      const rect = node.getBoundingClientRect();
      const hit = document.elementFromPoint(rect.left + 1, rect.top + 1);
      return (
        window.scrollY > 0 &&
        rect.top >= 0 &&
        rect.bottom <= window.innerHeight &&
        node.contains(hit)
      );
    }),
    "Expected a fully visible heading for " + id,
  );
}

test("About to Contact focuses the section, then Tab reaches the email link", async (t) => {
  const { page } = await openRoute(t, "/o-mnie");
  await page.locator('header a[href="/#kontakt"]:visible').press("Enter");
  await expectSection(page, "kontakt");
  await page.keyboard.press("Tab");
  assert.equal(
    await page.locator('#kontakt a[href^="mailto:"]:focus').count(),
    1,
  );
});

test("Mobile project navigation reveals the Projects heading", async (t) => {
  const { page } = await openRoute(t, "/projekty/tsm/", 320);
  await page.locator("header button[aria-expanded]").click();
  await page.locator('header a[href="/#projekty"]:visible').click();
  await expectSection(page, "projekty");
});

for (const id of ["kontakt", "projekty"]) {
  test("Direct mobile URL focuses #" + id, async (t) => {
    const { page } = await openRoute(t, "/#" + id, 320);
    await expectSection(page, id);
  });
}

test("Back and Forward restore the selected homepage section", async (t) => {
  const { page } = await openRoute(t, "/#projekty");
  await expectSection(page, "projekty");
  await page.locator('header a[href="/#kontakt"]:visible').click();
  await expectSection(page, "kontakt");
  await page.goBack();
  await expectSection(page, "projekty");
  await page.goForward();
  await expectSection(page, "kontakt");
});

test("An unknown hash leaves the homepage usable without page errors", async (t) => {
  const { page, errors } = await openRoute(t, "/#missing-section");
  await page.locator('main a[href="/#projekty"]').click();
  await expectSection(page, "projekty");
  assert.deepEqual(errors, []);
});

const heroCopy = {
  pl: {
    title: "Cześć, jestem Szymon.",
    status: "Otwarty na oferty pracy · Oss, NL",
    description: /^Tworzę aplikacje internetowe w React, TypeScript i Next\.js/,
    links: ["Zobacz projekty", "Skontaktuj się"],
    images: [
      "Strona główna sklepu Luma Studio",
      "Panel administratora ze statystykami sklepu",
      "Szczegóły zamówienia z podsumowaniem kosztów",
    ],
  },
  en: {
    title: "Hi, I’m Szymon.",
    status: "Open to work · Oss, NL",
    description:
      "I build web applications with React, TypeScript and Next.js, from e-commerce platforms to interactive dashboards.",
    links: ["View projects", "Contact me"],
    images: [
      "Luma Studio storefront",
      "Admin dashboard with store statistics",
      "Order details with cost breakdown",
    ],
  },
  nl: {
    title: "Hoi, ik ben Szymon.",
    status: "Beschikbaar voor werk · Oss, NL",
    description: /^Ik bouw webapplicaties met React, TypeScript en Next\.js/,
    links: ["Bekijk projecten", "Neem contact op"],
    images: [
      "Homepage van Luma Studio",
      "Beheerdersdashboard met winkelstatistieken",
      "Bestelgegevens met kostenoverzicht",
    ],
  },
};

async function openHero(t) {
  const { page } = await openRoute(t, "/");
  const hero = page.locator("main section").filter({ has: page.locator("h1") });
  await page.locator('header button[lang="en"]:visible').click();
  await hero.getByText(heroCopy.en.status).waitFor();
  return { page, hero };
}

for (const [label, id] of [
  ["View projects", "projekty"],
  ["Contact me", "kontakt"],
]) {
  test("Hero link scrolls and moves focus: " + label, async (t) => {
    const { page, hero } = await openHero(t);
    await hero.getByRole("link", { name: label, exact: true }).click();
    await expectSection(page, id);
  });
}

test("Switching language updates Hero copy, links and image descriptions", async (t) => {
  const { page, hero } = await openHero(t);
  for (const [lang, copy] of Object.entries(heroCopy)) {
    await page.locator('header button[lang="' + lang + '"]:visible').click();
    await hero.getByText(copy.status, { exact: true }).waitFor();
    assert.ok((await hero.locator("h1").innerText()).includes(copy.title));
    await hero.getByText("Frontend Developer", { exact: true }).waitFor();
    await hero.getByText(copy.description, { exact: true }).waitFor();
    assert.deepEqual(await hero.getByRole("link").allInnerTexts(), copy.links);
    assert.deepEqual(
      await hero
        .getByRole("img")
        .evaluateAll((images) => images.map((i) => i.alt)),
      copy.images,
    );
  }
});

test("Hero text, links and Luma screenshots remain visible in both themes", async (t) => {
  const { page, hero } = await openHero(t);
  for (const theme of ["light", "dark"]) {
    if ((await page.locator("html").getAttribute("data-theme")) !== theme) {
      await page
        .getByRole("button", { name: "Switch to " + theme + " theme" })
        .click();
    }
    await page.locator('html[data-theme="' + theme + '"]').waitFor();
    const images = hero.getByRole("img");
    assert.equal(await images.count(), 3);
    for (const img of await images.all()) {
      await img.evaluate((i) => i.decode());
      assert.ok(await img.isVisible());
    }
    const content = hero.locator("h1, h1 span, p, a");
    assert.equal(await content.count(), 7);
    await page.waitForFunction(() => {
      const hero = document.querySelector("main h1").closest("section");
      return [...hero.querySelectorAll("h1 span, p, a")].every((el) =>
        el.checkVisibility({ opacityProperty: true }),
      );
    });
    for (const element of await content.all()) {
      assert.ok(await element.isVisible());
      assert.ok(
        await element.evaluate((el) => {
          const style = getComputedStyle(el);
          const background =
            style.backgroundColor === "rgba(0, 0, 0, 0)"
              ? getComputedStyle(document.body).backgroundColor
              : style.backgroundColor;
          return (
            el.checkVisibility({ opacityProperty: true }) &&
            style.color !== background
          );
        }),
        await element.innerText(),
      );
    }
  }
});

test("Hero artwork stacks below the copy on mobile and sits beside it on desktop", async (t) => {
  const { page, hero } = await openHero(t);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  for (const width of [320, 390, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    const copy = await hero.locator("h1").locator("..").boundingBox();
    const artwork = await hero
      .locator("img")
      .first()
      .locator("..")
      .boundingBox();
    assert.ok(
      width < 1024
        ? artwork.y >= copy.y + copy.height
        : artwork.x >= copy.x + copy.width,
    );
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    for (const image of await hero.locator("img").all()) {
      const box = await image.boundingBox();
      assert.ok(
        box.x >= 0 && box.x + box.width <= width,
        "Image outside viewport at " + width,
      );
    }
  }
});

const projects = [
  {
    title: "Luma Studio",
    demo: "https://luma.szymon-michalek.dev",
    code: "https://github.com/Syntholx/luma-studio",
    alt: "lumaStoreAlt",
    paragraphs: ["lumaDescription", "lumaNote", "lumaContribution"],
  },
  {
    title: "Support Ticket Manager",
    demo: "https://tsm.szymon-michalek.dev",
    code: "https://github.com/Syntholx/support-ticket-manager",
    alt: "tsmDashboardAlt",
    paragraphs: ["projectDescription", "projectNote"],
  },
];

async function openProjects(t) {
  const { page } = await openRoute(t, "/");
  const section = page.locator("#projekty");
  await section.waitFor();
  const cards = projects.map(({ title }) =>
    section.getByRole("article").filter({
      has: page.getByRole("heading", { name: title, exact: true }),
    }),
  );
  return { page, section, cards };
}

test("Projects shows Luma first and Support Ticket Manager second", async (t) => {
  const { section } = await openProjects(t);
  const headings = section.getByRole("article").getByRole("heading");
  assert.deepEqual(
    await headings.allInnerTexts(),
    projects.map((p) => p.title),
  );
  for (const heading of await headings.all())
    assert.ok(await heading.isVisible());
});

async function expectExternal(link, url) {
  await link.waitFor();
  assert.equal(await link.getAttribute("href"), url);
  assert.equal(await link.getAttribute("target"), "_blank");
  const rel = ((await link.getAttribute("rel")) ?? "").split(/\s+/);
  for (const token of ["noopener", "noreferrer"])
    assert.ok(rel.includes(token), url);
}

test("Each project links to its own demo and GitHub repository", async (t) => {
  const { page, cards } = await openProjects(t);
  await page.locator('header button[lang="pl"]:visible').click();
  for (const [i, card] of cards.entries()) {
    await expectExternal(
      card.getByRole("link", { name: "Uruchom demo" }),
      projects[i].demo,
    );
    await expectExternal(
      card.getByRole("link", { name: "Zobacz kod i dokumentację" }),
      projects[i].code,
    );
  }
});

test("TSM details open in the same tab and include a demo link", async (t) => {
  const {
    page,
    cards: [, tsm],
  } = await openProjects(t);
  await page.locator('header button[lang="pl"]:visible').click();
  const details = { name: "Poznaj projekt", exact: true };
  const link = tsm.getByRole("link", details);
  await link.waitFor();
  assert.equal(await link.getAttribute("href"), "/projekty/tsm/");
  await link.click();
  await page.waitForURL("**/projekty/tsm/");
  await expectExternal(
    page.getByRole("link", { name: "Uruchom demo" }),
    projects[1].demo,
  );
});

test("Language changes update project copy, actions, technology labels and alt text", async (t) => {
  const { page, section, cards } = await openProjects(t);
  for (const lang of ["nl", "en", "pl"]) {
    const texts = translations[lang];
    await page.locator('header button[lang="' + lang + '"]:visible').click();
    await section
      .getByRole("heading", { name: texts.projects, exact: true })
      .waitFor();
    for (const [i, card] of cards.entries()) {
      const project = projects[i];
      for (const key of project.paragraphs) {
        await card.getByText(texts[key], { exact: true }).waitFor();
      }
      const details = card.getByRole("link", {
        name: texts.projectLink,
        exact: true,
      });
      assert.equal(
        await details.getAttribute("href"),
        i === 0 ? "/projekty/luma/" : "/projekty/tsm/",
      );
      const actions = [texts.demoLink, texts.codeLink, texts.projectLink];
      assert.deepEqual(await card.getByRole("link").allInnerTexts(), actions);
      await card.getByRole("list", { name: texts.technologiesLabel }).waitFor();
      const image = card.getByRole("img", {
        name: texts[project.alt],
        exact: true,
      });
      await image.waitFor();
      await image.evaluate((img) => img.decode());
    }
  }
});

test("Luma project link opens the correct detail page", async (t) => {
  const {
    page,
    cards: [luma],
  } = await openProjects(t);
  await page.locator('header button[lang="pl"]:visible').click();
  await luma.getByRole("link", { name: "Poznaj projekt" }).click();
  await page.waitForURL("**/projekty/luma/");
  await page.waitForFunction(
    () => document.title === "Luma Studio — Szymon Michałek",
  );
  await page
    .getByRole("heading", { name: "Luma Studio", exact: true })
    .waitFor();
});

async function openLuma(t) {
  const { page } = await openRoute(t, "/projekty/luma/");
  await page.locator('header button[lang="pl"]:visible').click();
  const main = page.getByRole("main");
  await main.getByRole("heading", { name: "Luma Studio", level: 1 }).waitFor();
  return { page, main };
}

test("Back from Luma restores focus and scroll position to Projects", async (t) => {
  const { page, main } = await openLuma(t);
  await main.getByRole("link", { name: translations.pl.backProjects }).click();
  await expectSection(page, "projekty");
});

test("Luma demo and source open in separate tabs", async (t) => {
  const { page, main } = await openLuma(t);
  const original = page.url();
  for (const [name, url] of [
    [translations.pl.demoLink, projects[0].demo],
    [translations.pl.codeLink, projects[0].code],
  ]) {
    const link = main.getByRole("link", { name, exact: true });
    await expectExternal(link, url);
    // Verify real popup navigation without contacting the external sites.
    await page.context().route(url + "**", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: "<title>Test</title>",
      }),
    );
    const [tab] = await Promise.all([page.waitForEvent("popup"), link.click()]);
    await tab.waitForLoadState();
    assert.equal(tab.url(), new URL(url).href);
    assert.equal(page.url(), original);
    await tab.close();
  }
});

const decisions = [
  ["lumaUrlState", "url-state.webp"],
  ["lumaSharedLogic", "shared-order-details.webp"],
  ["lumaErrorHandling", "error-handling.webp"],
];

test("Luma renders four features and three illustrated decisions in NL, EN and PL", async (t) => {
  const { page, main } = await openLuma(t);
  for (const lang of ["nl", "en", "pl"]) {
    const texts = translations[lang];
    await page.locator('header button[lang="' + lang + '"]:visible').click();
    await main.getByText(texts.lumaDescription, { exact: true }).waitFor();
    await page.waitForFunction(
      (expected) =>
        document.querySelector('meta[name="description"]')?.content ===
        expected,
      texts.lumaDescription,
    );
    assert.equal(await page.title(), "Luma Studio — Szymon Michałek");
    assert.deepEqual(
      await main.getByRole("heading", { level: 2 }).allInnerTexts(),
      [
        texts.lumaFeaturesTitle,
        texts.lumaTechnicalDecisionsTitle,
        texts.lumaRealizationTitle,
      ],
    );
    const features = [
      "lumaCatalog",
      "lumaCheckout",
      "lumaAccount",
      "lumaAdmin",
    ];
    const titles = [
      ...features,
      ...decisions.map(([key]) => key),
      "lumaTesting",
      "lumaContribution",
    ];
    assert.deepEqual(
      await main.getByRole("heading", { level: 3 }).allInnerTexts(),
      titles.map((key) => texts[key + "Title"]),
    );
    for (const key of titles) {
      await main
        .getByText(texts[key + "Description"], { exact: true })
        .waitFor();
    }
    for (const name of [texts.backProjects, texts.demoLink, texts.codeLink]) {
      await main.getByRole("link", { name, exact: true }).waitFor();
    }
    assert.equal(await main.getByRole("article").count(), 3);
    for (const [key, file] of decisions) {
      const article = main.getByRole("article").filter({
        has: page.getByRole("heading", {
          name: texts[key + "Title"],
          exact: true,
        }),
      });
      const image = article.getByRole("img", {
        name: texts[key + "Alt"],
        exact: true,
      });
      await image.waitFor();
      assert.equal(
        await image.getAttribute("src"),
        "/images/projects/luma/" + file,
      );
      await image.evaluate((img) => img.decode());
    }
  }
});

test("displays all four core technologies in the technology strip", async (t) => {
  const { page } = await openRoute(t, "/");
  const technologyList = page.getByRole("list", { name: "Główne technologie" });
  const technologyItems = technologyList.getByRole("listitem");
  assert.deepEqual(await technologyItems.allInnerTexts(), [
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
  ]);
});

const skillExamples = [
  [
    "skillsFrontend",
    ["React", "Tailwind CSS", "Next.js", "TypeScript"],
    "luma",
  ],
  [
    "skillsBackend",
    ["ASP.NET Core", "EF Core", "SQL Server", "REST API"],
    "tsm",
  ],
  ["skillsTesting", ["Vitest", "React Testing Library"], "luma"],
  ["skillsTools", ["Docker", "VPS", "GitHub", "Git"], "luma"],
];

function skillsSection(page, texts) {
  return page.locator("main section").filter({
    has: page.getByRole("heading", {
      level: 2,
      name: texts.skillsTitle,
      exact: true,
    }),
  });
}

function skillCard(section, title) {
  return section
    .getByRole("heading", { level: 3, name: title, exact: true })
    .locator("..");
}

test("each skill category lists its technologies", async (t) => {
  const { page } = await openRoute(t, "/");
  const texts = translations.pl;
  const section = skillsSection(page, texts);
  assert.equal(await section.getByRole("heading", { level: 3 }).count(), 4);
  for (const [key, technologies] of skillExamples) {
    const card = skillCard(section, texts[key + "Title"]);
    const list = card.getByRole("list", { name: texts.technologiesLabel });
    assert.deepEqual(
      await list.getByRole("listitem").allInnerTexts(),
      technologies,
    );
  }
});

test("each skill links to the matching project with an accessible name", async (t) => {
  const { page } = await openRoute(t, "/");
  const texts = translations.pl;
  const section = skillsSection(page, texts);
  for (const [key, , slug] of skillExamples) {
    const card = skillCard(section, texts[key + "Title"]);
    const project = slug === "tsm" ? "Support Ticket Manager" : "Luma Studio";
    const link = card.getByRole("link", {
      name: texts.projectLink + " " + project,
      exact: true,
    });
    await link.waitFor();
    assert.equal(await link.getAttribute("href"), "/projekty/" + slug + "/");
  }
});

test("switching NL, EN and PL translates the strip and skill cards", async (t) => {
  const { page } = await openRoute(t, "/");
  for (const lang of ["nl", "en", "pl"]) {
    const texts = translations[lang];
    await page.locator('header button[lang="' + lang + '"]:visible').click();
    await page
      .getByRole("list", { name: texts.technologyStripLabel, exact: true })
      .waitFor();
    const section = skillsSection(page, texts);
    for (const [key] of skillExamples) {
      const card = skillCard(section, texts[key + "Title"]);
      await card
        .getByText(texts[key + "Description"], { exact: true })
        .waitFor();
      assert.equal(await card.getByRole("link").innerText(), texts.projectLink);
    }
  }
});

test("core technology names remain visible on mobile with reduced motion", async (t) => {
  const { page } = await openRoute(t, "/", 320);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  const strip = page.getByRole("list", { name: "Główne technologie" });
  for (const name of ["React", "TypeScript", "Next.js", "Tailwind CSS"]) {
    await strip.getByText(name, { exact: true }).waitFor();
  }
});
test("Technology strip pauses on hover and stays paused after a keyboard toggle", async (t) => {
  const { page } = await openRoute(t, "/");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const pause = page.getByRole("button", { name: "Wstrzymaj przewijanie technologii" });
  const resume = page.getByRole("button", { name: "Wznów przewijanie technologii" });
  const strip = page.getByRole("list", { name: "Główne technologie" });
  const state = () => strip.evaluate((list) => list.parentElement.getAnimations()[0]?.playState);
  await pause.evaluate((button) => button.scrollIntoView({ block: "center", behavior: "instant" }));
  const box = await strip.boundingBox();
  await page.mouse.move(400, box.y + box.height / 2);
  assert.equal(await state(), "paused");
  await page.mouse.move(0, 0);
  assert.equal(await state(), "running");
  await pause.press("Space");
  await resume.waitFor();
  await page.mouse.move(400, box.y + box.height / 2);
  await page.mouse.move(0, 0);
  assert.equal(await state(), "paused");
  await resume.click();
  await pause.waitFor();
  assert.equal(await state(), "running");
});

test("Reduced motion keeps mobile content readable without animation controls", async (t) => {
  const { page } = await openRoute(t, "/", 320);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  const strip = page.getByRole("list", { name: "Główne technologie" });
  await strip.waitFor();
  assert.equal(await page.getByRole("button", { name: /przewijanie technologii/ }).count(), 0);
  assert.equal(await strip.evaluate((list) => list.parentElement.getAnimations().length), 0);
  assert.equal(await strip.locator("li").evaluateAll((items) => items.every((item) => {
    const rect = item.getBoundingClientRect();
    return rect.left >= 0 && rect.right <= innerWidth && item.scrollWidth <= item.clientWidth;
  })), true);
  const content = page.locator("main h1 span, #projekty article");
  assert.ok(await content.count() >= 4);
  assert.ok(await content.evaluateAll((nodes) => nodes.every((node) => getComputedStyle(node).opacity === "1")));
});

test("About page links to projects and contact sections", async (t) => {
  const { page } = await openRoute(t, "/o-mnie");
  const projectsLink = page.getByRole("link", { name: "Zobacz projekty" });
  assert.equal(await projectsLink.getAttribute("href"), "/#projekty");
  const contactLink = page.getByRole("link", { name: "Skontaktuj się" });
  assert.equal(await contactLink.getAttribute("href"), "/#kontakt");
});

for (const denied of [false, true]) {
  const outcome = denied
    ? "reports clipboard errors"
    : "confirms the copied address";
  test("Contact " + outcome, async (t) => {
    const { page } = await openRoute(t, "/");
    const contact = page.locator("#kontakt");
    const email = "contact@szymon-michalek.dev";
    const mail = contact.getByRole("link", { name: translations.pl.emailLink });
    assert.equal(await mail.getAttribute("href"), "mailto:" + email);

    await page.evaluate((denied) => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          async writeText(value) {
            window.attemptedCopy = value;
            if (denied) throw new DOMException("Denied", "NotAllowedError");
          },
        },
      });
    }, denied);
    await contact
      .getByRole("button", { name: translations.pl.copyEmail })
      .click();
    const message = denied
      ? translations.pl.emailCopyError
      : translations.pl.emailCopied;
    await contact
      .getByRole("status")
      .getByText(message, { exact: true })
      .waitFor();
    assert.equal(await page.evaluate(() => window.attemptedCopy), email);
  });
}

test("Footer includes privacy and both social profiles without CV", async (t) => {
  const { page } = await openRoute(t, "/o-mnie");
  const footer = page.getByRole("contentinfo");
  await page.locator('header button[lang="pl"]:visible').click();
  await footer.getByRole("link", { name: "Polityka prywatności" }).waitFor();
  assert.deepEqual(await footer.getByRole("link").allInnerTexts(), [
    "Polityka prywatności",
    "GitHub",
    "LinkedIn",
  ]);
  for (const [name, url] of [
    ["GitHub", "https://github.com/Syntholx"],
    ["LinkedIn", "https://www.linkedin.com/in/szymon-micha%C5%82ek-19aa50213/"],
  ]) {
    const link = footer.getByRole("link", { name, exact: true });
    assert.equal(await link.getAttribute("href"), url);
    assert.equal(await link.getAttribute("target"), "_blank");
  }
});

for (const [section, route] of [
  ["About", "/o-mnie"],
  ["Contact", "/"],
]) {
  test(
    section +
      " translates content and downloads the correct CV in NL, EN and PL",
    async (t) => {
      const { page } = await openRoute(t, route);
      const about = section === "About";
      const content = page.locator(about ? "main" : "#kontakt");
      for (const lang of ["nl", "en", "pl"]) {
        await page
          .locator('header button[lang="' + lang + '"]:visible')
          .click();
        const texts = translations[lang];
        const headings = about
          ? [texts.aboutTitle, texts.journeyTitle, texts.workTitle]
          : [texts.contactTitle];
        for (const name of headings) {
          await content.getByRole("heading", { name, exact: true }).waitFor();
        }
        const paragraphs = about
          ? [texts.aboutIntro, texts.journeyDescription, texts.workDescription]
          : [texts.contactDescription];
        for (const text of paragraphs) {
          await content.getByText(text, { exact: true }).waitFor();
        }
        const cv = lang === "nl" ? "nl" : "en";
        const list = content.getByRole("list", {
          name: texts.socialLinksLabel,
        });
        const link = list.getByRole("link", {
          name: "CV (" + cv.toUpperCase() + ")",
          exact: true,
        });
        const filename = "cv-" + cv + ".pdf";
        assert.equal(await link.getAttribute("href"), "/documents/" + filename);
        const [download] = await Promise.all([
          page.waitForEvent("download"),
          link.click(),
        ]);
        assert.equal(download.suggestedFilename(), filename);
        const stream = await download.createReadStream();
        const chunks = [];
        for await (const chunk of stream) chunks.push(chunk);
        assert.equal(Buffer.concat(chunks).subarray(0, 5).toString(), "%PDF-");
      }
    },
  );
}

const contactExample = {
  name: "Jan Kowalski",
  email: "jan@example.test",
  company: "Example",
  topic: "feedback",
  message: "Portfolio feedback",
};

async function openContactForm(t, respond) {
  const { page } = await openRoute(t, "/");
  const requests = [];
  await page.route("https://challenges.cloudflare.com/**", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: "window.turnstile = {render(node, options) {options.callback('test-token'); return 'id'}, remove() {}}",
    }),
  );
  await page.route("**/api/contact", (route) => {
    if (route.request().method() === "GET") return route.fulfill({ json: { sitekey: "mock" } });
    requests.push(route.request());
    return respond ? respond(route, requests.length) : route.abort();
  });
  const form = page.locator("#kontakt form");
  const submit = form.getByRole("button", { name: translations.pl.contactSend });
  return { page, form, submit, requests };
}

async function fillContactForm(form, values = contactExample) {
  for (const [field, value] of Object.entries(values)) {
    const control = form.locator('[name="' + field + '"]');
    if (field === "topic") await control.selectOption(value);
    else await control.fill(value);
  }
}

async function checkContactErrors(form, texts, corrected = []) {
  const expected = {
    name: texts.contactNameTooShort,
    email: texts.contactEmailRequired,
    topic: texts.contactTopicRequired,
    message: texts.contactMessageTooShort,
  };
  for (const field of Object.keys(contactExample)) {
    const control = form.locator('[name="' + field + '"]');
    const message = corrected.includes(field) ? undefined : expected[field];
    assert.equal(await control.getAttribute("aria-invalid"), String(!!message), field);
    const description = await control.getAttribute("aria-describedby");
    if (message) {
      assert.ok(description, field);
      const alert = form.locator('[id="' + description + '"]');
      assert.equal(await alert.getAttribute("role"), "alert");
      assert.equal(await alert.innerText(), message, field);
    } else {
      assert.equal(description, null, field);
    }
  }
}

test("Empty contact form displays validation errors", async (t) => {
  const { form, requests } = await openContactForm(t);
  await form.getByRole("button", { name: translations.pl.contactSend }).click();
  assert.equal(await form.getByRole("alert").count(), 4);
  await checkContactErrors(form, translations.pl);
  assert.equal(requests.length, 0);
});

test("Editing the name clears only its error", async (t) => {
  const { form, submit } = await openContactForm(t);
  await submit.click();
  await form.locator("#name").fill("Jan");
  await checkContactErrors(form, translations.pl, ["name"]);
  assert.equal(await form.getByRole("alert").count(), 3);
});

test("Visible contact errors change language without resubmitting", async (t) => {
  const { page, form, submit, requests } = await openContactForm(t);
  await submit.click();
  for (const lang of ["nl", "en", "pl"]) {
    await page.locator('header button[lang="' + lang + '"]:visible').click();
    await checkContactErrors(form, translations[lang]);
  }
  assert.equal(requests.length, 0);
});

test("Whitespace-only name and message block the request", async (t) => {
  const { form, submit, requests } = await openContactForm(t);
  await fillContactForm(form, { ...contactExample, name: "   ", message: " ".repeat(12) });
  await submit.click();
  await checkContactErrors(form, translations.pl, ["email", "topic"]);
  assert.equal(requests.length, 0);
});

test("Contact posts trimmed JSON and resets every field on success", async (t) => {
  const { form, submit, requests } = await openContactForm(t, (route) =>
    route.fulfill({ status: 204 }),
  );
  await fillContactForm(form, {
    ...contactExample,
    name: "  Jan Kowalski  ",
    company: " Example ",
    message: " Portfolio feedback  ",
  });
  await submit.click();
  await form.getByRole("status").waitFor();
  assert.equal(await form.getByRole("status").innerText(), translations.pl.contactSuccess);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].method(), "POST");
  assert.equal(requests[0].headers()["content-type"], "application/json");
  assert.deepEqual(requests[0].postDataJSON(), { ...contactExample, token: "test-token" });
  for (const field of Object.keys(contactExample)) {
    assert.equal(await form.locator("#" + field).inputValue(), "");
  }
  await form.locator("#name").fill("Jan");
  assert.equal(await form.getByRole("status").count(), 0);
});

test("HTTP 500 preserves the message and allows a successful retry", async (t) => {
  const { form, submit, requests } = await openContactForm(t, (route, attempt) =>
    route.fulfill({ status: attempt === 1 ? 500 : 204 }),
  );
  await fillContactForm(form);
  await submit.click();
  const alert = form.getByRole("alert");
  await alert.waitFor();
  assert.equal(await alert.innerText(), translations.pl.contactSendError);
  for (const [field, value] of Object.entries(contactExample)) {
    assert.equal(await form.locator("#" + field).inputValue(), value);
  }
  await submit.click();
  await form.getByRole("status").waitFor();
  assert.equal(requests.length, 2);
  assert.equal(await alert.count(), 0);
});

test("Pending contact request locks all controls and ignores a second submit", async (t) => {
  const pending = Promise.withResolvers();
  const { page, form, submit, requests } = await openContactForm(t, async (route) => {
    await pending.promise;
    await route.fulfill({ status: 204 });
  });
  await fillContactForm(form);
  const started = page.waitForRequest(req => req.method() === "POST" && req.url().endsWith("/api/contact"));
  await submit.click();
  await started;
  try {
    await form.getByRole("button", { name: translations.pl.contactSending }).waitFor();
    assert.equal(await form.locator("input:disabled,textarea:disabled,select:disabled,button:disabled").count(), 6);
    await form.evaluate((element) => element.requestSubmit());
  } finally {
    pending.resolve();
  }
  await form.getByRole("status").waitFor();
  assert.equal(requests.length, 1);
  assert.equal(await submit.isEnabled(), true);
});

test("Footer uses the current year on page load", async (t) => {
  const { page } = await openRoute(t, "/");
  const footer = page.getByRole("contentinfo");
  for (const year of [2026, 2027]) {
    await page.clock.setFixedTime(new Date(year, 0, 2, 12));
    await page.reload();
    await footer.getByText(new RegExp(String(year))).waitFor();
  }
});

const homeTitle = "Szymon Michałek — Frontend Developer | React, TypeScript & Next.js";

test("Initial HTML provides English Open Graph and Twitter cards without JavaScript", async (t) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  t.after(() => page.close());
  page.setDefaultTimeout(4000);
  await page.goto(server.resolvedUrls.local[0] + "projekty/luma/");
  const meta = (key) => page.locator(
    key.startsWith("og:") ? 'head meta[property="' + key + '"]' : 'head meta[name="' + key + '"]',
  ).getAttribute("content");
  assert.equal(await page.title(), homeTitle);
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.equal(await meta("description"), translations.en.homeMeta);
  assert.equal(await meta("twitter:card"), "summary_large_image");
  assert.equal(await meta("og:type"), "website");
  assert.equal(await meta("og:url"), "https://szymon-michalek.dev/");
  for (const prefix of ["og:", "twitter:"]) {
    assert.equal(await meta(prefix + "title"), homeTitle);
    assert.equal(await meta(prefix + "description"), translations.en.homeMeta);
    assert.equal(await meta(prefix + "image"), "https://szymon-michalek.dev/images/og-preview.png");
    assert.match(await meta(prefix + "image:alt"), /Szymon Michałek/);
  }
  const icon = await page.locator('link[rel="icon"]').getAttribute("href");
  assert.equal(icon, "/favicon.svg");
  const svg = await page.request.get(new URL(icon, page.url()).href);
  assert.match(svg.headers()["content-type"], /image\/svg\+xml/);
  const image = new URL(await meta("og:image"));
  const png = await page.request.get(new URL(image.pathname, page.url()).href);
  assert.match(png.headers()["content-type"], /image\/png/);
  const data = await png.body();
  assert.deepEqual([data.readUInt32BE(16), data.readUInt32BE(20)], [1200, 630]);
});

for (const [path, title, description] of [
  ["/", () => homeTitle, "homeMeta"],
  ["/o-mnie", (texts) => texts.about + " — Szymon Michałek", "aboutMeta"],
  ["/projekty/luma/", () => "Luma Studio — Szymon Michałek", "lumaDescription"],
  ["/projekty/tsm/", () => "Support Ticket Manager — Szymon Michałek", "projectMeta"],
  ["/missing-page", (texts) => texts.notFoundTitle + " — Szymon Michałek", "notFoundDescription"],
]) {
  test("Localized metadata after direct entry and language changes on " + path, async (t) => {
    const { page } = await openRoute(t, path);
    for (const lang of ["pl", "nl", "en"]) {
      const texts = translations[lang];
      await page.locator('header button[lang="' + lang + '"]:visible').click();
      await page.locator('html[lang="' + lang + '"]').waitFor();
      assert.equal(await page.title(), title(texts));
      assert.equal(await page.locator('meta[name="description"]').getAttribute("content"), texts[description]);
    }
  });
}

test("Privacy notice works from the footer in all languages at 320px", async (t) => {
  const { page } = await openRoute(t, "/");
  await page.locator('footer a[href="/privacy"]').click();
  await page.waitForURL("**/privacy");
  for (const [lang, title] of [["pl", "Polityka prywatności"], ["nl", "Privacyverklaring"], ["en", "Privacy policy"]]) {
    await page.locator('header button[lang="' + lang + '"]:visible').click();
    await page.getByRole("heading", { name: title, level: 1 }).waitFor();
    await page.waitForFunction((title) => document.title.startsWith(title), title);
    assert.equal(await page.locator("html").getAttribute("lang"), lang);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.locator("main article").evaluate(el => el.scrollWidth <= el.clientWidth));
    await page.setViewportSize({ width: 1280, height: 800 });
  }
});

test("Opening privacy from the form preserves the draft", async (t) => {
  const { page } = await openRoute(t, "/");
  const message = page.locator("#kontakt textarea");
  await message.fill("A draft message");
  const popup = page.waitForEvent("popup");
  await page.locator('form a[href="/privacy"]').click();
  const notice = await popup;
  await notice.locator('main a[href="mailto:contact@szymon-michalek.dev"]').waitFor({ timeout: 5000 });
  await notice.close();
  assert.equal(await message.inputValue(), "A draft message");
});
