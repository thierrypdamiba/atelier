const fs = require('fs');
const path = require('path');

// Our real images downloaded from Retailed API
const REAL_STREETWEAR_IMAGES = [
  'supreme-terry-small-box-sweater-pink.jpg',
  'supreme-mop-hooded-sweatshirt-natural.jpg', 
  'supreme-mop-sweatpant-black.jpg',
  'bape-one-point-cap-gray.jpg',
  'bape-womens-1st-camo-crewneck-sweatshirt-grey.jpg',
  'bape-womens-shark-hoodie-grey.jpg',
  'palace-carhartt-double-knee-pant-plant.jpg',
  'palace-carhartt-trucker-black.jpg'
];

const REAL_ACCESSORIES_IMAGES = [
  'stanley-water-bottle-keychain-champagne.jpg',
  'starbucks-fragment-water-bottle-black.jpg',
  'palace-nalgene-water-bottle-green.jpg',
  'supreme-hot-water-bottle-red.jpg',
  'off-white-graphic-belt-airpods-cover.jpg',
  'diesel-leather-d-buckle-belt-black.jpg',
  'gucci-gg-monogram-belt-ebony-navy.jpg',
  'palace-p-lux-belt-black.jpg',
  'nba-philadelphia-76ers-fitted-hat-cream.jpg',
  'gucci-gg-monogram-sun-hat-pink.jpg',
  'gentle-monster-tekken-8-sunglasses-silver-red.jpg',
  'off-white-midland-sunglasses-olive-green.jpg'
];

const REAL_LABUBU_IMAGES = [
  'labubu-monsters-fire-hydrant-figure.jpg',
  'labubu-coca-cola-snowy-mountain-figure.jpg',
  'labubu-kow-yokoyama-flamingo-figure.jpg',
  'labubu-kow-yokoyama-corrosion-figure.jpg',
  'labubu-kow-yokoyama-dusk-figure.jpg',
  'labubu-pop-blocks-forest-lab-building-block.jpg',
  'labubu-pop-blocks-jam-graffiti-building-block.jpg',
  'labubu-pop-blocks-playful-home-building-block.jpg',
  'labubu-how2work-kingmon-vinyl-figure.jpg'
];

function cleanupDirectory(category, realImages) {
  const categoryDir = path.join(__dirname, `../public/images/${category}`);
  
  console.log(`\n🧹 Cleaning up ${category} directory...`);
  
  if (!fs.existsSync(categoryDir)) {
    console.log(`❌ Directory not found: ${categoryDir}`);
    return;
  }
  
  const allFiles = fs.readdirSync(categoryDir).filter(file => file.endsWith('.jpg'));
  console.log(`📁 Found ${allFiles.length} total images`);
  console.log(`✅ Keeping ${realImages.length} real Retailed API images`);
  
  // Remove files that are NOT in our real images list
  let removedCount = 0;
  allFiles.forEach(file => {
    if (!realImages.includes(file)) {
      const filePath = path.join(categoryDir, file);
      try {
        fs.unlinkSync(filePath);
        console.log(`🗑️  Removed stock image: ${file}`);
        removedCount++;
      } catch (error) {
        console.log(`❌ Error removing ${file}: ${error.message}`);
      }
    } else {
      console.log(`✅ Keeping real image: ${file}`);
    }
  });
  
  console.log(`📊 Removed ${removedCount} stock images, kept ${realImages.length} real images`);
}

function addPlaceholderImages(category, realImages, targetCount = 30) {
  if (realImages.length >= targetCount) {
    console.log(`✅ ${category} already has ${realImages.length} images (target: ${targetCount})`);
    return;
  }
  
  console.log(`\n🎯 Adding placeholder images to reach ${targetCount} for ${category}...`);
  
  const categoryDir = path.join(__dirname, `../public/images/${category}`);
  const needed = targetCount - realImages.length;
  
  // Create simple placeholder images by copying existing real ones with different names
  for (let i = 0; i < needed; i++) {
    const sourceImage = realImages[i % realImages.length]; // Cycle through real images
    const sourcePath = path.join(categoryDir, sourceImage);
    const newName = `${category}-placeholder-${i + 1}.jpg`;
    const newPath = path.join(categoryDir, newName);
    
    try {
      fs.copyFileSync(sourcePath, newPath);
      console.log(`📋 Created placeholder: ${newName} (copy of ${sourceImage})`);
    } catch (error) {
      console.log(`❌ Error creating placeholder: ${error.message}`);
    }
  }
}

function main() {
  console.log('🚀 Cleaning up directories to use ONLY real Retailed API images...\n');
  
  // Clean up each category
  cleanupDirectory('streetwear', REAL_STREETWEAR_IMAGES);
  cleanupDirectory('accessories', REAL_ACCESSORIES_IMAGES); 
  cleanupDirectory('labubu', REAL_LABUBU_IMAGES);
  
  // Add placeholders to reach 30 images each (so we can have 10 per category)
  addPlaceholderImages('streetwear', REAL_STREETWEAR_IMAGES, 30);
  addPlaceholderImages('accessories', REAL_ACCESSORIES_IMAGES, 30);
  addPlaceholderImages('labubu', REAL_LABUBU_IMAGES, 30);
  
  console.log('\n✅ Cleanup complete! All directories now contain only real images + placeholders.');
  console.log('🔄 The site should now refresh with only authentic product photos.');
}

// Run cleanup
if (require.main === module) {
  main();
}

module.exports = { main };
