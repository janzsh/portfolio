// Prints the built /resume pages to real, text-based PDFs in public/cv/, so recruiters get a file
// they can download and attach to an ATS. Rerun after changing experience, projects or skills:
//   pnpm build && pnpm cv
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { launch } from 'chrome-launcher';
import puppeteer from 'puppeteer-core';
import { resumePdfPath } from '../src/config/resume-pdf.ts';
import { assertBuilt, CHROME_FLAGS, serve } from './audit/static-server.mjs';

const PAGES = [
  { path: '/resume', locale: 'en' },
  { path: '/es/resume', locale: 'es' },
];

async function main() {
  await assertBuilt();
  const { server, base } = await serve();
  const chrome = await launch({ chromeFlags: CHROME_FLAGS });
  const browser = await puppeteer.connect({ browserURL: `http://127.0.0.1:${chrome.port}` });
  try {
    for (const { path, locale } of PAGES) {
      const page = await browser.newPage();
      await page.goto(base + path, { waitUntil: 'networkidle0' });
      await page.evaluate(() => document.fonts.ready);
      const out = `public${resumePdfPath(locale)}`;
      await mkdir(dirname(out), { recursive: true });
      await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
      await page.close();
      console.log(`${out} written`);
    }
  } finally {
    await browser.disconnect();
    await chrome.kill();
    server.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
