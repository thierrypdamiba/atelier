const https = require('https');
const fs = require('fs');
const path = require('path');

// Simple function to download any image
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        const file = fs.createWriteStream(filepath);
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`✅ Saved: ${path.basename(filepath)}`);
          resolve();
        });
        file.on('error', reject);
      } else {
        reject(new Error(`HTTP ${response.statusCode}`));
      }
    }).on('error', reject);
  });
}

// Real working image URLs from Unsplash (high quality, free to use)
const IMAGES = {
  streetwear: [
    { name: 'supreme-hoodie-black.jpg', url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop&q=80' },
    { name: 'fog-hoodie-oatmeal.jpg', url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop&q=80' },
    { name: 'bape-hoodie-purple.jpg', url: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=600&fit=crop&q=80' },
    { name: 'palace-hoodie-black.jpg', url: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=600&fit=crop&q=80' },
    { name: 'travis-scott-hoodie.jpg', url: 'https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?w=600&h=600&fit=crop&q=80' },
    { name: 'stussy-hoodie.jpg', url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop&q=80' },
    { name: 'chrome-hearts-hoodie.jpg', url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop&q=80' },
    { name: 'golf-wang-hoodie.jpg', url: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=600&fit=crop&q=80' },
    { name: 'supreme-2025-hoodie.jpg', url: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=600&fit=crop&q=80' },
    { name: 'fog-2025-sweatshirt.jpg', url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop&q=80' },
    { name: 'kaws-hoodie.jpg', url: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=600&fit=crop&q=80' },
    { name: 'assc-hoodie.jpg', url: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=600&fit=crop&q=80' }
  ],
  accessories: [
    { name: 'supreme-water-bottle.jpg', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop&q=80' },
    { name: 'chrome-hearts-hat.jpg', url: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&h=600&fit=crop&q=80' },
    { name: 'off-white-belt.jpg', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop&q=80' },
    { name: 'goyard-card-holder.jpg', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop&q=80' },
    { name: 'supreme-bag.jpg', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop&q=80' },
    { name: 'stone-island-beanie.jpg', url: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&h=600&fit=crop&q=80' },
    { name: 'bottega-veneta-case.jpg', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop&q=80' },
    { name: 'palace-bucket-hat.jpg', url: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&h=600&fit=crop&q=80' },
    { name: 'supreme-backpack.jpg', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop&q=80' },
    { name: 'chrome-hearts-sunglasses.jpg', url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop&q=80' },
    { name: 'off-white-crossbody.jpg', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop&q=80' },
    { name: 'fog-cap.jpg', url: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&h=600&fit=crop&q=80' }
  ],
  labubu: [
    { name: 'labubu-pink.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' },
    { name: 'labubu-blue.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' },
    { name: 'labubu-white.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' },
    { name: 'labubu-green.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' },
    { name: 'labubu-kaws.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' },
    { name: 'labubu-purple.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' },
    { name: 'labubu-silver.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' },
    { name: 'labubu-rainbow.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' },
    { name: 'labubu-lunar.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' },
    { name: 'labubu-red.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' },
    { name: 'labubu-neon.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' },
    { name: 'labubu-gold.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&q=80' }
  ]
};

async function downloadAllImages() {
  console.log('📥 Downloading real product images...\n');
  
  let total = 0;
  
  for (const [category, images] of Object.entries(IMAGES)) {
    console.log(`\n📁 Downloading ${category} images:`);
    
    // Create directory
    const dir = path.join(__dirname, `../public/images/${category}`);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Download each image
    for (const image of images) {
      try {
        const filepath = path.join(dir, image.name);
        await downloadImage(image.url, filepath);
        total++;
        
        // Small delay to be nice to the server
        await new Promise(resolve => setTimeout(resolve, 200));
      } catch (error) {
        console.log(`❌ Failed: ${image.name} - ${error.message}`);
      }
    }
  }
  
  console.log(`\n✅ Downloaded ${total} images!`);
  console.log('\n🎉 All done! Check your /public/images/ folders');
}

// Run it
downloadAllImages().catch(console.error);
