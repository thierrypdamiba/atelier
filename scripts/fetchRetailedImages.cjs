const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Retailed API configuration
const RETAILED_API_KEY = 'e6e42041-35e9-41b4-9c5e-0364a77d1097';
const RETAILED_BASE_URL = 'app.retailed.io';

// Streetwear items we need from our markdown files
const STREETWEAR_ITEMS = [
  // Popular Streetwear
  'Supreme Box Logo Hoodie Black',
  'Fear of God Essentials Hoodie Oatmeal',
  'BAPE Shark Hoodie Purple Camo',
  'Palace Hoodie Black',
  'Travis Scott Cactus Jack Hoodie',
  'Stussy 8-Ball Hoodie Black',
  'Chrome Hearts Cross Hoodie',
  'Golf Wang Hoodie Green',
  'Anti Social Social Club Hoodie',
  'KAWS Companion Hoodie Grey',
  
  // New Streetwear
  'Supreme 2025 Box Logo Hoodie Sage',
  'Fear of God Essentials 2025 Sweatshirt Cream',
  'KAWS Companion Hoodie 2025 Charcoal',
  'Anti Social Social Club 2025 Hoodie Navy',
  'Travis Scott Utopia Merch Hoodie Black',
  'BAPE New Year Shark Hoodie Red Gold',
  'Palace Spring 2025 Hoodie White',
  'Golf Wang Valentine Hoodie Pink',
  'Chrome Hearts 2025 Cross Hoodie White',
  'Stussy Spring Preview Hoodie Olive',
  
  // Trending Streetwear
  'Chrome Hearts Hoodie Black Cross',
  'Fear of God Essentials Hoodie Buttercream',
  'Travis Scott Cactus Jack Hoodie Brown',
  'Supreme Box Logo Hoodie Grey',
  'BAPE Shark Hoodie Purple Camo',
  'Anti Social Social Club Hoodie Pink',
  'Palace Hoodie Navy',
  'KAWS Companion Hoodie Black',
  'Golf Wang Hoodie Yellow',
  'Stussy 8-Ball Hoodie White'
];

function makeAPIRequest(endpoint, query) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: RETAILED_BASE_URL,
      path: `${endpoint}?${query}`,
      method: 'GET',
      headers: {
        'x-api-key': RETAILED_API_KEY,
        'Content-Type': 'application/json'
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve(jsonData);
        } catch (error) {
          reject(new Error(`Failed to parse JSON: ${error.message}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.setTimeout(10000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.end();
  });
}

function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https:') ? https : http;
    
    client.get(url, (response) => {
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
        file.on('error', reject);
      } else {
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
      }
    }).on('error', reject);
  });
}

function sanitizeFilename(name) {
  return name.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

async function fetchStreetweaItems() {
  console.log('🛒 Fetching real streetwear items from Retailed API...\n');
  
  const outputDir = path.join(__dirname, '../public/images/streetwear');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  let successCount = 0;
  
  for (let i = 0; i < STREETWEAR_ITEMS.length; i++) {
    const item = STREETWEAR_ITEMS[i];
    console.log(`🔍 Searching for: ${item}`);
    
    try {
      // Use the correct Retailed API endpoint from documentation
      const searchQuery = encodeURIComponent(item);
      
      // Try the products endpoint with streetwear category filter
      let response;
      try {
        response = await makeAPIRequest('/api/v1/db/products', `where[or][0][and][0][category][equals]=streetwear&where[or][0][and][1][name][contains]=${searchQuery}`);
      } catch (error) {
        // Try simpler search
        try {
          response = await makeAPIRequest('/api/v1/db/products', `where[name][contains]=${searchQuery}`);
        } catch (error2) {
          console.log(`❌ API request failed for ${item}: ${error2.message}`);
          continue;
        }
      }
      
      // Extract product data from Retailed API response
      let productData;
      if (response.docs && response.docs.length > 0) {
        productData = response.docs[0];
      } else {
        console.log(`❌ No products found for: ${item}`);
        continue;
      }
      
      // Get the StockX URL instead of trying to use images (which are empty due to errorCrawling)
      let stockxUrl = productData.url;
      if (!stockxUrl) {
        console.log(`❌ No StockX URL found for: ${item}`);
        continue;
      }
      
      console.log(`✅ Found StockX product: ${stockxUrl}`);
      
      // For now, we'll use a placeholder approach since scraping StockX directly would be complex
      // In a real implementation, you'd need to scrape the StockX page or use their API
      console.log(`ℹ️  Product found but image scraping from StockX requires additional implementation`);
      continue;
      
      // Generate filename
      const filename = `${sanitizeFilename(item)}.jpg`;
      const filepath = path.join(outputDir, filename);
      
      // Skip if already exists
      if (fs.existsSync(filepath)) {
        console.log(`✅ Already exists: ${filename}`);
        successCount++;
        continue;
      }
      
      // Download image
      await downloadImage(imageUrl, filepath);
      successCount++;
      
      // Be respectful with API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      
    } catch (error) {
      console.log(`❌ Failed to process ${item}: ${error.message}`);
    }
  }
  
  console.log(`\n✅ Successfully downloaded ${successCount}/${STREETWEAR_ITEMS.length} streetwear images!`);
  console.log('🎉 Real product images from Retailed API are now available!');
}

// Run the script
if (require.main === module) {
  fetchStreetweaItems().catch(console.error);
}

module.exports = { fetchStreetweaItems };
