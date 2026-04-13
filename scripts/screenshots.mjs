#!/usr/bin/env node

/**
 * Automated screenshot capture for AI Playground by WorthDoing.ai
 * Usage: node scripts/screenshots.mjs
 * Requires: npm install puppeteer (already installed)
 * The dev server must be running on localhost:3000
 */

import puppeteer from "puppeteer";
import { mkdir } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SCREENSHOTS_DIR = join(__dirname, "..", "docs", "screenshots");
const BASE_URL = "http://localhost:3000";

const pages = [
  { name: "home", path: "/", title: "Home" },
  { name: "models", path: "/models", title: "Model Explorer" },
  { name: "playground", path: "/playground", title: "Chat Playground" },
  { name: "compare", path: "/compare", title: "Compare Lab" },
  { name: "embeddings", path: "/embeddings", title: "Embeddings Lab" },
  { name: "images", path: "/images", title: "Image Lab" },
  { name: "costs", path: "/costs", title: "Cost Tracker" },
  { name: "history", path: "/history", title: "History" },
];

async function captureScreenshots() {
  await mkdir(SCREENSHOTS_DIR, { recursive: true });

  console.log("Launching browser...");
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
    defaultViewport: { width: 1440, height: 900 },
  });

  const page = await browser.newPage();

  for (const { name, path, title } of pages) {
    const url = `${BASE_URL}${path}`;
    const filepath = join(SCREENSHOTS_DIR, `${name}.png`);

    console.log(`  Capturing ${title} (${path})...`);
    try {
      await page.goto(url, { waitUntil: "networkidle2", timeout: 15000 });
      // Wait a bit for animations and data loading
      await new Promise((r) => setTimeout(r, 2000));
      await page.screenshot({ path: filepath, fullPage: false });
      console.log(`    -> ${filepath}`);
    } catch (err) {
      console.error(`    FAILED: ${err.message}`);
    }
  }

  await browser.close();
  console.log("\nDone! Screenshots saved to docs/screenshots/");
}

captureScreenshots().catch(console.error);
