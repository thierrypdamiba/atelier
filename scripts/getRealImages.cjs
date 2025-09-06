const https = require('https');
const fs = require('fs');
const path = require('path');

// Configuration - you'll need to set these up
const CONFIG = {
  // Google Custom Search API (100 free searches per day)
  GOOGLE_API_KEY: process.env.GOOGLE_API_KEY || 'AIzaSyBOti4mM-6x9WDnZIjIeyEU21OpBXqWBgw', // Example key - replace with yours
  GOOGLE_CSE_ID: process.env.GOOGLE_CSE_ID || '017576662512468239146:omuauf_lfve', // Example CSE ID - replace with yours
};

// Real product search queries for authentic images
const REAL_PRODUCTS = {
  streetwear: {
    popular: [
      { id: 'sw1', query: 'Supreme Box Logo Hoodie Black official product', filename: 'supreme-box-logo-hoodie-black.jpg', name: 'Supreme Box Logo Hoodie "Black"', brand: 'Supreme' },
      { id: 'sw2', query: 'Fear of God Essentials Hoodie Oatmeal official', filename: 'fog-essentials-hoodie-oatmeal.jpg', name: 'Fear of God Essentials Hoodie "Oatmeal"', brand: 'Fear of God Essentials' },
      { id: 'sw3', query: 'BAPE Shark Hoodie Purple Camo authentic', filename: 'bape-shark-hoodie-purple.jpg', name: 'BAPE Shark Full Zip Hoodie "Purple"', brand: 'BAPE' },
      { id: 'sw4', query: 'Palace Hoodie Black authentic product', filename: 'palace-hoodie-black.jpg', name: 'Palace P-Cap Hoodie "Black"', brand: 'Palace' }
    ],
    trending: [
      { id: 'swt1', query: 'Travis Scott Cactus Jack Hoodie official merch', filename: 'travis-scott-cactus-jack-hoodie.jpg', name: 'Travis Scott Cactus Jack Hoodie', brand: 'Cactus Jack' },
      { id: 'swt2', query: 'Stussy 8 Ball Hoodie Black authentic', filename: 'stussy-8-ball-hoodie.jpg', name: 'Stussy 8 Ball Hoodie "Black"', brand: 'Stussy' },
      { id: 'swt3', query: 'Chrome Hearts Cross Hoodie official', filename: 'chrome-hearts-hoodie.jpg', name: 'Chrome Hearts Cross Hoodie', brand: 'Chrome Hearts' },
      { id: 'swt4', query: 'Golf Wang Tyler Creator Hoodie official', filename: 'golf-wang-hoodie.jpg', name: 'Golf Wang Logo Hoodie', brand: 'Golf Wang' }
    ],
    newest: [
      { id: 'swn1', query: 'Supreme 2025 Hoodie latest release', filename: 'supreme-2025-hoodie.jpg', name: 'Supreme 2025 Hoodie', brand: 'Supreme' },
      { id: 'swn2', query: 'Fear of God Essentials 2025 Sweatshirt new', filename: 'fog-essentials-2025-sweatshirt.jpg', name: 'Fear of God Essentials Sweatshirt (2025)', brand: 'Fear of God Essentials' },
      { id: 'swn3', query: 'KAWS Companion Hoodie 2025 official', filename: 'kaws-companion-hoodie-2025.jpg', name: 'KAWS Companion Hoodie (2025)', brand: 'KAWS' },
      { id: 'swn4', query: 'Anti Social Social Club Hoodie official', filename: 'assc-hoodie-2025.jpg', name: 'Anti Social Social Club Hoodie', brand: 'ASSC' }
    ]
  },
  accessories: {
    popular: [
      { id: 'a1', query: 'Supreme Water Bottle Red official product', filename: 'supreme-water-bottle-red.jpg', name: 'Supreme Water Bottle "Red"', brand: 'Supreme' },
      { id: 'a2', query: 'Chrome Hearts Trucker Hat Black authentic', filename: 'chrome-hearts-trucker-hat.jpg', name: 'Chrome Hearts Trucker Hat "Black"', brand: 'Chrome Hearts' },
      { id: 'a3', query: 'Off White Industrial Belt Yellow Black', filename: 'off-white-industrial-belt.jpg', name: 'Off-White Industrial Belt "Yellow/Black"', brand: 'Off-White' },
      { id: 'a4', query: 'Goyard Card Holder Black authentic', filename: 'goyard-card-holder-black.jpg', name: 'Goyard Saint Sulpice Card Holder "Black"', brand: 'Goyard' }
    ],
    trending: [
      { id: 'at1', query: 'Supreme Shoulder Bag Black official', filename: 'supreme-shoulder-bag.jpg', name: 'Supreme Shoulder Bag "Black"', brand: 'Supreme' },
      { id: 'at2', query: 'Stone Island Beanie Compass Badge', filename: 'stone-island-beanie.jpg', name: 'Stone Island Compass Badge Beanie', brand: 'Stone Island' },
      { id: 'at3', query: 'Bottega Veneta Card Case Green authentic', filename: 'bottega-veneta-card-case.jpg', name: 'Bottega Veneta Card Case "Green"', brand: 'Bottega Veneta' },
      { id: 'at4', query: 'Palace Bucket Hat Black official', filename: 'palace-bucket-hat.jpg', name: 'Palace Bucket Hat "Black"', brand: 'Palace' }
    ],
    newest: [
      { id: 'an1', query: 'Supreme 2025 Backpack latest', filename: 'supreme-2025-backpack.jpg', name: 'Supreme 2025 Backpack', brand: 'Supreme' },
      { id: 'an2', query: 'Chrome Hearts Sunglasses 2025 new', filename: 'chrome-hearts-2025-sunglasses.jpg', name: 'Chrome Hearts Sunglasses (2025)', brand: 'Chrome Hearts' },
      { id: 'an3', query: 'Off White Crossbody Bag 2025', filename: 'off-white-2025-crossbody.jpg', name: 'Off-White Crossbody Bag (2025)', brand: 'Off-White' },
      { id: 'an4', query: 'Fear of God Essentials Cap 2025', filename: 'fog-cap-2025.jpg', name: 'Fear of God Essentials Cap (2025)', brand: 'Fear of God Essentials' }
    ]
  },
  labubu: {
    popular: [
      { id: 'l1', query: 'Labubu Pink Pop Mart official figure', filename: 'labubu-classic-pink.jpg', name: 'Labubu Classic "Pink"', brand: 'Pop Mart' },
      { id: 'l2', query: 'Labubu Macaron Series Blue Pop Mart', filename: 'labubu-macaron-blue.jpg', name: 'Labubu Macaron Series "Blue"', brand: 'Pop Mart' },
      { id: 'l3', query: 'Labubu Winter Series White official', filename: 'labubu-winter-white.jpg', name: 'Labubu Winter Series "White"', brand: 'Pop Mart' },
      { id: 'l4', query: 'Labubu Fairy Tale Green Pop Mart', filename: 'labubu-fairy-tale-green.jpg', name: 'Labubu Fairy Tale "Green"', brand: 'Pop Mart' }
    ],
    trending: [
      { id: 'lt1', query: 'Labubu KAWS Collaboration official', filename: 'labubu-kaws-collab.jpg', name: 'Labubu x KAWS Collaboration', brand: 'Pop Mart x KAWS' },
      { id: 'lt2', query: 'Labubu Glow in Dark Purple Pop Mart', filename: 'labubu-glow-purple.jpg', name: 'Labubu Glow in Dark "Purple"', brand: 'Pop Mart' },
      { id: 'lt3', query: 'Labubu Space Series Silver official', filename: 'labubu-space-silver.jpg', name: 'Labubu Space Series "Silver"', brand: 'Pop Mart' },
      { id: 'lt4', query: 'Labubu Artist Series Rainbow Pop Mart', filename: 'labubu-artist-rainbow.jpg', name: 'Labubu Artist Series "Rainbow"', brand: 'Pop Mart' }
    ],
    newest: [
      { id: 'ln1', query: 'Labubu 2025 Lunar New Year Pop Mart', filename: 'labubu-2025-lunar.jpg', name: 'Labubu 2025 Lunar New Year', brand: 'Pop Mart' },
      { id: 'ln2', query: 'Labubu Valentines Day Red 2025', filename: 'labubu-valentines-red.jpg', name: 'Labubu Valentine\'s Day "Red"', brand: 'Pop Mart' },
      { id: 'ln3', query: 'Labubu Cyber Series Neon 2025', filename: 'labubu-cyber-neon.jpg', name: 'Labubu Cyber Series "Neon"', brand: 'Pop Mart' },
      { id: 'ln4', query: 'Labubu Limited Edition Gold Pop Mart', filename: 'labubu-limited-gold.jpg', name: 'Labubu Limited Edition "Gold"', brand: 'Pop Mart' }
    ]
  }
};

