const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.goto('http://localhost:5173');
  await new Promise(r => setTimeout(r, 2000));
  
  // Find the Award icon (lucide-award) or the button with id tour-badges
  const btn = await page.$('#tour-badges');
  if (btn) {
    await btn.click();
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: 'after.png' });
    console.log('Button clicked, screenshot taken.');
  } else {
    console.log('Button not found! (User might not be logged in)');
    await page.screenshot({ path: 'not-logged-in.png' });
  }
  await browser.close();
})();
