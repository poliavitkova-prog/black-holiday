// Scans every page the site links to, and the whole quiz, for accessibility problems with axe,
// in dark and light mode.
// Run it after `npm run build`. It needs Google Chrome, and starts and stops the site itself.
// It only finds what a computer can see: the checklist in .github/pull_request_template.md covers the rest.

import { spawn } from "node:child_process";
import axe from "axe-core";
import { chromium } from "playwright-core";

const port = 4173;
const site = `http://localhost:${port}`;
const screens = {
  phone: { width: 375, height: 812 },
  desktop: { width: 1280, height: 900 },
};
const wcagRules = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const themes = ["dark", "light"];
/**
 * The soft glows behind cards and titles. Axe can't measure the contrast of text they overlap, so
 * they're hidden during the scan. It still skips text on a gradient: check that by eye.
 */
const glows = '[class*="_glow"], [class*="_backdrop"] { display: none !important; }';
/** How many pages to scan at the same time. */
const workers = 4;

let problems = 0;
let scans = 0;

async function startSite() {
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
    stdio: ["ignore", "pipe", "inherit"],
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("The site didn't start within 30 seconds.")), 30_000);
    server.stdout.on("data", (text) => {
      if (!String(text).includes("Ready")) return;
      clearTimeout(timer);
      resolve();
    });
    server.once("exit", () => {
      clearTimeout(timer);
      reject(new Error(`The site didn't start. Run "npm run build" first, and check that port ${port} is free.`));
    });
  }).catch((error) => {
    server.kill();
    throw error;
  });
  return server;
}

async function scan(page, name) {
  await page.evaluate(axe.source);
  await page.addStyleTag({ content: glows });
  const backgrounds = new Set();
  for (const theme of themes) {
    // The same switch as the button in the header (src/lib/theme.ts).
    backgrounds.add(
      await page.evaluate(async (value) => {
        document.documentElement.dataset.theme = value;
        // Colours change through very short transitions, even with reduced motion. Let them finish.
        do await new Promise(requestAnimationFrame);
        while (document.getAnimations().some((item) => item instanceof CSSTransition));
        return getComputedStyle(document.body).backgroundColor;
      }, theme),
    );
    await runAxe(page, `${name}, ${theme}`);
  }
  // Otherwise a change to how the modes work could leave one of them unscanned.
  if (backgrounds.size < themes.length) throw new Error("Light and dark mode look the same. Did data-theme change?");
}

async function runAxe(page, name) {
  const { violations } = await page.evaluate(
    (rules) => window.axe.run(document, { runOnly: rules, resultTypes: ["violations"] }),
    wcagRules,
  );
  scans += 1;
  problems += violations.length;
  console.log(`${violations.length ? "FAIL" : "ok  "} ${name}`);
  for (const { help, helpUrl, nodes } of violations) {
    console.log(`     ${help} (${helpUrl})`);
    for (const node of nodes.slice(0, 5)) console.log(`       ${node.html.slice(0, 160)}`);
    if (nodes.length > 5) console.log(`       and ${nodes.length - 5} more`);
  }
}

/** Every page the header, footer and page text lead to, starting at the home page. */
async function findPages(page) {
  const found = ["/"];
  for (const path of found) {
    const response = await page.goto(site + path);
    if (!response?.ok()) throw new Error(`${path} answered with ${response?.status()}.`);
    const links = await page.$$eval("a[href]", (all) =>
      all.filter((link) => link.origin === location.origin).map((link) => link.pathname),
    );
    for (const link of links) if (!found.includes(link)) found.push(link);
  }
  return found;
}

/** Answers every question with its first option, then scans the plan. */
async function scanQuiz(page, screen) {
  await page.goto(`${site}/plan`);
  const progress = page.getByText(/^Question \d+ \/ \d+$/);
  const total = Number((await progress.innerText()).split("/")[1]);
  for (let question = 1; question <= total; question++) {
    await page.getByText(new RegExp(`^Question ${question} / ${total}$`)).waitFor();
    const quiz = page.locator("main fieldset");
    const dropdown = quiz.locator("select");
    if (await dropdown.count()) await dropdown.selectOption({ index: 1 });
    else await quiz.locator("label").first().click();
    await scan(page, `quiz question ${question} (${screen})`);
    await page.getByRole("button", { name: question === total ? "Show my plan" : "Next" }).click();
  }
  await page.getByRole("button", { name: "Download PDF" }).waitFor();
  await scan(page, `quiz plan (${screen})`);
}

const server = await startSite();
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const openPage = (screen) => browser.newPage({ viewport: screens[screen], reducedMotion: "reduce" });

  const paths = await findPages(await openPage("desktop"));
  const jobs = Object.keys(screens).flatMap((screen) => [
    async () => scanQuiz(await openPage(screen), screen),
    // The last one doesn't exist, to scan the "not found" page.
    ...[...paths, "/not-a-page"].map((path) => async () => {
      const page = await openPage(screen);
      await page.goto(site + path);
      await scan(page, `${path} (${screen})`);
      await page.close();
    }),
  ]);
  await Promise.all(
    Array.from({ length: workers }, async () => {
      while (jobs.length) await jobs.shift()();
    }),
  );
} finally {
  await browser?.close();
  server.kill();
}

console.log(`\n${scans} scans, ${problems} problems found.`);
if (problems) process.exitCode = 1;
