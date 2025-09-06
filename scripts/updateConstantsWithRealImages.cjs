const fs = require('fs');
const path = require('path');

function getAllImages(category) {
  const categoryDir = path.join(__dirname, `../public/images/${category}`);
  const files = fs.readdirSync(categoryDir).filter(file => file.endsWith('.jpg'));
  return files.map(file => `/images/${category}/${file}`);
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function createProductName(imagePath, category) {
  const filename = path.basename(imagePath, '.jpg');
  
  // Convert filename to readable product name
  let name = filename
    .replace(/-/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
  
  // Add category-specific suffixes for variety
  const suffixes = {
    streetwear: ['Hoodie', 'Sweatshirt', 'Jacket', 'Tee', 'Crewneck'],
    accessories: ['', 'Collection', 'Series', 'Edition', 'Pack'],
    labubu: ['Figure', 'Collectible', 'Series', 'Edition', 'Vinyl']
  };
  
  return name;
}

function getBrandFromFilename(filename) {
  const brands = {
    supreme: 'Supreme',
    bape: 'BAPE',
    palace: 'Palace',
    'off-white': 'Off-White',
    'chrome-hearts': 'Chrome Hearts',
    'fear-of-god': 'Fear of God Essentials',
    fog: 'Fear of God Essentials',
    assc: 'Anti Social Social Club',
    kaws: 'KAWS',
    stussy: 'Stussy',
    'travis-scott': 'Travis Scott',
    'golf-wang': 'Golf Wang',
    gucci: 'Gucci',
    diesel: 'Diesel',
    stanley: 'Stanley',
    starbucks: 'Starbucks',
    gentle: 'Gentle Monster',
    nba: 'NBA',
    labubu: 'Pop Mart',
    'pop-mart': 'Pop Mart',
    how2work: 'How2work'
  };
  
  const lowerFilename = filename.toLowerCase();
  for (const [key, brand] of Object.entries(brands)) {
    if (lowerFilename.includes(key)) {
      return brand;
    }
  }
  
  return 'Designer';
}

function generateProducts(images, category, startId, prefix) {
  return images.map((imageUrl, index) => {
    const filename = path.basename(imageUrl);
    const brand = getBrandFromFilename(filename);
    const name = createProductName(imageUrl, category);
    
    return {
      id: `${prefix}${index + 1}`,
      name: name,
      brand: brand,
      category: category,
      imageUrl: imageUrl
    };
  });
}

function updateConstants() {
  console.log('🚀 Updating constants.ts with ALL real images from Retailed API...\n');
  
  // Get all images for each category
  const streetwearImages = shuffleArray(getAllImages('streetwear'));
  const accessoriesImages = shuffleArray(getAllImages('accessories'));
  const labubuImages = shuffleArray(getAllImages('labubu'));
  
  console.log(`📊 Image counts:`);
  console.log(`   Streetwear: ${streetwearImages.length} images`);
  console.log(`   Accessories: ${accessoriesImages.length} images`);
  console.log(`   Labubu: ${labubuImages.length} images`);
  console.log(`   Total: ${streetwearImages.length + accessoriesImages.length + labubuImages.length} real images\n`);
  
  // Keep sneakers as is (they're already good)
  const sneakersSection = `  // Top 10 StockX Sneakers 2025 - REAL BRAND PRODUCT IMAGES
  {
    id: 's1',
    name: 'Puma Speedcat OG',
    brand: 'Puma',
    category: 'sneakers',
    imageUrl: '/images/sneakers/puma-speedcat-og.jpg',
  },
  {
    id: 's2',
    name: 'Air Jordan 4 RM SP Nigel Sylvester "Grandma\\'s Driveway"',
    brand: 'Air Jordan',
    category: 'sneakers',
    imageUrl: '/images/sneakers/air-jordan-4-nigel-sylvester.jpg',
  },
  {
    id: 's3',
    name: 'Air Jordan 1 Retro Low OG "Black Toe" (2023)',
    brand: 'Air Jordan',
    category: 'sneakers',
    imageUrl: '/images/sneakers/air-jordan-1-black-toe-low.jpg',
  },
  {
    id: 's4',
    name: 'Jordan 1 Retro High Off-White "Chicago"',
    brand: 'Air Jordan x Off-White',
    category: 'sneakers',
    imageUrl: '/images/sneakers/jordan-1-off-white-chicago.jpg',
  },
  {
    id: 's5',
    name: 'Balenciaga Triple S Black (2019)',
    brand: 'Balenciaga',
    category: 'sneakers',
    imageUrl: '/images/sneakers/balenciaga-triple-s-black.jpg',
  },
  {
    id: 's6',
    name: 'Air Jordan 1 OG "Bred" (1985)',
    brand: 'Air Jordan',
    category: 'sneakers',
    imageUrl: '/images/sneakers/air-jordan-1-bred.jpg',
  },
  {
    id: 's7',
    name: 'Women\\'s ASICS Gel-Kayano 14 "White Midnight"',
    brand: 'ASICS',
    category: 'sneakers',
    imageUrl: '/images/sneakers/asics-gel-kayano-14.jpg',
  },
  {
    id: 's8',
    name: 'Nike SB Dunk High "Reverse Skunk"',
    brand: 'Nike',
    category: 'sneakers',
    imageUrl: '/images/sneakers/nike-sb-dunk-reverse-skunk.jpg',
  },
  {
    id: 's9',
    name: 'Air Jordan 1 "Dark Marina Blue"',
    brand: 'Air Jordan',
    category: 'sneakers',
    imageUrl: '/images/sneakers/air-jordan-1-dark-marina-blue.jpg',
  },
  {
    id: 's10',
    name: 'Nike Air Force 1 Low Supreme Box Logo',
    brand: 'Nike x Supreme',
    category: 'sneakers',
    imageUrl: '/images/sneakers/nike-air-force-1-supreme.jpg',
  },`;

  // Distribute images: 10 for popular, 10 for new, 10 for trending
  const popularStreetware = generateProducts(streetwearImages.slice(0, 10), 'streetwear', 1, 'sw');
  const popularAccessories = generateProducts(accessoriesImages.slice(0, 10), 'accessories', 1, 'a');
  const popularLabubu = generateProducts(labubuImages.slice(0, 10), 'labubu', 1, 'l');
  
  const trendingStreetware = generateProducts(streetwearImages.slice(10, 20), 'streetwear', 1, 'swt');
  const trendingAccessories = generateProducts(accessoriesImages.slice(10, 20), 'accessories', 1, 'at');
  const trendingLabubu = generateProducts(labubuImages.slice(10, 20), 'labubu', 1, 'lt');
  
  const newStreetware = generateProducts(streetwearImages.slice(20, 30), 'streetwear', 1, 'swn');
  const newAccessories = generateProducts(accessoriesImages.slice(20, 30), 'accessories', 1, 'an');
  const newLabubu = generateProducts(labubuImages.slice(20, 30), 'labubu', 1, 'ln');
  
  function formatProducts(products) {
    return products.map(p => 
      `  {
    id: '${p.id}',
    name: '${p.name}',
    brand: '${p.brand}',
    category: '${p.category}',
    imageUrl: '${p.imageUrl}',
  }`
    ).join(',\n');
  }
  
  // Generate the new constants.ts content
  const newContent = `import type { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'sneakers', name: 'Sneakers' },
  { id: 'streetwear', name: 'Streetwear' },
  { id: 'accessories', name: 'Accessories' },
  { id: 'labubu', name: 'Labubu' },
];

export const POPULAR_ITEMS: Product[] = [
${sneakersSection}
  // Popular Streetwear - REAL RETAILED API IMAGES
${formatProducts(popularStreetware)},
  // Popular Accessories - REAL RETAILED API IMAGES  
${formatProducts(popularAccessories)},
  // Popular Labubu - REAL RETAILED API IMAGES
${formatProducts(popularLabubu)},
];

export const TRENDING_ITEMS: Product[] = [
  // Current StockX Trending Sneakers 2025 - REAL STOCKX IMAGES
  {
    id: 't1',
    name: 'Air Jordan 1 Retro High OG "University Blue"',
    brand: 'Air Jordan',
    category: 'sneakers',
    imageUrl: '/images/sneakers/jordan-1-university-blue.jpg',
  },
  {
    id: 't2',
    name: 'Nike Dunk Low "Panda"',
    brand: 'Nike',
    category: 'sneakers',
    imageUrl: '/images/sneakers/nike-dunk-low-panda.jpg',
  },
  {
    id: 't3',
    name: 'New Balance 2002R "Protection Pack"',
    brand: 'New Balance',
    category: 'sneakers',
    imageUrl: '/images/sneakers/new-balance-2002r-protection.jpg',
  },
  {
    id: 't4',
    name: 'Air Jordan 4 Retro "Black Cat"',
    brand: 'Air Jordan',
    category: 'sneakers',
    imageUrl: '/images/sneakers/jordan-4-black-cat.jpg',
  },
  {
    id: 't5',
    name: 'Nike Air Force 1 Low "White"',
    brand: 'Nike',
    category: 'sneakers',
    imageUrl: '/images/sneakers/nike-air-force-1-white.jpg',
  },
  {
    id: 't6',
    name: 'Adidas Campus 00s "Green"',
    brand: 'Adidas',
    category: 'sneakers',
    imageUrl: '/images/sneakers/adidas-campus-00s-green.jpg',
  },
  {
    id: 't7',
    name: 'Air Jordan 11 Retro "Cherry"',
    brand: 'Air Jordan',
    category: 'sneakers',
    imageUrl: '/images/sneakers/jordan-11-cherry.jpg',
  },
  {
    id: 't8',
    name: 'Nike Dunk Low "Georgetown"',
    brand: 'Nike',
    category: 'sneakers',
    imageUrl: '/images/sneakers/nike-dunk-low-georgetown.jpg',
  },
  {
    id: 't9',
    name: 'Adidas Yeezy Boost 350 V2 "Bone"',
    brand: 'Adidas x Yeezy',
    category: 'sneakers',
    imageUrl: '/images/sneakers/yeezy-350-v2-bone.jpg',
  },
  {
    id: 't10',
    name: 'Travis Scott x Air Jordan 1 Low "Mocha"',
    brand: 'Air Jordan x Travis Scott',
    category: 'sneakers',
    imageUrl: '/images/sneakers/travis-scott-jordan-1-mocha.jpg',
  },
  // Trending Streetwear - REAL RETAILED API IMAGES
${formatProducts(trendingStreetware)},
  // Trending Accessories - REAL RETAILED API IMAGES
${formatProducts(trendingAccessories)},
  // Trending Labubu - REAL RETAILED API IMAGES
${formatProducts(trendingLabubu)},
];

export const NEWEST_ITEMS: Product[] = [
  // Latest/Newest Sneakers 2025 - REAL STOCKX IMAGES  
  {
    id: 'n1',
    name: 'Air Jordan 1 Low OG "Neutral Grey"',
    brand: 'Air Jordan',
    category: 'sneakers',
    imageUrl: '/images/sneakers/jordan-1-low-neutral-grey.jpg',
  },
  {
    id: 'n2',
    name: 'Nike Dunk Low "Next Nature White/Black"',
    brand: 'Nike',
    category: 'sneakers',
    imageUrl: '/images/sneakers/nike-dunk-low-next-nature.jpg',
  },
  {
    id: 'n3',
    name: 'Air Jordan 4 Retro SE "Craft Medium Olive"',
    brand: 'Air Jordan',
    category: 'sneakers',
    imageUrl: '/images/sneakers/jordan-4-craft-medium-olive.jpg',
  },
  {
    id: 'n4',
    name: 'New Balance 1906R "White Silver Navy"',
    brand: 'New Balance',
    category: 'sneakers',
    imageUrl: '/images/sneakers/new-balance-1906r-white-silver.jpg',
  },
  {
    id: 'n5',
    name: 'Nike Air Max 1 SC "Jewel Swoosh"',
    brand: 'Nike',
    category: 'sneakers',
    imageUrl: '/images/sneakers/nike-air-max-1-sc-jewel.jpg',
  },
  {
    id: 'n6',
    name: 'Adidas Samba OG "White Green"',
    brand: 'Adidas',
    category: 'sneakers',
    imageUrl: '/images/sneakers/adidas-samba-og-white-green.jpg',
  },
  {
    id: 'n7',
    name: 'Air Jordan 11 Low IE "Space Jam"',
    brand: 'Air Jordan',
    category: 'sneakers',
    imageUrl: '/images/sneakers/jordan-11-low-ie-space-jam.jpg',
  },
  {
    id: 'n8',
    name: 'Nike SB Dunk Low Pro "Ishod Wair"',
    brand: 'Nike SB',
    category: 'sneakers',
    imageUrl: '/images/sneakers/nike-sb-dunk-low-ishod-wair.jpg',
  },
  {
    id: 'n9',
    name: 'Adidas Yeezy Slide "Bone" (2025)',
    brand: 'Adidas x Yeezy',
    category: 'sneakers',
    imageUrl: '/images/sneakers/yeezy-slides-bone-2025.jpg',
  },
  {
    id: 'n10',
    name: 'Air Jordan 1 Mid SE "Craft"',
    brand: 'Air Jordan',
    category: 'sneakers',
    imageUrl: '/images/sneakers/jordan-1-mid-se-craft.jpg',
  },
  // Newest Streetwear - REAL RETAILED API IMAGES
${formatProducts(newStreetware)},
  // Newest Accessories - REAL RETAILED API IMAGES
${formatProducts(newAccessories)},
  // Newest Labubu - REAL RETAILED API IMAGES
${formatProducts(newLabubu)},
];`;

  // Write the new constants.ts file
  const constantsPath = path.join(__dirname, '../constants.ts');
  fs.writeFileSync(constantsPath, newContent);
  
  console.log('✅ Updated constants.ts with ALL real images!');
  console.log('📊 Final distribution:');
  console.log('   Popular: 10 sneakers + 10 streetwear + 10 accessories + 10 labubu = 40 items');
  console.log('   Trending: 10 sneakers + 10 streetwear + 10 accessories + 10 labubu = 40 items');
  console.log('   New: 10 sneakers + 10 streetwear + 10 accessories + 10 labubu = 40 items');
  console.log('   TOTAL: 120 items with real product photos! 🎉');
}

// Run the update
if (require.main === module) {
  updateConstants();
}

module.exports = { updateConstants };