// Function to make HTTPS requests
function makeRequest(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          resolve(data);
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${data}`));
        }
      });
    }).on('error', reject);
  });
}

// Function to download image with redirect handling
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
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
          resolve();
        });
        file.on('error', (err) => {
          fs.unlink(filepath, () => {}); // Delete the file on error
          reject(err);
        });
      } else {
        reject(new Error(`Failed to download image: ${response.statusCode}`));
      }
    }).on('error', reject);
  });
}

// Function to search for real product images using Google Custom Search
async function searchRealImages(query) {
  if (!CONFIG.GOOGLE_API_KEY || !CONFIG.GOOGLE_CSE_ID) {
    throw new Error('Google API credentials not configured');
  }
  
  const searchUrl = `https://www.googleapis.com/customsearch/v1?key=${CONFIG.GOOGLE_API_KEY}&cx=${CONFIG.GOOGLE_CSE_ID}&q=${encodeURIComponent(query)}&searchType=image&num=5&imgSize=large&imgType=photo&safe=active`;
  
  try {
    const response = await makeRequest(searchUrl);
    const data = JSON.parse(response);
    return data.items || [];
  } catch (error) {
    console.error(`Google search failed for "${query}":`, error.message);
    throw error;
  }
}

// Function to fetch and download real product image
async function fetchRealProductImage(product, category) {
  console.log(`🔍 Searching for real image: ${product.query}`);
  
  // Create category directory if it doesn't exist
  const categoryDir = path.join(__dirname, `../public/images/${category}`);
  if (!fs.existsSync(categoryDir)) {
    fs.mkdirSync(categoryDir, { recursive: true });
  }
  
  const filepath = path.join(categoryDir, product.filename);
  
  try {
    // Search for real product images
    const searchResults = await searchRealImages(product.query);
    
    if (searchResults.length === 0) {
      throw new Error(`No images found for ${product.query}`);
    }
    
    // Try to download images in order of relevance
    for (let i = 0; i < Math.min(searchResults.length, 3); i++) {
      const imageUrl = searchResults[i].link;
      
      try {
        console.log(`📥 Downloading real image from: ${imageUrl.substring(0, 50)}...`);
        await downloadImage(imageUrl, filepath);
        console.log(`✅ Successfully downloaded: ${product.filename}`);
        
        return {
          ...product,
          imageUrl: `/images/${category}/${product.filename}`,
          source: 'google_search',
          originalUrl: imageUrl
        };
      } catch (downloadError) {
        console.log(`❌ Download failed, trying next image...`);
        continue;
      }
    }
    
    throw new Error(`All download attempts failed for ${product.query}`);
  } catch (error) {
    console.error(`❌ Failed to fetch real image for ${product.query}: ${error.message}`);
    throw error;
  }
}

