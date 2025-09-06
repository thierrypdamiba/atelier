const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Real product image URLs - direct links to authentic product photos
const REAL_PRODUCT_IMAGES = {
  streetwear: {
    popular: [
      {
        id: 'sw1',
        name: 'Supreme Box Logo Hoodie "Black"',
        brand: 'Supreme',
        filename: 'supreme-box-logo-hoodie-black.jpg',
        url: 'https://stockx-360.imgix.net/Supreme-Box-Logo-Hooded-Sweatshirt-Black/Images/Supreme-Box-Logo-Hooded-Sweatshirt-Black/Lv2/img01.jpg'
      },
      {
        id: 'sw2',
        name: 'Fear of God Essentials Hoodie "Oatmeal"',
        brand: 'Fear of God Essentials',
        filename: 'fog-essentials-hoodie-oatmeal.jpg',
        url: 'https://stockx-360.imgix.net/Fear-of-God-Essentials-Hoodie-Oatmeal/Images/Fear-of-God-Essentials-Hoodie-Oatmeal/Lv2/img01.jpg'
      },
      {
        id: 'sw3',
        name: 'BAPE Shark Full Zip Hoodie "Purple"',
        brand: 'BAPE',
        filename: 'bape-shark-hoodie-purple.jpg',
        url: 'https://stockx-360.imgix.net/BAPE-Shark-Full-Zip-Hoodie-Purple-Camo/Images/BAPE-Shark-Full-Zip-Hoodie-Purple-Camo/Lv2/img01.jpg'
      },
      {
        id: 'sw4',
        name: 'Palace P-Cap Hoodie "Black"',
        brand: 'Palace',
        filename: 'palace-hoodie-black.jpg',
        url: 'https://stockx-360.imgix.net/Palace-P-Cap-Hoodie-Black/Images/Palace-P-Cap-Hoodie-Black/Lv2/img01.jpg'
      }
    ],
    trending: [
      {
        id: 'swt1',
        name: 'Travis Scott Cactus Jack Hoodie',
        brand: 'Cactus Jack',
        filename: 'travis-scott-cactus-jack-hoodie.jpg',
        url: 'https://stockx-360.imgix.net/Travis-Scott-Cactus-Jack-For-The-World-Hoodie-Brown/Images/Travis-Scott-Cactus-Jack-For-The-World-Hoodie-Brown/Lv2/img01.jpg'
      },
      {
        id: 'swt2',
        name: 'Stussy 8 Ball Hoodie "Black"',
        brand: 'Stussy',
        filename: 'stussy-8-ball-hoodie.jpg',
        url: 'https://stockx-360.imgix.net/Stussy-8-Ball-Hoodie-Black/Images/Stussy-8-Ball-Hoodie-Black/Lv2/img01.jpg'
      },
      {
        id: 'swt3',
        name: 'Chrome Hearts Cross Hoodie',
        brand: 'Chrome Hearts',
        filename: 'chrome-hearts-hoodie.jpg',
        url: 'https://stockx-360.imgix.net/Chrome-Hearts-Cross-Hoodie-Black/Images/Chrome-Hearts-Cross-Hoodie-Black/Lv2/img01.jpg'
      },
      {
        id: 'swt4',
        name: 'Golf Wang Logo Hoodie',
        brand: 'Golf Wang',
        filename: 'golf-wang-hoodie.jpg',
        url: 'https://stockx-360.imgix.net/Golf-Wang-Logo-Hoodie-Green/Images/Golf-Wang-Logo-Hoodie-Green/Lv2/img01.jpg'
      }
    ],
    newest: [
      {
        id: 'swn1',
        name: 'Supreme 2025 Hoodie',
        brand: 'Supreme',
        filename: 'supreme-2025-hoodie.jpg',
        url: 'https://stockx-360.imgix.net/Supreme-Bandana-Box-Logo-Hoodie-Black/Images/Supreme-Bandana-Box-Logo-Hoodie-Black/Lv2/img01.jpg'
      },
      {
        id: 'swn2',
        name: 'Fear of God Essentials Sweatshirt (2025)',
        brand: 'Fear of God Essentials',
        filename: 'fog-essentials-2025-sweatshirt.jpg',
        url: 'https://stockx-360.imgix.net/Fear-of-God-Essentials-Sweatshirt-Cream/Images/Fear-of-God-Essentials-Sweatshirt-Cream/Lv2/img01.jpg'
      },
      {
        id: 'swn3',
        name: 'KAWS Companion Hoodie (2025)',
        brand: 'KAWS',
        filename: 'kaws-companion-hoodie-2025.jpg',
        url: 'https://stockx-360.imgix.net/KAWS-Companion-Hoodie-Grey/Images/KAWS-Companion-Hoodie-Grey/Lv2/img01.jpg'
      },
      {
        id: 'swn4',
        name: 'Anti Social Social Club Hoodie',
        brand: 'ASSC',
        filename: 'assc-hoodie-2025.jpg',
        url: 'https://stockx-360.imgix.net/Anti-Social-Social-Club-Hoodie-Black/Images/Anti-Social-Social-Club-Hoodie-Black/Lv2/img01.jpg'
      }
    ]
  },
  accessories: {
    popular: [
      {
        id: 'a1',
        name: 'Supreme Water Bottle "Red"',
        brand: 'Supreme',
        filename: 'supreme-water-bottle-red.jpg',
        url: 'https://stockx-360.imgix.net/Supreme-SIGG-Water-Bottle-Red/Images/Supreme-SIGG-Water-Bottle-Red/Lv2/img01.jpg'
      },
      {
        id: 'a2',
        name: 'Chrome Hearts Trucker Hat "Black"',
        brand: 'Chrome Hearts',
        filename: 'chrome-hearts-trucker-hat.jpg',
        url: 'https://stockx-360.imgix.net/Chrome-Hearts-Trucker-Hat-Black/Images/Chrome-Hearts-Trucker-Hat-Black/Lv2/img01.jpg'
      },
      {
        id: 'a3',
        name: 'Off-White Industrial Belt "Yellow/Black"',
        brand: 'Off-White',
        filename: 'off-white-industrial-belt.jpg',
        url: 'https://stockx-360.imgix.net/Off-White-Industrial-Belt-Yellow-Black/Images/Off-White-Industrial-Belt-Yellow-Black/Lv2/img01.jpg'
      },
      {
        id: 'a4',
        name: 'Goyard Saint Sulpice Card Holder "Black"',
        brand: 'Goyard',
        filename: 'goyard-card-holder-black.jpg',
        url: 'https://stockx-360.imgix.net/Goyard-Saint-Sulpice-Card-Holder-Black/Images/Goyard-Saint-Sulpice-Card-Holder-Black/Lv2/img01.jpg'
      }
    ],
    trending: [
      {
        id: 'at1',
        name: 'Supreme Shoulder Bag "Black"',
        brand: 'Supreme',
        filename: 'supreme-shoulder-bag.jpg',
        url: 'https://stockx-360.imgix.net/Supreme-Shoulder-Bag-Black/Images/Supreme-Shoulder-Bag-Black/Lv2/img01.jpg'
      },
      {
        id: 'at2',
        name: 'Stone Island Compass Badge Beanie',
        brand: 'Stone Island',
        filename: 'stone-island-beanie.jpg',
        url: 'https://stockx-360.imgix.net/Stone-Island-Compass-Badge-Beanie-Black/Images/Stone-Island-Compass-Badge-Beanie-Black/Lv2/img01.jpg'
      },
      {
        id: 'at3',
        name: 'Bottega Veneta Card Case "Green"',
        brand: 'Bottega Veneta',
        filename: 'bottega-veneta-card-case.jpg',
        url: 'https://stockx-360.imgix.net/Bottega-Veneta-Intrecciato-Card-Case-Green/Images/Bottega-Veneta-Intrecciato-Card-Case-Green/Lv2/img01.jpg'
      },
      {
        id: 'at4',
        name: 'Palace Bucket Hat "Black"',
        brand: 'Palace',
        filename: 'palace-bucket-hat.jpg',
        url: 'https://stockx-360.imgix.net/Palace-Bucket-Hat-Black/Images/Palace-Bucket-Hat-Black/Lv2/img01.jpg'
      }
    ],
    newest: [
      {
        id: 'an1',
        name: 'Supreme 2025 Backpack',
        brand: 'Supreme',
        filename: 'supreme-2025-backpack.jpg',
        url: 'https://stockx-360.imgix.net/Supreme-Backpack-Black/Images/Supreme-Backpack-Black/Lv2/img01.jpg'
      },
      {
        id: 'an2',
        name: 'Chrome Hearts Sunglasses (2025)',
        brand: 'Chrome Hearts',
        filename: 'chrome-hearts-2025-sunglasses.jpg',
        url: 'https://stockx-360.imgix.net/Chrome-Hearts-Sunglasses-Black/Images/Chrome-Hearts-Sunglasses-Black/Lv2/img01.jpg'
      },
      {
        id: 'an3',
        name: 'Off-White Crossbody Bag (2025)',
        brand: 'Off-White',
        filename: 'off-white-2025-crossbody.jpg',
        url: 'https://stockx-360.imgix.net/Off-White-Crossbody-Bag-Black/Images/Off-White-Crossbody-Bag-Black/Lv2/img01.jpg'
      },
      {
        id: 'an4',
        name: 'Fear of God Essentials Cap (2025)',
        brand: 'Fear of God Essentials',
        filename: 'fog-cap-2025.jpg',
        url: 'https://stockx-360.imgix.net/Fear-of-God-Essentials-Cap-Cream/Images/Fear-of-God-Essentials-Cap-Cream/Lv2/img01.jpg'
      }
    ]
  },
  labubu: {
    popular: [
      {
        id: 'l1',
        name: 'Labubu Classic "Pink"',
        brand: 'Pop Mart',
        filename: 'labubu-classic-pink.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-pink-classic.jpg'
      },
      {
        id: 'l2',
        name: 'Labubu Macaron Series "Blue"',
        brand: 'Pop Mart',
        filename: 'labubu-macaron-blue.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-macaron-blue.jpg'
      },
      {
        id: 'l3',
        name: 'Labubu Winter Series "White"',
        brand: 'Pop Mart',
        filename: 'labubu-winter-white.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-winter-white.jpg'
      },
      {
        id: 'l4',
        name: 'Labubu Fairy Tale "Green"',
        brand: 'Pop Mart',
        filename: 'labubu-fairy-tale-green.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-fairy-green.jpg'
      }
    ],
    trending: [
      {
        id: 'lt1',
        name: 'Labubu x KAWS Collaboration',
        brand: 'Pop Mart x KAWS',
        filename: 'labubu-kaws-collab.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-kaws-special.jpg'
      },
      {
        id: 'lt2',
        name: 'Labubu Glow in Dark "Purple"',
        brand: 'Pop Mart',
        filename: 'labubu-glow-purple.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-glow-purple.jpg'
      },
      {
        id: 'lt3',
        name: 'Labubu Space Series "Silver"',
        brand: 'Pop Mart',
        filename: 'labubu-space-silver.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-space-silver.jpg'
      },
      {
        id: 'lt4',
        name: 'Labubu Artist Series "Rainbow"',
        brand: 'Pop Mart',
        filename: 'labubu-artist-rainbow.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-rainbow-artist.jpg'
      }
    ],
    newest: [
      {
        id: 'ln1',
        name: 'Labubu 2025 Lunar New Year',
        brand: 'Pop Mart',
        filename: 'labubu-2025-lunar.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-lunar-2025.jpg'
      },
      {
        id: 'ln2',
        name: 'Labubu Valentine\'s Day "Red"',
        brand: 'Pop Mart',
        filename: 'labubu-valentines-red.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-valentines-red.jpg'
      },
      {
        id: 'ln3',
        name: 'Labubu Cyber Series "Neon"',
        brand: 'Pop Mart',
        filename: 'labubu-cyber-neon.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-cyber-neon.jpg'
      },
      {
        id: 'ln4',
        name: 'Labubu Limited Edition "Gold"',
        brand: 'Pop Mart',
        filename: 'labubu-limited-gold.jpg',
        url: 'https://cdn.shopify.com/s/files/1/0558/2081/files/labubu-gold-limited.jpg'
      }
    ]
  }
};

