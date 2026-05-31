const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--disable-dev-shm-usage', '--no-sandbox']
  });
  
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  
  await page.goto('https://k2zf2qtc3bcy.space.minimax.io', { 
    waitUntil: 'networkidle',
    timeout: 20000 
  });
  
  await page.waitForTimeout(2000);
  
  // Hero
  await page.screenshot({ path: '/workspace/final-hero.png', fullPage: false });
  console.log('✅ Hero screenshot');
  
  // Gallery
  await page.evaluate(() => window.scrollTo(0, 1200));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/workspace/final-gallery.png', fullPage: false });
  console.log('✅ Gallery screenshot');
  
  // AI Features
  await page.evaluate(() => window.scrollTo(0, 2500));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/workspace/final-ai-features.png', fullPage: false });
  console.log('✅ AI Features screenshot');
  
  await browser.close();
  console.log('\n✅ All screenshots captured successfully!');
})();
