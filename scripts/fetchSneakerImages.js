const SneaksAPI = require('sneaks-api');
const fs = require('fs');
const https = require('https');
const path = require('path');

const sneaks = new SneaksAPI();

// Top 10 sneakers from the markdown file
const sneakers = [
  {
    id: 's1',
    query: 'Puma Speedcat OG',
    filename: 'puma-speedcat-og.jpg'
  },
  {
    id: 's2', 
    query: 'Air Jordan 4 Nigel Sylvester',
    filename: 'air-jordan-4-nigel-sylvester.jpg'
  },
  {
    id: 's3',
    query: 'Air Jordan 1 Black Toe Low',
    filename: 'air-jordan-1-black-toe-low.jpg'
  },
  {
    id: 's4',
    query: 'Jordan 1 Off-White Chicago',
    filename: 'jordan-1-off-white-chicago.jpg'
  },
  {
    id: 's5',
    query: 'Balenciaga Triple S Black',
    filename: 'balenciaga-triple-s-black.jpg'
  },
  {
    id: 's6',
    query: 'Air Jordan 1 Bred 1985',
    filename: 'air-jordan-1-bred.jpg'
  },
  {
    id: 's7',
    query: 'ASICS Gel Kayano 14 White',
    filename: 'asics-gel-kayano-14.jpg'
  },
  {
    id: 's8',
    query: 'Nike SB Dunk Reverse Skunk',
    filename: 'nike-sb-dunk-reverse-skunk.jpg'
  },
  {
    id: 's9',
    query: 'Air Jordan 1 Dark Marina Blue',
    filename: 'air-jordan-1-dark-marina-blue.jpg'
  },
  {
    id: 's10',
    query: 'Nike Air Force 1 Supreme Box Logo',
    filename: 'nike-air-force-1-supreme.jpg'
  }
];

// Function to download image from URL
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        const file = fs.createWriteStream(filepath);
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          resolve();
        });
      } else {
        reject(new Error(`Failed to download image: ${response.statusCode}`));
      }
    }).on('error', (err) => {
      reject(err);
    });
  });
}

// Function to fetch sneaker data and download image
async function fetchSneakerImage(sneaker) {
  return new Promise((resolve, reject) => {
    console.log(`Searching for: ${sneaker.query}`);
    
    sneaks.getProducts(sneaker.query, 1, (err, products) => {
      if (err) {
        console.error(`Error searching for ${sneaker.query}:`, err);
        reject(err);
        return;
      }

      if (products && products.length > 0) {
        const product = products[0];
        if (product.thumbnail) {
          const imagePath = path.join(__dirname, '../public/images/sneakers', sneaker.filename);
          
          console.log(`Found ${sneaker.query}, downloading image...`);
          downloadImage(product.thumbnail, imagePath)
            .then(() => {
              console.log(`✅ Downloaded: ${sneaker.filename}`);
              resolve({
                ...sneaker,
                imageUrl: `/images/sneakers/${sneaker.filename}`,
                product: product
              });
            })
            .catch((downloadErr) => {
              console.error(`❌ Failed to download ${sneaker.filename}:`, downloadErr);
              reject(downloadErr);
            });
        } else {
          console.error(`❌ No image found for ${sneaker.query}`);
          reject(new Error(`No image found for ${sneaker.query}`));
        }
      } else {
        console.error(`❌ No products found for ${sneaker.query}`);
        reject(new Error(`No products found for ${sneaker.query}`));
      }
    });
  });
}

// Main function to fetch all images
async function fetchAllImages() {
  console.log('🚀 Starting to fetch sneaker images...\n');
  
  const results = [];
  
  for (const sneaker of sneakers) {
    try {
      const result = await fetchSneakerImage(sneaker);
      results.push(result);
      // Add delay between requests to be respectful to the API
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`Failed to fetch ${sneaker.query}:`, error.message);
      // Continue with next sneaker even if one fails
    }
  }
  
  console.log(`\n✅ Successfully downloaded ${results.length} out of ${sneakers.length} sneaker images!`);
  
  // Output the updated image paths for constants.ts
  console.log('\n📝 Updated image paths for constants.ts:');
  results.forEach(result => {
    console.log(`${result.id}: '${result.imageUrl}'`);
  });
}

// Run the script
fetchAllImages().catch(console.error);
