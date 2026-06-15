// QA screenshot capture for visual QA (see docs/05-qa.md).
// Setup (first time): npm i -D playwright && npx playwright install chromium
// Usage: node qa-screenshots.js http://localhost:3000 [name]
//   name is an optional prefix for the output files (default "qa").
// Captures full-page screenshots at mobile, tablet, and desktop widths.

const { chromium } = require('playwright');

(async () => {
  const url = process.argv[2];
  const name = process.argv[3] || 'qa';
  if (!url) {
    console.error('Usage: node qa-screenshots.js <url> [name]');
    process.exit(1);
  }
  const browser = await chromium.launch();
  try {
    for (const width of [375, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto(url, { waitUntil: 'networkidle' });
      const path = `${name}-${width}.png`;
      await page.screenshot({ path, fullPage: true });
      console.log(`wrote ${path}`);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