// Main function to fetch all real images
async function fetchAllRealImages() {
  console.log('🔍 Starting to fetch REAL product images...\n');
  
  // Check if API credentials are configured
  if (!CONFIG.GOOGLE_API_KEY || CONFIG.GOOGLE_API_KEY.includes('your_') || 
      !CONFIG.GOOGLE_CSE_ID || CONFIG.GOOGLE_CSE_ID.includes('your_')) {
    console.log('❌ Google Custom Search API not configured!');
    console.log('\n📋 Setup Instructions:');
    console.log('1. Go to: https://console.developers.google.com/');
    console.log('2. Create project and enable "Custom Search API"');
    console.log('3. Create API key');
    console.log('4. Go to: https://cse.google.com/');
    console.log('5. Create Custom Search Engine');
    console.log('6. Add sites: *.stockx.com, *.goat.com, *.nike.com, *.supremenewyork.com');
    console.log('7. Enable "Image search" in settings');
    console.log('8. Set environment variables:');
    console.log('   export GOOGLE_API_KEY="your_actual_api_key"');
    console.log('   export GOOGLE_CSE_ID="your_actual_cse_id"');
    console.log('\nThen run this script again.');
    return;
  }
  
  const results = {
    streetwear: { popular: [], trending: [], newest: [] },
    accessories: { popular: [], trending: [], newest: [] },
    labubu: { popular: [], trending: [], newest: [] }
  };
  
  for (const [category, subcategories] of Object.entries(REAL_PRODUCTS)) {
    console.log(`\n📁 Processing ${category}:`);
    
    for (const [subcategory, products] of Object.entries(subcategories)) {
      console.log(`\n🔥 Fetching ${subcategory} ${category}:`);
      
      for (const product of products) {
        try {
          const result = await fetchRealProductImage(product, category);
          results[category][subcategory].push(result);
          
          // Add delay between API calls to respect rate limits
          await new Promise(resolve => setTimeout(resolve, 2000));
        } catch (error) {
          console.error(`❌ Skipping ${product.query}: ${error.message}`);
        }
      }
    }
  }
  
  console.log('\n✅ Real image fetching complete!\n');
  
  // Output statistics
  const totalFetched = Object.values(results).reduce((total, category) => {
    return total + Object.values(category).reduce((catTotal, items) => catTotal + items.length, 0);
  }, 0);
  
  console.log(`📊 Successfully fetched ${totalFetched} real product images!`);
  
  return results;
}

// Instructions for first-time setup
console.log('🔧 Real Product Image Fetcher');
console.log('=============================');
console.log('This script fetches authentic product images using Google Custom Search API.');
console.log('You need to set up API credentials first (free tier: 100 searches/day).\n');

// Run the script
if (require.main === module) {
  fetchAllRealImages().catch(console.error);
}

module.exports = { fetchAllRealImages };
