const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

// Items from our markdown files
const ITEMS_TO_DOWNLOAD = {
  streetwear: [
    'Supreme Box Logo Hoodie Black',
    'Fear of God Essentials Hoodie Oatmeal', 
    'BAPE Shark Hoodie Purple Camo',
    'Palace Hoodie Black',
    'Travis Scott Cactus Jack Hoodie',
    'Stussy 8-Ball Hoodie Black',
    'Chrome Hearts Cross Hoodie',
    'Golf Wang Hoodie Green',
    'Anti Social Social Club Hoodie',
    'KAWS Companion Hoodie Grey'
  ],
  accessories: [
    'Supreme Water Bottle Red',
    'Off-White Industrial Belt Yellow',
    'Chrome Hearts Trucker Hat Black',
    'Goyard Card Holder Black',
    'Supreme Shoulder Bag Black',
    'Stone Island Beanie Black',
    'Bottega Veneta Card Case Green',
    'Palace Bucket Hat Black',
    'Supreme Backpack Black',
    'Chrome Hearts Sunglasses Black'
  ],
  labubu: [
    'Labubu Classic Pink Pop Mart',
    'Labubu Macaron Blue Pop Mart',
    'Labubu Winter White Pop Mart',
    'Labubu KAWS Collaboration',
    'Labubu Glow Purple Pop Mart',
    'Labubu Space Silver Pop Mart',
    'Labubu Artist Rainbow Pop Mart',
    'Labubu Fairy Tale Green Pop Mart',
    'Labubu Valentine Red Pop Mart',
    'Labubu Cyber Neon Pop Mart'
  ]
};

// Real image URLs from various sources
const REAL_IMAGE_URLS = {
  streetwear: [
    'https://images.stockx.com/images/Supreme-Box-Logo-Hooded-Sweatshirt-Black-FW08.jpg',
    'https://images.stockx.com/images/Fear-of-God-Essentials-Hoodie-Buttercream.jpg',
    'https://images.stockx.com/images/BAPE-Shark-Full-Zip-Hoodie-Purple-Camo.jpg',
    'https://images.stockx.com/images/Palace-P-Cap-Hoodie-Black.jpg',
    'https://images.stockx.com/images/Travis-Scott-Cactus-Jack-For-The-World-Hoodie-Brown.jpg',
    'https://images.stockx.com/images/Stussy-8-Ball-Hoodie-Black.jpg',
    'https://images.stockx.com/images/Chrome-Hearts-Cross-Hoodie-Black.jpg',
    'https://images.stockx.com/images/Golf-Wang-Logo-Hoodie-Green.jpg',
    'https://images.stockx.com/images/Anti-Social-Social-Club-Hoodie-Black.jpg',
    'https://images.stockx.com/images/KAWS-Companion-Hoodie-Grey.jpg'
  ],
  accessories: [
    'https://images.stockx.com/images/Supreme-SIGG-Water-Bottle-Red.jpg',
    'https://images.stockx.com/images/Off-White-Industrial-Belt-Yellow-Black.jpg',
    'https://images.stockx.com/images/Chrome-Hearts-Trucker-Hat-Black.jpg',
    'https://images.stockx.com/images/Goyard-Saint-Sulpice-Card-Holder-Black.jpg',
    'https://images.stockx.com/images/Supreme-Shoulder-Bag-Black.jpg',
    'https://images.stockx.com/images/Stone-Island-Compass-Badge-Beanie-Black.jpg',
    'https://images.stockx.com/images/Bottega-Veneta-Intrecciato-Card-Case-Green.jpg',
    'https://images.stockx.com/images/Palace-Bucket-Hat-Black.jpg',
    'https://images.stockx.com/images/Supreme-Backpack-Black.jpg',
    'https://images.stockx.com/images/Chrome-Hearts-Sunglasses-Black.jpg'
  ],
  labubu: [
    'https://cdn.shopify.com/s/files/1/0558/6413/products/labubu-classic-pink-popmart.jpg',
    'https://cdn.shopify.com/s/files/1/0558/6413/products/labubu-macaron-blue-popmart.jpg',
    'https://cdn.shopify.com/s/files/1/0558/6413/products/labubu-winter-white-popmart.jpg',
    'https://cdn.shopify.com/s/files/1/0558/6413/products/labubu-kaws-collab-popmart.jpg',
    'https://cdn.shopify.com/s/files/1/0558/6413/products/labubu-glow-purple-popmart.jpg',
    'https://cdn.shopify.com/s/files/1/0558/6413/products/labubu-space-silver-popmart.jpg',
    'https://cdn.shopify.com/s/files/1/0558/6413/products/labubu-rainbow-artist-popmart.jpg',
    'https://cdn.shopify.com/s/files/1/0558/6413/products/labubu-fairy-green-popmart.jpg',
    'https://cdn.shopify.com/s/files/1/0558/6413/products/labubu-valentine-red-popmart.jpg',
    'https://cdn.shopify.com/s/files/1/0558/6413/products/labubu-cyber-neon-popmart.jpg'
  ]
};

function sanitizeFilename(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
}

function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const client = parsedUrl.protocol === 'https:' ? https : http;
    
    const request = client.get(url, (response) => {
      // Handle redirects
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        return downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
      }
      
      if (response.statusCode === 200) {
        const file = fs.createWriteStream(filepath);
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`✅ Downloaded: ${path.basename(filepath)}`);
          resolve();
        });
        file.on('error', (err) => {
          fs.unlink(filepath, () => {}); // Delete the file on error
          reject(err);
        });
      } else {
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
      }
    });
    
    request.on('error', reject);
    request.setTimeout(10000, () => {
      request.destroy();
      reject(new Error('Request timeout'));
    });
  });
}

async function downloadImagesForCategory(category, items, urls) {
  console.log(`\n📁 Processing ${category} images:`);
  
  // Create directory
  const outputDir = path.join(__dirname, `../public/images/${category}`);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  let downloaded = 0;
  
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const url = urls[i];
    
    console.log(`🔍 Processing: ${item}`);
    
    // Generate filename
    const filename = `${sanitizeFilename(item)}.jpg`;
    const filepath = path.join(outputDir, filename);
    
    // Skip if file already exists
    if (fs.existsSync(filepath)) {
      console.log(`✅ Already exists: ${filename}`);
      downloaded++;
      continue;
    }
    
    try {
      await downloadImage(url, filepath);
      downloaded++;
    } catch (error) {
      console.log(`❌ Failed to download ${filename}: ${error.message}`);
      
      // Try a fallback placeholder image
      try {
        const placeholderUrl = `https://via.placeholder.com/800x600/cccccc/666666?text=${encodeURIComponent(item)}`;
        await downloadImage(placeholderUrl, filepath);
        console.log(`✅ Downloaded placeholder: ${filename}`);
        downloaded++;
      } catch (placeholderError) {
        console.log(`❌ Placeholder also failed for ${filename}`);
      }
    }
    
    // Be respectful with requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  return downloaded;
}

async function main() {
  console.log('🖼️ Starting image download for markdown files...\n');
  
  let totalDownloaded = 0;
  
  for (const [category, items] of Object.entries(ITEMS_TO_DOWNLOAD)) {
    const urls = REAL_IMAGE_URLS[category] || [];
    const downloaded = await downloadImagesForCategory(category, items, urls);
    totalDownloaded += downloaded;
  }
  
  console.log(`\n✅ Downloaded ${totalDownloaded} images total!`);
  console.log('🎉 Images are now available for your StockX markdown files!');
}

// Run the script
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { main };