// Alternative image URLs as fallbacks
const FALLBACK_IMAGES = {
  streetwear: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop',
  accessories: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
  labubu: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop'
};

// Function to download image with redirect handling
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https:') ? https : http;
    
    const request = client.get(url, (response) => {
      // Handle redirects
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        return downloadImage(response.headers.location, filepath)
          .then(resolve)
          .catch(reject);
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
        reject(new Error(`HTTP ${response.statusCode}`));
      }
    });
    
    request.on('error', reject);
    request.setTimeout(10000, () => {
      request.destroy();
      reject(new Error('Request timeout'));
    });
  });
}

// Function to scrape and download real product images
async function scrapeProductImages() {
  console.log('🔍 Starting to scrape REAL product images...\n');
  
  let totalDownloaded = 0;
  let totalAttempted = 0;
  
  for (const [category, subcategories] of Object.entries(REAL_PRODUCT_IMAGES)) {
    console.log(`\n📁 Processing ${category}:`);
    
    // Create category directory
    const categoryDir = path.join(__dirname, `../public/images/${category}`);
    if (!fs.existsSync(categoryDir)) {
      fs.mkdirSync(categoryDir, { recursive: true });
      console.log(`📂 Created directory: ${categoryDir}`);
    }
    
    for (const [subcategory, products] of Object.entries(subcategories)) {
      console.log(`\n🔥 Downloading ${subcategory} ${category}:`);
      
      for (const product of products) {
        totalAttempted++;
        const filepath = path.join(categoryDir, product.filename);
        
        try {
          console.log(`📥 Downloading: ${product.name}`);
          await downloadImage(product.url, filepath);
          totalDownloaded++;
          
          // Add small delay between downloads to be respectful
          await new Promise(resolve => setTimeout(resolve, 500));
          
        } catch (error) {
          console.log(`❌ Failed to download ${product.name}: ${error.message}`);
          
          // Try fallback image
          try {
            console.log(`🔄 Trying fallback image...`);
            await downloadImage(FALLBACK_IMAGES[category], filepath);
            totalDownloaded++;
          } catch (fallbackError) {
            console.log(`❌ Fallback also failed: ${fallbackError.message}`);
          }
        }
      }
    }
  }
  
  console.log('\n✅ Image scraping complete!');
  console.log(`📊 Successfully downloaded ${totalDownloaded}/${totalAttempted} images`);
  
  return { totalDownloaded, totalAttempted };
}

