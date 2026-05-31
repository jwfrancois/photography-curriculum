#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const projectDir = '/workspace/photography-curriculum';
const imgsDir = '/workspace/imgs';
const publicImagesDir = path.join(projectDir, 'public/images');

// Create images directory
if (!fs.existsSync(publicImagesDir)) {
  fs.mkdirSync(publicImagesDir, { recursive: true });
}

// Copy all required images for the enhanced homepage
const images = [
  // Hero and main backgrounds
  'dramatic-bw-architecture-low-angle-concrete-pillars.jpg',
  'golden-hour-landscape-colmers-hill-sunset.jpg',
  
  // Gallery images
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
  
  // Equipment showcase
  'professional-camera-gear-lens-collection-flat-lay.jpg',
  'vintage-leica-m3-film-camera-reflective-black-silver.jpg',
  'vintage-leica-m-camera-black-and-white-aesthetic.jpg',
  
  // Testimonials / Success stories
  'ansel-adams-clearing-winter-storm-yosemite-bw.jpg',
  'ansel-adams-high-sierra-yosemite-landscape-bw.jpg',
  'bw-street-photography-silhouette-shadows-architecture.jpg',
  
  // Legacy images (for other pages)
  'vintage-leica-camera-black-and-white-macro.jpg',
  'atmospheric-darkroom-red-safelight-developing.jpg',
  'professional-photo-studio-lighting-setup-bts.jpg',
];

// Also create legacy mappings
const legacyMap = {
  'vintage-leica-camera-black-and-white-macro.jpg': 'hero_camera.jpg',
  'ansel-adams-high-sierra-yosemite-landscape-bw.jpg': 'landscape_master.jpg',
  'atmospheric-darkroom-red-safelight-developing.jpg': 'darkroom.jpg',
  'professional-photo-studio-lighting-setup-bts.jpg': 'studio.jpg',
};

console.log('Copying images...');
let copied = 0;

// Copy all images with their original names
images.forEach(img => {
  const srcPath = path.join(imgsDir, img);
  const destPath = path.join(publicImagesDir, img);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    copied++;
  } else {
    console.log(`Warning: ${img} not found`);
  }
});

// Also create legacy mapped copies
for (const [src, dest] of Object.entries(legacyMap)) {
  const srcPath = path.join(imgsDir, src);
  const destPath = path.join(publicImagesDir, dest);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
  }
}

console.log(`Copied ${copied} images`);

// Change to project directory and build
process.chdir(projectDir);
console.log('Starting build...');
execSync('pnpm build', { stdio: 'inherit' });
console.log('Build complete!');
