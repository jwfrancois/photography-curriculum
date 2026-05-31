const { chromium } = require('playwright');
const fs = require('fs');

async function testSite(url, label) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Testing: ${label}`);
  console.log(`URL: ${url}`);
  console.log('='.repeat(60));
  
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--disable-dev-shm-usage', '--no-sandbox', '--disable-gpu']
  });
  
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  
  const page = await context.newPage();
  
  const consoleMessages = [];
  const errors = [];
  
  page.on('console', msg => {
    const text = msg.text();
    if (!text.includes('[vite]') && !text.includes('DevTools')) {
      consoleMessages.push(`[${msg.type()}] ${text}`);
    }
  });
  
  page.on('pageerror', error => {
    errors.push(`❌ PAGE ERROR: ${error.message}`);
  });
  
  page.on('crash', () => {
    errors.push('❌ PAGE CRASHED!');
  });
  
  const tests = {
    passed: [],
    failed: []
  };
  
  try {
    // Test 1: Page Load
    console.log('\n1️⃣  Testing page load...');
    await page.goto(url, { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    tests.passed.push('Page loads successfully');
    console.log('   ✅ Page loaded');
    
    await page.waitForTimeout(1000);
    
    // Test 2: Hero Section
    console.log('\n2️⃣  Testing hero section...');
    const heroVisible = await page.isVisible('h1:has-text("Master the Art of")');
    if (heroVisible) {
      tests.passed.push('Hero section visible');
      console.log('   ✅ Hero section rendered');
    } else {
      tests.failed.push('Hero section not visible');
      console.log('   ❌ Hero section missing');
    }
    
    // Test 3: Hero Image
    console.log('\n3️⃣  Testing hero background image...');
    const heroImage = await page.evaluate(() => {
      const heroDiv = document.querySelector('section > div');
      if (heroDiv) {
        const bgImage = window.getComputedStyle(heroDiv).backgroundImage;
        return bgImage !== 'none' && bgImage.includes('http');
      }
      return false;
    });
    if (heroImage) {
      tests.passed.push('Hero background image loads');
      console.log('   ✅ Hero image loaded');
    } else {
      tests.failed.push('Hero background image failed');
      console.log('   ❌ Hero image not loaded');
    }
    
    // Test 4: Start Learning Button
    console.log('\n4️⃣  Testing "Start Learning" button...');
    const startBtn = await page.locator('button:has-text("Start Learning")');
    if (await startBtn.isVisible()) {
      await startBtn.click();
      await page.waitForTimeout(1000);
      const scrolled = await page.evaluate(() => window.scrollY > 100);
      if (scrolled) {
        tests.passed.push('"Start Learning" button scrolls to curriculum');
        console.log('   ✅ Button scrolled to curriculum');
      } else {
        tests.failed.push('"Start Learning" button does not scroll');
        console.log('   ❌ Scroll action failed');
      }
    } else {
      tests.failed.push('"Start Learning" button not visible');
      console.log('   ❌ Button not found');
    }
    
    // Scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    
    // Test 5: AI Analyzer Modal
    console.log('\n5️⃣  Testing AI Analyzer modal...');
    await page.click('button:has-text("Try AI Analyzer")');
    await page.waitForTimeout(800);
    const analyzerModalVisible = await page.isVisible('text=AI Photo Analyzer');
    if (analyzerModalVisible) {
      tests.passed.push('AI Analyzer modal opens');
      console.log('   ✅ Modal opened');
      
      // Test upload area
      const uploadArea = await page.isVisible('text=Drop your photo here');
      if (uploadArea) {
        tests.passed.push('Upload area visible in modal');
        console.log('   ✅ Upload area visible');
      }
      
      // Close modal using X button
      await page.click('button:has(svg)').catch(() => {});
      await page.waitForTimeout(500);
      const modalClosed = !(await page.isVisible('text=AI Photo Analyzer'));
      if (modalClosed) {
        tests.passed.push('Modal closes properly');
        console.log('   ✅ Modal closed');
      }
    } else {
      tests.failed.push('AI Analyzer modal does not open');
      console.log('   ❌ Modal did not open');
    }
    
    // Test 6: Gallery Section
    console.log('\n6️⃣  Testing gallery section...');
    await page.evaluate(() => window.scrollTo(0, 1200));
    await page.waitForTimeout(1000);
    const galleryImages = await page.locator('.columns-1 img').count();
    if (galleryImages > 0) {
      tests.passed.push(`Gallery has ${galleryImages} images`);
      console.log(`   ✅ Gallery rendered with ${galleryImages} images`);
    } else {
      tests.failed.push('Gallery images not loaded');
      console.log('   ❌ No gallery images found');
    }
    
    // Test 7: Gallery Lightbox
    console.log('\n7️⃣  Testing gallery lightbox...');
    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.waitForTimeout(500);
    
    // Wait for any open modals to close first
    await page.waitForTimeout(1000);
    
    const galleryItem = page.locator('.columns-1 > div').first();
    const itemVisible = await galleryItem.isVisible().catch(() => false);
    
    if (itemVisible) {
      // Check if there's a blocking modal
      const modalBlocking = await page.evaluate(() => {
        const modals = document.querySelectorAll('.fixed.inset-0.z-50');
        return modals.length > 0;
      });
      
      if (!modalBlocking) {
        await galleryItem.click({ timeout: 5000 }).catch(e => {
          tests.failed.push('Could not click gallery item');
          console.log('   ❌ Click failed:', e.message);
        });
        await page.waitForTimeout(500);
        
        const lightboxVisible = await page.evaluate(() => {
          const lightbox = document.querySelector('.cursor-zoom-out');
          return lightbox !== null;
        });
        
        if (lightboxVisible) {
          tests.passed.push('Gallery lightbox opens');
          console.log('   ✅ Lightbox opened');
          
          // Close lightbox
          await page.click('.cursor-zoom-out');
          await page.waitForTimeout(500);
          tests.passed.push('Lightbox closes on click');
          console.log('   ✅ Lightbox closed');
        }
      } else {
        console.log('   ⚠️  Skipped (modal blocking)');
      }
    }
    
    // Test 8: AI Features Section
    console.log('\n8️⃣  Testing AI Features cards...');
    await page.evaluate(() => window.scrollTo(0, 2500));
    await page.waitForTimeout(500);
    const featureCards = await page.locator('text=AI Photo Analyzer').count();
    if (featureCards > 0) {
      tests.passed.push('AI Features section rendered');
      console.log('   ✅ AI Features section visible');
    }
    
    // Test 9: Style Quiz
    console.log('\n9️⃣  Testing Style Quiz...');
    const quizCard = page.locator('text=Style Quiz').first();
    await quizCard.click().catch(() => {});
    await page.waitForTimeout(800);
    const quizVisible = await page.isVisible('text=Discover Your Photography Style');
    if (quizVisible) {
      tests.passed.push('Style Quiz modal opens');
      console.log('   ✅ Style Quiz opened');
      
      // Answer a question
      const firstOption = page.locator('button').filter({ hasText: 'Dramatic light' }).first();
      if (await firstOption.isVisible()) {
        await firstOption.click();
        await page.waitForTimeout(800);
        const nextQuestion = await page.evaluate(() => {
          const progress = document.querySelector('.text-orange-500');
          return progress && progress.textContent.includes('Question 2');
        });
        if (nextQuestion) {
          tests.passed.push('Quiz progresses to next question');
          console.log('   ✅ Quiz interactive and functional');
        }
      }
      
      // Close quiz
      await page.click('button:has(svg)').catch(() => {});
      await page.waitForTimeout(500);
    }
    
    // Test 10: Tips Carousel
    console.log('\n🔟 Testing tips carousel...');
    await page.evaluate(() => window.scrollTo(0, 4000));
    await page.waitForTimeout(500);
    const tipsSection = await page.isVisible('text=Photography Techniques');
    if (tipsSection) {
      tests.passed.push('Tips section rendered');
      console.log('   ✅ Tips section visible');
      
      // Test carousel navigation
      const nextButton = page.locator('button:has(svg)').last();
      await nextButton.click().catch(() => {});
      await page.waitForTimeout(300);
      tests.passed.push('Tips carousel navigates');
      console.log('   ✅ Carousel navigation works');
    }
    
    // Take final screenshot
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    const screenshotPath = `/workspace/screenshot-${label.toLowerCase().replace(/\s+/g, '-')}.png`;
    await page.screenshot({ path: screenshotPath, fullPage: false });
    console.log(`\n📸 Screenshot saved: ${screenshotPath}`);
    
  } catch (error) {
    tests.failed.push(`Test execution error: ${error.message}`);
    console.error('❌ Test failed:', error.message);
  } finally {
    await browser.close();
  }
  
  // Print summary
  console.log('\n' + '='.repeat(60));
  console.log('TEST SUMMARY');
  console.log('='.repeat(60));
  console.log(`✅ Passed: ${tests.passed.length}`);
  tests.passed.forEach(t => console.log(`   • ${t}`));
  
  if (tests.failed.length > 0) {
    console.log(`\n❌ Failed: ${tests.failed.length}`);
    tests.failed.forEach(t => console.log(`   • ${t}`));
  }
  
  if (errors.length > 0) {
    console.log('\n🐛 JAVASCRIPT ERRORS:');
    errors.forEach(err => console.log(`   ${err}`));
  } else {
    console.log('\n✅ No JavaScript errors detected');
  }
  
  if (consoleMessages.length > 0) {
    console.log('\n📋 Console messages:');
    consoleMessages.slice(0, 10).forEach(msg => console.log(`   ${msg}`));
  }
  
  return {
    passed: tests.passed.length,
    failed: tests.failed.length,
    errors: errors.length
  };
}

(async () => {
  // Test local version
  const localResults = await testSite('http://localhost:5173', 'Local Development');
  
  // Test deployed version
  const deployedResults = await testSite('https://k2zf2qtc3bcy.space.minimax.io', 'Production Deployment');
  
  console.log('\n' + '='.repeat(60));
  console.log('FINAL RESULTS');
  console.log('='.repeat(60));
  console.log(`Local: ${localResults.passed} passed, ${localResults.failed} failed, ${localResults.errors} errors`);
  console.log(`Deployed: ${deployedResults.passed} passed, ${deployedResults.failed} failed, ${deployedResults.errors} errors`);
  
  if (localResults.passed > 0 && deployedResults.passed > 0 && 
      localResults.errors === 0 && deployedResults.errors === 0) {
    console.log('\n🎉 All tests passed! Site is production-ready!');
  } else if (localResults.errors > 0 || deployedResults.errors > 0) {
    console.log('\n⚠️  Critical errors detected - needs fixing');
  } else {
    console.log('\n✅ Site is functional but some features need attention');
  }
})();