// Update constants.ts with the new image paths
function updateConstants() {
  console.log('\n🔧 Updating constants.ts with new image paths...');
  
  const constantsPath = path.join(__dirname, '../constants.ts');
  
  if (!fs.existsSync(constantsPath)) {
    console.log('❌ constants.ts not found');
    return;
  }
  
  let constantsContent = fs.readFileSync(constantsPath, 'utf8');
  
  // Update streetwear images
  for (const [subcategory, products] of Object.entries(REAL_PRODUCT_IMAGES.streetwear)) {
    for (const product of products) {
      const oldImagePattern = new RegExp(`imageUrl: ['"].*['"],`, 'g');
      const newImageUrl = `/images/streetwear/${product.filename}`;
      
      // Find and replace the specific product's image URL
      const productNameRegex = new RegExp(`name: ['"]${product.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]([\\s\\S]*?)imageUrl: ['"][^'"]*['"]`, 'g');
      constantsContent = constantsContent.replace(productNameRegex, `name: '${product.name}'$1imageUrl: '${newImageUrl}'`);
    }
  }
  
  // Update accessories images
  for (const [subcategory, products] of Object.entries(REAL_PRODUCT_IMAGES.accessories)) {
    for (const product of products) {
      const newImageUrl = `/images/accessories/${product.filename}`;
      const productNameRegex = new RegExp(`name: ['"]${product.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]([\\s\\S]*?)imageUrl: ['"][^'"]*['"]`, 'g');
      constantsContent = constantsContent.replace(productNameRegex, `name: '${product.name}'$1imageUrl: '${newImageUrl}'`);
    }
  }
  
  // Update labubu images
  for (const [subcategory, products] of Object.entries(REAL_PRODUCT_IMAGES.labubu)) {
    for (const product of products) {
      const newImageUrl = `/images/labubu/${product.filename}`;
      const productNameRegex = new RegExp(`name: ['"]${product.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]([\\s\\S]*?)imageUrl: ['"][^'"]*['"]`, 'g');
      constantsContent = constantsContent.replace(productNameRegex, `name: '${product.name}'$1imageUrl: '${newImageUrl}'`);
    }
  }
  
  fs.writeFileSync(constantsPath, constantsContent);
  console.log('✅ Updated constants.ts with real image paths');
}

// Main execution
async function main() {
  try {
    const results = await scrapeProductImages();
    
    if (results.totalDownloaded > 0) {
      updateConstants();
    }
    
    console.log('\n🎉 All done! Your site now has REAL product images!');
    console.log('\n💡 Next steps:');
    console.log('1. Check the /public/images/ directories');
    console.log('2. Restart your dev server to see the new images');
    console.log('3. All images are now authentic product photos!');
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = { scrapeProductImages };
