const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

process.chdir('/workspace/photography-curriculum');

// Create images directory
const publicImagesDir = path.join(__dirname, 'public/images');
if (!fs.existsSync(publicImagesDir)) {
  fs.mkdirSync(publicImagesDir, { recursive: true });
}

// All required images for the enhanced homepage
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
  
  // Testimonials
  'ansel-adams-clearing-winter-storm-yosemite-bw.jpg',
  'ansel-adams-high-sierra-yosemite-landscape-bw.jpg',
  'bw-street-photography-silhouette-shadows-architecture.jpg',
  
  // Legacy
  'vintage-leica-camera-black-and-white-macro.jpg',
  'atmospheric-darkroom-red-safelight-developing.jpg',
  'professional-photo-studio-lighting-setup-bts.jpg',
];

// Legacy image mappings for other pages
const legacyMap = {
  'vintage-leica-camera-black-and-white-macro.jpg': 'hero_camera.jpg',
  'ansel-adams-high-sierra-yosemite-landscape-bw.jpg': 'landscape_master.jpg',
  'atmospheric-darkroom-red-safelight-developing.jpg': 'darkroom.jpg',
  'professional-photo-studio-lighting-setup-bts.jpg': 'studio.jpg',
};

console.log('Copying images...');
let copied = 0;

// Copy all images
images.forEach(img => {
  const srcPath = path.join('/workspace/imgs', img);
  const destPath = path.join(publicImagesDir, img);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    copied++;
  }
});

// Create legacy copies
for (const [src, dest] of Object.entries(legacyMap)) {
  const srcPath = path.join('/workspace/imgs', src);
  const destPath = path.join(publicImagesDir, dest);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
  }
}

console.log(`Copied ${copied} images`);

// Run build
console.log('Running build...');
try {
  execSync('pnpm build', { stdio: 'inherit' });
  console.log('Build completed!');
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}
