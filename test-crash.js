import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  
  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
  page.on('pageerror', err => console.log('BROWSER ERROR:', err.toString()));
  
  await page.goto('http://localhost:5173/');
  
  // Wait for the app to load
  await page.waitForSelector('button');
  
  // Take a screenshot of the main page
  await page.screenshot({ path: '/Users/havish/.gemini/antigravity/scratch/eartrain/main_page.png' });
  
  // Find an exercise card by looking for the group cursor-pointer class inside the ExerciseList
  const card = await page.$('.group.cursor-pointer');
  if (card) {
    console.log('Clicking an exercise card...');
    await card.click();
    
    // wait a moment for animation
    await new Promise(r => setTimeout(r, 1000));
    
    // Take a screenshot of what happens after clicking
    await page.screenshot({ path: '/Users/havish/.gemini/antigravity/scratch/eartrain/after_click.png' });
  } else {
    console.log("Could not find any exercise cards");
  }
  
  await browser.close();
})();
