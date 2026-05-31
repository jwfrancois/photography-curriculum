const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--disable-dev-shm-usage', '--no-sandbox']
  });
  
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  
  const page = await context.newPage();
  
  // Capture console messages
  const consoleMessages = [];
  page.on('console', msg => {
    consoleMessages.push(`[${msg.type()}] ${msg.text()}`);
  });
  
  // Capture errors
  const errors = [];
  page.on('pageerror', error => {
    errors.push(`PAGE ERROR: ${error.message}\n${error.stack}`);
  });
  
  // Capture crashes
  page.on('crash', () => {
    console.log('PAGE CRASHED!');
  });
  
  try {
    console.log('Navigating to http://localhost:5173...');
    await page.goto('http://localhost:5173', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    console.log('Page loaded successfully!');
    
    // Wait a bit for any async operations
    await page.waitForTimeout(2000);
    
    // Take a screenshot
    await page.screenshot({ path: '/workspace/screenshot-hero.png', fullPage: false });
    console.log('Screenshot saved: /workspace/screenshot-hero.png');
    
    // Check if hero image loaded
    const heroImage = await page.evaluate(() => {
      const heroSection = document.querySelector('section');
      if (heroSection) {
        const bgImage = window.getComputedStyle(heroSection.querySelector('div')).backgroundImage;
        return bgImage;
      }
      return null;
    });
    console.log('Hero background image:', heroImage);
    
    // Test "Start Learning" button
    console.log('\nTesting Start Learning button...');
    await page.click('button:has-text("Start Learning")');
    await page.waitForTimeout(1000);
    await page.screenshot({ path: '/workspace/screenshot-learning.png', fullPage: false });
    console.log('Scrolled to learning section');
    
    // Test AI Analyzer button
    console.log('\nTesting AI Analyzer modal...');
    await page.click('button:has-text("Try AI Analyzer")');
    await page.waitForTimeout(500);
    const modalVisible = await page.isVisible('text=AI Photo Analyzer');
    console.log('Modal visible:', modalVisible);
    await page.screenshot({ path: '/workspace/screenshot-analyzer.png', fullPage: false });
    
    // Close modal
    await page.click('button:has(svg)').catch(() => {});
    await page.waitForTimeout(500);
    
    // Test gallery lightbox
    console.log('\nTesting gallery lightbox...');
    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.waitForTimeout(500);
    const galleryImage = await page.locator('.columns-1 > div').first();
    if (await galleryImage.isVisible()) {
      await galleryImage.click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: '/workspace/screenshot-lightbox.png', fullPage: false });
      console.log('Lightbox opened');
      
      // Close lightbox
      await page.keyboard.press('Escape');
    }
    
    console.log('\n=== CONSOLE MESSAGES ===');
    consoleMessages.forEach(msg => console.log(msg));
    
    if (errors.length > 0) {
      console.log('\n=== ERRORS FOUND ===');
      errors.forEach(err => console.log(err));
    } else {
      console.log('\n✅ No JavaScript errors detected!');
    }
    
  } catch (error) {
    console.error('Test failed:', error.message);
    console.log('\n=== CONSOLE MESSAGES (on error) ===');
    consoleMessages.forEach(msg => console.log(msg));
    if (errors.length > 0) {
      console.log('\n=== ERRORS ===');
      errors.forEach(err => console.log(err));
    }
  } finally {
    await browser.close();
  }
})();
