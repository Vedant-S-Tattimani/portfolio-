const { test, expect } = require("@playwright/test");

const THEMES = ["mario", "terraria", "minecraft", "sonic", "fortnite", "clash", "fighter"];
const SECTIONS = ["", "/experience", "/projects", "/skills", "/about"];
const DISCLAIMER = "Fan-made tribute. Not affiliated with or endorsed by Nintendo, Sega, Epic Games, Re-Logic, Mojang, Microsoft, Supercell, or Capcom.";
const CURRENT = [
  "ORCA",
  "NORMVAULT",
  "Movie Booking Platform",
  "KeyCheck",
  "Screen Tester",
  "Medical Skin Lesion Triage",
  "IntelliFusion",
];
const EARLIER = [
  "Crop Doctor",
  "Smart Campus OS",
];

test("desktop: one click on a game icon boots it, and the game can quit back", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Welcome.exe" })).toBeVisible();
  await expect(page.getByText(DISCLAIMER)).toBeVisible();
  for (const name of ["Village Clash", "Arcade Brawl"]) await expect(page.getByRole("button", { name })).toBeVisible();
  await expect(page.getByRole("button", { name: "Brick Hub" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Arcade Brawl" })).toHaveAttribute("title", "Street Fighter-style");
  await page.getByRole("button", { name: "Block Craft" }).click();
  await expect(page.getByRole("progressbar", { name: "Loading Block Craft" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Vedant S Tattimani Portfolio" })).toBeVisible();
  await expect(page).toHaveURL(/#\/minecraft$/);
  await page.getByRole("link", { name: "Quit to Desktop" }).click();
  await expect(page.getByRole("button", { name: "Block Craft" })).toBeVisible();

  // Resume.txt and My Computer open as windows; Escape closes them.
  await page.getByRole("button", { name: "Resume.txt" }).press("Enter");
  await expect(page.getByLabel("Resume text")).toContainText("2029");
  await page.keyboard.press("Escape");
  await expect(page.getByLabel("Resume text")).toBeHidden();
  await page.getByRole("button", { name: "My Computer" }).click();
  await expect(page.getByRole("link", { name: "GitHub (G:)" })).toHaveAttribute("href", "https://github.com/Vedant-S-Tattimani");
});

test("glory picks a random game, never the one opened last", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("tf.lastTheme", "mario"));
  await page.goto("/");
  await page.getByRole("button", { name: "Open glory" }).click();
  await expect(page.getByText("Picking a game...")).toBeVisible();
  await expect(page).toHaveURL(/#\/(terraria|minecraft|sonic|fortnite|clash|fighter)$/, { timeout: 10000 });
  await expect(page.locator("main h1")).toBeVisible();
});

test("the glory crown (same pixels as the favicon) is on the icon, Start, menu, and picker", async ({ page }) => {
  await page.goto("/");
  const crown = 'svg rect[fill="#f2c230"] ~ rect[fill="#3a7bd5"]';
  await expect(page.getByRole("button", { name: "glory", exact: true }).locator(crown).first()).toBeAttached();
  const start = page.getByRole("button", { name: "Start" });
  await expect(start.locator(crown).first()).toBeAttached();
  await expect(start).not.toContainText("TF");
  await start.click();
  await expect(page.getByRole("menuitem", { name: /glory/ }).locator(crown).first()).toBeAttached();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Open glory" }).click();
  await expect(page.locator(".picking-crown").locator(crown).first()).toBeAttached();
  await expect(page.locator('[data-win="glory"] .win-ico').locator(crown).first()).toBeAttached();
});

test("every theme shows the same experience and projects, and has a way home", async ({ page }) => {
  for (const t of THEMES) {
    await page.goto(`/#/${t}/experience`);
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page.getByText(/2025|2026/).first()).toBeVisible();
    await expect(page.getByText("Student", { exact: false }).first()).toBeVisible();
    await page.goto(`/#/${t}/projects`);
    await expect(page.locator(`main button:has-text("ORCA"), main a[data-id="orca"]`).first()).toBeVisible();
    await page.goto(`/#/${t}`);
    await expect(page.locator('main a[href="#/"]').first()).toBeVisible();
    await expect(page.getByText(DISCLAIMER, { exact: false }).first()).toBeVisible();
  }
});

test("block craft: project select/search and the skills lookup still work", async ({ page }) => {
  await page.goto("/#/minecraft/projects");
  const open = page.getByRole("button", { name: /^Open/ });
  const github = page.getByRole("button", { name: "GitHub" });
  await expect(open).toBeDisabled();
  await expect(github).toBeDisabled();
  await page.getByRole("button", { name: /NORMVAULT/ }).click();
  await expect(open).toHaveText("Open");
  await expect(open).not.toBeDisabled();
  await expect(github).toBeDisabled(); // private repo
  await page.getByRole("button", { name: /ORCA/ }).click();
  await expect(github).not.toBeDisabled(); // public repo
  await open.click();
  await expect(page.getByRole("heading", { level: 1, name: "ORCA" })).toBeVisible();
  await page.goto("/#/minecraft/projects");
  await page.getByRole("searchbox", { name: "Search projects" }).fill("cobol");
  await expect(page.getByText(/Nothing matches "cobol"/)).toBeVisible();

  await page.goto("/#/minecraft/skills");
  await page.getByRole("button", { name: /Languages|Web & Frameworks|AI & Machine Learning|Developer Tools/ }).first().click();
  await page.getByRole("button", { name: "Python" }).click();
  await expect(page.locator("#enchant")).toContainText("ORCA");
});

test("content hygiene on every screen of every theme", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  let text = "";
  await page.goto("/");
  await page.getByRole("button", { name: "Resume.txt" }).press("Enter");
  text += await page.locator("body").innerText();
  for (const t of THEMES) for (const s of SECTIONS) {
    await page.goto(`/#/${t}${s}`);
    await expect(page.locator("main h1")).toBeVisible();
    text += await page.locator("body").innerText();
  }
  expect(text).not.toMatch(/779|\(615\)/); // no phone number
  expect(text).not.toMatch(/Timi|Folayan|Rose-Hulman|folayaod|timilehindfolayan/i);
  expect(text).toContain("AI/ML");
  expect(text).toContain("KeyCheck");
  expect(text).not.toContain("\u2014"); // no em dashes
  expect(text).not.toMatch(/\b(Mario|Luigi|Sonic|Steve|Minecraft|Terraria|Fortnite|Stardew|Street Fighter|Clash of Clans|Ryu|Chun-Li)\b/); // parody names only on screen
  expect(text).not.toMatch(/Roblox|Brick Hub|ConcernedApe/);
  expect(errors, errors.join("\n")).toEqual([]);
});

test("older projects come after the current ones, and the new themes open them", async ({ page }) => {
  await page.goto("/#/minecraft/projects");
  const names = await page.locator(".proj-name").allInnerTexts();
  const order = [...CURRENT, ...EARLIER].map((n) => names.findIndex((x) => x.startsWith(n)));
  expect(order).toEqual([...order].sort((a, b) => a - b));
  expect(order.every((i) => i >= 0)).toBe(true);
  await expect(page.getByText("Course & earlier projects")).toBeVisible();

  // Village Clash: the Town Hall is About, the Workshop holds the older builds.
  await page.goto("/#/clash");
  await page.getByRole("link", { name: /Town Hall/ }).click();
  await expect(page).toHaveURL(/#\/clash\/about$/);
  await expect(page.getByRole("heading", { level: 1, name: /^Town Hall/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/#\/clash$/);
  await page.getByRole("link", { name: /Builder's Workshop/ }).click();
  await page.getByRole("button", { name: /KeyCheck/ }).click();
  await expect(page.locator("#v-pd")).toContainText("keyboard diagnostics");

  // Arcade Brawl: picking a project from the select screen loads its card.
  await page.goto("/#/fighter");
  await expect(page).toHaveTitle("Arcade Brawl | Vedant S Tattimani");
  await page.goto("/#/fighter/projects");
  await page.getByRole("button", { name: "Screen Tester" }).click();
  await expect(page.locator("#x-bio")).toContainText("display diagnostics");
  await expect(page).toHaveURL(/#\/fighter\/projects\/screen-tester$/);
  await page.getByRole("button", { name: "KeyCheck" }).click();
  await expect(page.locator("#x-bio")).toContainText("keyboard diagnostics");
});

test("old URLs land in the Block Craft theme", async ({ page }) => {
  await page.goto("/daq-mcp.html");
  await expect(page).toHaveURL(/#\/minecraft\/projects\/daq-mcp/);
  await page.goto("/#projects");
  await expect(page).toHaveURL(/#\/minecraft\/projects$/);
  await page.goto("/#/experience");
  await expect(page).toHaveURL(/#\/minecraft\/experience$/);
  // Brick Hub was retired; its links go home instead of a dead theme.
  await page.goto("/#/roblox/projects/linkedlife");
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.getByRole("heading", { name: "Welcome.exe" })).toBeVisible();
  await page.goto("/lost-and-found.html");
  await expect(page).toHaveURL(/#\/minecraft\/projects\/lost-and-found/);
});

test("boot never leaves #main blank (CSS load must not block forever)", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/");
  await expect(page.locator("#main")).not.toBeEmpty({ timeout: 2500 });
  await expect(page.locator("#main")).not.toContainText("interactive portfolio failed", { timeout: 1000 });
  await expect(page.getByRole("heading", { name: "Welcome.exe" })).toBeVisible({ timeout: 2500 });
  expect(errors, errors.join("\n")).toEqual([]);
});

test("link previews: meta tags are in the raw HTML and every icon is served", async ({ request }) => {
  // Crawlers (iMessage, Slack, LinkedIn, Discord) read the HTML as served; they never run boot.js.
  const html = await (await request.get("/")).text();
  const meta = (attr, key) => html.match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`))?.[1];
  const desc = "B.Tech in Computer Science and Engineering @ KLS Gogate Institute of Technology (2029). Pick a game to explore my experience and projects.";
  expect(html).toContain("<title>Vedant S Tattimani | Portfolio</title>");
  expect(html).toContain('<link rel="canonical" href="https://timifolayan.com/">');
  expect(meta("name", "description")).toBe(desc);
  expect(meta("property", "og:title")).toBe("Vedant S Tattimani | Portfolio");
  expect(meta("property", "og:site_name")).toBe("Vedant S Tattimani Portfolio");
  expect(meta("property", "og:description")).toBe(desc);
  expect(meta("property", "og:url")).toBe("https://timifolayan.com/");
  expect(meta("property", "og:type")).toBe("website");
  expect(meta("property", "og:image")).toBe("https://timifolayan.com/assets/og/og-card.png");
  expect(meta("property", "og:image:width")).toBe("1200");
  expect(meta("property", "og:image:height")).toBe("630");
  expect(meta("property", "og:image:alt")).toBeTruthy();
  expect(meta("name", "twitter:card")).toBe("summary_large_image");
  expect(meta("name", "twitter:image")).toBe("https://timifolayan.com/assets/og/og-card.png");

  for (const path of ["/assets/og/og-card.png", "/apple-touch-icon.png", "/favicon-32x32.png", "/assets/og/icon-192.png", "/assets/og/icon-512.png"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"], path).toBe("image/png");
  }
  expect((await request.get("/favicon.ico")).status()).toBe(200);
  expect((await request.get("/favicon.svg")).headers()["content-type"]).toContain("image/svg+xml");
  const manifest = await (await request.get("/site.webmanifest")).json();
  expect(manifest).toMatchObject({ name: "Vedant S Tattimani Portfolio", short_name: "Vedant" });
  expect(manifest.icons.map((i) => i.sizes)).toEqual(["192x192", "512x512"]);
});

test("music: off by default, taskbar toggle persists, games keep a mute button", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/");
  const tray = page.locator(".tray [data-sound]");
  await expect(tray).toHaveAttribute("aria-pressed", "false");
  await tray.click();
  await expect(tray).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => localStorage.getItem("tf-music"))).toBe("on");
  await page.reload();
  await expect(page.locator(".tray [data-sound]")).toHaveAttribute("aria-pressed", "true");
  await page.goto("/#/mario");
  const fab = page.locator(".sound-fab");
  await expect(fab).toBeVisible();
  await fab.click();
  await expect(fab).toHaveAttribute("aria-pressed", "false");
  expect(await page.evaluate(() => localStorage.getItem("tf-music"))).toBe("off");
  expect(errors, errors.join("\n")).toEqual([]);
});

test("contact: college email is primary, personal email is secondary, everywhere", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "My Computer" }).press("Enter");
  await expect(page.locator('a[href="mailto:vedantst6@gmail.com"]').first()).toBeAttached();
  for (const t of THEMES) {
    await page.goto(`/#/${t}/about`);
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page.locator('main a[href="mailto:25u1041@students.git.edu"]').first()).toBeAttached();
    await expect(page.locator('main a[href="mailto:vedantst6@gmail.com"]').first()).toBeAttached();
  }
});
