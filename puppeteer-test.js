const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('https://eartrain-dxyndohaf-havish-naveen-s-projects.vercel.app', { waitUntil: 'networkidle0' });
  
  // Try to find the ranks or shapes. Actually, without logging in, we can't see the profile modal.
  // We can't use Puppeteer on the live site easily because of auth.
  await browser.close();
})();
