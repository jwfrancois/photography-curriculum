const fs = require('fs');
const path = require('path');

// Image mapping - source files from /workspace/imgs to copy
const images = [
  'dramatic-bw-architecture-low-angle-concrete-pillars.jpg',
  'golden-hour-misty-mountain-valley-landscape.jpg',
  'dramatic-studio-portrait-woman-gold-crown-lighting-reference.jpg',
  'black-and-white-street-photography-long-shadows-city.jpg',
  'kingfisher-bird-flight-catching-fish-wildlife.jpg',
  'blue-jay-in-flight-winter-wildlife.jpg',
  'heydar-aliyev-center-baku-night-architecture.jpg',
  'dramatic-bw-architecture-long-exposure-skyscraper.jpg',
  'macro-photography-pink-orange-dahlia-flower-details.jpg',
  'shanghai_nanpu_bridge_long_exposure_night_trails.jpg',
  'professional-camera-gear-lens-collection-flat-lay.jpg',
  'vintage-leica-m3-film-camera-reflective-black-silver.jpg',
  'vintage-leica-m-camera-black-and-white-aesthetic.jpg',
  'ansel-adams-clearing-winter-storm-yosemite-bw.jpg',
  'ansel-adams-high-sierra-yosemite-landscape-bw.jpg',
  'bw-street-photography-silhouette-shadows-architecture.jpg',
  'golden-hour-landscape-colmers-hill-sunset.jpg',
  'macro_peach_dahlia_flower_dew_drops.jpg',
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

const srcDir = '/workspace/imgs';
const destDir = path.join(__dirname, 'public', 'images');

// Create destination directory
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Copy images
let copied = 0;

images.forEach(img => {
  const srcPath = path.join(srcDir, img);
  const destPath = path.join(destDir, img);
  
  try {
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      copied++;
    }
  } catch (err) {
    // Silently continue
  }
});

// Create legacy mappings
for (const [src, dest] of Object.entries(legacyMap)) {
  const srcPath = path.join(srcDir, src);
  const destPath = path.join(destDir, dest);
  try {
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
    }
  } catch (err) {
    // Silently continue
  }
}

console.log(`Copied ${copied} images`);
