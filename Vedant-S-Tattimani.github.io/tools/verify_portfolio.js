const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

async function runVerification() {
  const browser = await chromium.launch({ channel: "chrome" });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const results = [];
  function record(desc, passed, detail = "") {
    results.push({ desc, passed, detail });
    console.log(`${passed ? "PASS" : "FAIL"}: ${desc} ${detail ? "(" + detail + ")" : ""}`);
  }

  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));

  try {
    // 0. Static asset checks: headshot.jpg and Resume.pdf
    const headshotRes = await page.request.get("http://127.0.0.1:4173/headshot.jpg");
    record("headshot.jpg is served with HTTP 200", headshotRes.status() === 200);
    const headshotBuffer = await headshotRes.body();
    record("headshot.jpg matches attached portrait size (320,972 bytes)", headshotBuffer.length === 320972, `size: ${headshotBuffer.length}`);

    const resumeRes = await page.request.get("http://127.0.0.1:4173/Resume.pdf");
    record("Resume.pdf is served with HTTP 200", resumeRes.status() === 200);
    const resumeBuffer = await resumeRes.body();
    const isPdf = resumeBuffer.slice(0, 4).toString("utf8") === "%PDF";
    record("Resume.pdf starts with %PDF magic bytes", isPdf);
    record("Resume.pdf matches attached resume size (30,509 bytes)", resumeBuffer.length === 30509, `size: ${resumeBuffer.length}`);

    // 1. Desktop & Welcome Window
    await page.goto("http://127.0.0.1:4173/");
    await page.waitForSelector(".win-welcome");

    const welcomeText = await page.locator(".win-welcome").innerText();
    record("Welcome window has Vedant's name", welcomeText.includes("Vedant S Tattimani") || welcomeText.includes("Vedant S. Tattimani"));
    record("Welcome window has B.Tech Computer Science and Engineering", welcomeText.includes("B.Tech in Computer Science and Engineering"));
    record("Welcome window has KLS Gogate Institute of Technology", welcomeText.includes("KLS Gogate Institute of Technology"));
    record("Welcome window has 2029 graduation", welcomeText.includes("2029"));
    record("Welcome window has focus areas", welcomeText.includes("software development, AI/ML"));
    record("Welcome window has no Timi Folayan", !welcomeText.includes("Timi") && !welcomeText.includes("Folayan"));
    record("Welcome window has no Rose-Hulman", !welcomeText.includes("Rose-Hulman"));
    record("Welcome window has no May 2027", !welcomeText.includes("2027"));

    // Welcome window contact links
    const welcomeLinks = await page.locator(".win-welcome a").all();
    const welcomeHrefs = await Promise.all(welcomeLinks.map((l) => l.getAttribute("href")));
    record("Welcome window has verified GitHub link", welcomeHrefs.includes("https://github.com/Vedant-S-Tattimani"));
    record("Welcome window has college email mailto", welcomeHrefs.includes("mailto:25u1041@students.git.edu"));
    record("Welcome window has personal email mailto", welcomeHrefs.includes("mailto:vedantst6@gmail.com"));
    record("Welcome window has phone link", welcomeHrefs.includes("tel:+916363380199"));
    record("Welcome window has Resume.pdf link", welcomeHrefs.includes("Resume.pdf"));
    record("Welcome window has no LinkedIn href", !welcomeHrefs.some((h) => h && h.includes("linkedin")));

    // 2. My Computer Window
    await page.locator('[data-open="computer"]').first().click();
    await page.waitForSelector('.win-computer', { state: "visible" });
    const compText = await page.locator('.win-computer').innerText();
    const compLinks = await page.locator('.win-computer a').all();
    const compHrefs = await Promise.all(compLinks.map((l) => l.getAttribute("href")));
    const compTargets = await Promise.all(compLinks.map((l) => l.getAttribute("target")));

    record("My Computer has GitHub G: drive", compHrefs.includes("https://github.com/Vedant-S-Tattimani"));
    const ghIndex = compHrefs.indexOf("https://github.com/Vedant-S-Tattimani");
    record("My Computer GitHub opens in new tab", ghIndex >= 0 && compTargets[ghIndex] === "_blank");
    record("My Computer has College Email C: drive", compHrefs.includes("mailto:25u1041@students.git.edu"));
    record("My Computer has Personal Email P: drive", compHrefs.includes("mailto:vedantst6@gmail.com"));
    record("My Computer has Phone T: drive", compHrefs.includes("tel:+916363380199"));
    record("My Computer has Resume R: drive pointing to Resume.pdf", compHrefs.includes("Resume.pdf"));
    record("My Computer has no LinkedIn drive", !compHrefs.some((h) => h && h.includes("linkedin")));
    record("My Computer item count reflects 5 drives", compText.includes("5 object(s)") || compText.includes("5 items"));

    // 2b. Test Resume.txt window "Open Resume.pdf" button
    await page.locator('[data-open="resume"]').first().click();
    await page.waitForSelector('.win-resume', { state: "visible" });
    const resumeWinLinks = await page.locator('.win-resume a').all();
    const resumeWinHrefs = await Promise.all(resumeWinLinks.map((l) => l.getAttribute("href")));
    record("Resume window contains link to Resume.pdf", resumeWinHrefs.includes("Resume.pdf"));
    await page.keyboard.press("Escape");

    // 3. Experience section across themes (Super Plumber Bros.)
    await page.goto("http://127.0.0.1:4173/#/mario/experience");
    await page.waitForSelector("main");
    const marioExpText = await page.locator("main").innerText();
    record("Mario experience renders B.Tech student role", marioExpText.includes("B.Tech Student") || marioExpText.includes("Foundations"));
    record("Mario experience does not list ORCA as a job/employment", !marioExpText.includes("ORCA — Marine") && !marioExpText.includes("ORCA"));
    record("Mario experience has no Timi/Rose-Hulman content", !marioExpText.includes("Timi") && !marioExpText.includes("Rose-Hulman") && !marioExpText.includes("Folayan"));

    // 4. Projects section and detail inspection
    await page.goto("http://127.0.0.1:4173/#/minecraft/projects");
    await page.waitForSelector(".proj-list");
    const allProjNames = await page.locator(".proj-name").allInnerTexts();

    const expectedProjects = [
      "ORCA",
      "NORMVAULT",
      "Movie Booking Platform",
      "Medical Skin Lesion Triage Platform",
      "IntelliFusion",
      "Crop Doctor & Soil Health Advisor",
      "Smart Campus OS",
      "Screen Tester",
      "KeyCheck",
    ];
    for (const ep of expectedProjects) {
      record(`Minecraft theme lists project: ${ep}`, allProjNames.some((n) => n.startsWith(ep)));
    }

    // Inspect ORCA details
    await page.goto("http://127.0.0.1:4173/#/minecraft/projects/orca");
    await page.waitForSelector(".panel.detail");
    const orcaText = await page.locator(".panel.detail").innerText();
    const orcaLinks = await page.locator(".bar2 a").all();
    const orcaHrefs = await Promise.all(orcaLinks.map((l) => l.getAttribute("href")));
    record("ORCA detail describes collaborative multi-agent marine ecosystem", orcaText.toLowerCase().includes("marine"));
    record("ORCA detail has verified repository URL", orcaHrefs.includes("https://github.com/Vedant-S-Tattimani/orca"));

    // Inspect Movie Booking Platform details
    await page.goto("http://127.0.0.1:4173/#/minecraft/projects/movie-booking");
    await page.waitForSelector(".panel.detail");
    const mbText = await page.locator(".panel.detail").innerText();
    const mbLinks = await page.locator(".bar2 a").all();
    const mbHrefs = await Promise.all(mbLinks.map((l) => l.getAttribute("href")));
    record("Movie booking has external repo TahaGIT1/movie-booking-platform", mbHrefs.includes("https://github.com/TahaGIT1/movie-booking-platform"));
    record("Movie booking details city/location selection", mbText.includes("location selection") || mbText.includes("Manual city"));
    record("Movie booking details login and authentication", mbText.includes("authentication") || mbText.includes("Login"));
    record("Movie booking details show discovery via APIs", mbText.includes("external APIs") || mbText.includes("discovery"));
    record("Movie booking details ticket booking workflow", mbText.includes("ticket booking") || mbText.includes("seat selection"));
    record("Movie booking details Figma implementation", mbText.includes("Figma"));
    record("Movie booking details scroll-related fixes", mbText.includes("scroll"));
    record("Movie booking has no deployed/live link", !mbHrefs.some((h) => h && h.includes("movie-booking-platform1.pages.dev")));

    // Inspect KeyCheck as a distinct project with live link
    await page.goto("http://127.0.0.1:4173/#/minecraft/projects/keycheck");
    await page.waitForSelector(".panel.detail");
    const kcText = await page.locator(".panel.detail").innerText();
    const kcLinks = await page.locator(".bar2 a").all();
    const kcHrefs = await Promise.all(kcLinks.map((l) => l.getAttribute("href")));
    record("KeyCheck is distinct with keyboard diagnostics details", kcText.includes("keyboard") && kcText.includes("diagnostics"));
    record("KeyCheck has live link to https://www.keyboardtester1.com", kcHrefs.includes("https://www.keyboardtester1.com"));
    record("KeyCheck mentions physical-key testing and N-key rollover", kcText.includes("physical-key testing") || kcText.includes("rollover"));

    // Inspect Screen Tester as a distinct project with live link
    await page.goto("http://127.0.0.1:4173/#/minecraft/projects/screen-tester");
    await page.waitForSelector(".panel.detail");
    const stText = await page.locator(".panel.detail").innerText();
    const stLinks = await page.locator(".bar2 a").all();
    const stHrefs = await Promise.all(stLinks.map((l) => l.getAttribute("href")));
    record("Screen Tester is distinct with display diagnostics details", stText.includes("screen") && stText.includes("diagnostics"));
    record("Screen Tester has live link to https://www.screen-tester.com", stHrefs.includes("https://www.screen-tester.com"));

    // 5. Inspect Dig & Build (Terraria theme)
    await page.goto("http://127.0.0.1:4173/#/terraria/projects");
    await page.waitForSelector(".t-panel");
    const terrariaProjText = await page.locator(".t-panel").innerText();
    record("Terraria project listing has KeyCheck and Screen Tester", terrariaProjText.includes("KeyCheck") && terrariaProjText.includes("Screen Tester"));
    
    // Open project detail in Terraria
    await page.goto("http://127.0.0.1:4173/#/terraria/projects/keycheck");
    await page.waitForSelector("#t-tip");
    const terrariaKcText = await page.locator("#t-tip").innerText();
    record("Terraria KeyCheck detail renders properly", terrariaKcText.includes("KeyCheck") && terrariaKcText.includes("keyboard"));

    // Check Terraria home stratum note for 0 jobs
    await page.goto("http://127.0.0.1:4173/#/terraria");
    await page.waitForSelector(".t-strata");
    const dirtNote = await page.locator(".t-s-experience .t-note").innerText();
    record("Terraria stratum note displays 0 jobs", dirtNote.includes("0 jobs"), `actual: ${dirtNote}`);

    // Check Clash of Clans top navigation counter for 0 Jobs
    await page.goto("http://127.0.0.1:4173/#/clash");
    await page.waitForSelector(".v-resources");
    const goldText = await page.locator(".v-res.v-gold").innerText();
    record("Clash of Clans top navigation counter shows 0 Jobs", goldText.includes("0 Jobs"), `actual: ${goldText}`);

    // 6. Inspect Battle Royale Lobby (Fortnite theme)
    await page.goto("http://127.0.0.1:4173/#/fortnite/experience");
    await page.waitForSelector(".f-track");
    const fnPassText = await page.locator("main").innerText();
    record("Fortnite Battle Pass renders experience cleanly", fnPassText.toLowerCase().includes("b.tech student") || fnPassText.includes("HACKATHON"));
    record("Fortnite has no Timi/Rose-Hulman references", !fnPassText.includes("Timi") && !fnPassText.includes("Rose-Hulman") && !fnPassText.includes("Folayan"));
    await page.goto("http://127.0.0.1:4173/#/fortnite");
    await page.waitForSelector(".f-lvl");
    const fnTag = await page.locator(".f-lvl").innerText();
    record("Fortnite player tag is CSE", fnTag.trim() === "CSE");

    // 7. Test all 7 themes navigation and rendering
    const themes = ["mario", "terraria", "minecraft", "sonic", "fortnite", "clash", "fighter"];
    for (const t of themes) {
      await page.goto(`http://127.0.0.1:4173/#/${t}`);
      await page.waitForSelector("main");
      const title = await page.title();
      record(`Theme ${t} boots with Vedant in document title`, title.includes("Vedant S Tattimani") || title.includes("Vedant S. Tattimani"));
      
      // Test KeyCheck route in theme
      await page.goto(`http://127.0.0.1:4173/#/${t}/projects/keycheck`);
      await page.waitForSelector("main");
      const pageText = await page.locator("main").innerText();
      record(`Theme ${t} renders KeyCheck project detail`, pageText.toLowerCase().includes("keycheck"));

      // Check profile picture alt text in themes that render profile
      await page.goto(`http://127.0.0.1:4173/#/${t}/about`);
      await page.waitForSelector("main");
      const img = page.locator('main img[src*="headshot.jpg"]');
      if (await img.count() > 0) {
        const alt = await img.first().getAttribute("alt");
        record(`Theme ${t} profile image alt text is "Vedant S. Tattimani"`, alt === "Vedant S. Tattimani", `actual alt: ${alt}`);
      }
    }

    record("Zero unhandled page errors during all navigations", errors.length === 0, errors.join("; "));

    console.log("\n=================== VERIFICATION SUMMARY ===================");
    const passCount = results.filter((r) => r.passed).length;
    const failCount = results.filter((r) => !r.passed).length;
    console.log(`TOTAL: ${results.length} checks, PASSED: ${passCount}, FAILED: ${failCount}`);
  } catch (err) {
    console.error("Test execution error:", err);
  } finally {
    await browser.close();
  }
}

runVerification();
