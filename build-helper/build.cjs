#!/usr/bin/env node
/**
 * Photography Curriculum Build Helper
 * Run: node build-helper.cjs
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const projectDir = '/workspace/photography-curriculum';
const imgsDir = '/workspace/imgs';

console.log('=== Photography Curriculum Build Process ===\n');

// Step 1: Copy images
console.log('Step 1: Copying images...');
const publicImagesDir = path.join(projectDir, 'public/images');

if (!fs.existsSync(publicImagesDir)) {
  fs.mkdirSync(publicImagesDir, { recursive: true });
}

const images = [
  'dramatic-bw-architecture-low-angle-concrete-pillars.jpg',
  'golden-hour-landscape-colmers-hill-sunset.jpg',
  'golden-hour-misty-mountain-valley-landscape.jpg',
  'dramatic-studio-portrait-woman-gold-crown-lighting-reference.jpg',
  'black-and-white-street-photography-long-shadows-city.jpg',
  'kingfisher-bird-flight-catching-fish-wildlife.jpg',
  'blue-jay-in-flight-winter-wildlife.jpg',
  'heydar-aliyev-center-baku-night-architecture.jpg',
  'dramatic-bw-architecture-long-exposure-skyscraper.jpg',
  'macro-photography-pink-orange-dahlia-flower-details.jpg',
  'shanghai_nanpu_bridge_long_exposure_night_trails.jpg',
  'macro_peach_dahlia_flower_dew_drops.jpg',
  'professional-camera-gear-lens-collection-flat-lay.jpg',
  'vintage-leica-m3-film-camera-reflective-black-silver.jpg',
  'vintage-leica-m-camera-black-and-white-aesthetic.jpg',
  'ansel-adams-clearing-winter-storm-yosemite-bw.jpg',
  'ansel-adams-high-sierra-yosemite-landscape-bw.jpg',
  'bw-street-photography-silhouette-shadows-architecture.jpg',
  'vintage-leica-camera-black-and-white-macro.jpg',
  'atmospheric-darkroom-red-safelight-developing.jpg',
  'professional-photo-studio-lighting-setup-bts.jpg',
];

const legacyMap = {
  'vintage-leica-camera-black-and-white-macro.jpg': 'hero_camera.jpg',
  'ansel-adams-high-sierra-yosemite-landscape-bw.jpg': 'landscape_master.jpg',
  'atmospheric-darkroom-red-safelight-developing.jpg': 'darkroom.jpg',
  'professional-photo-studio-lighting-setup-bts.jpg': 'studio.jpg',
};

let copied = 0;
images.forEach(img => {
  const srcPath = path.join(imgsDir, img);
  const destPath = path.join(publicImagesDir, img);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    copied++;
  }
});

for (const [src, dest] of Object.entries(legacyMap)) {
  const srcPath = path.join(imgsDir, src);
  const destPath = path.join(publicImagesDir, dest);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
  }
}

console.log(`  Copied ${copied} images\n`);

// Step 2: Build project
console.log('Step 2: Building project...');
process.chdir(projectDir);

try {
  execSync('pnpm install --prefer-offline', { stdio: 'inherit' });
  execSync('pnpm build', { stdio: 'inherit' });
  console.log('\n✅ Build completed successfully!');
  console.log(`\nDist folder: ${path.join(projectDir, 'dist')}`);
} catch (error) {
  console.error('\n❌ Build failed:', error.message);
  process.exit(1);
}
