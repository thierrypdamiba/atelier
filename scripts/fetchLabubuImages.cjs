const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function decompressIfNeeded(response) {
  const encoding = (response.headers['content-encoding'] || '').toLowerCase();
  if (encoding.includes('br')) {
    return response.pipe(zlib.createBrotliDecompress());
  }
  if (encoding.includes('gzip')) {
    return response.pipe(zlib.createGunzip());
  }
  if (encoding.includes('deflate')) {
    return response.pipe(zlib.createInflate());
  }
  return response;
}

function httpGet(url, options = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const lib = u.protocol === 'http:' ? http : https;
    const req = lib.request(
      {
        method: 'GET',
        hostname: u.hostname,
        path: u.pathname + (u.search || ''),
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
          'Accept': 'application/json, text/javascript, */*; q=0.01',
          'Accept-Language': 'en-US,en;q=0.9',
          'Accept-Encoding': 'gzip, deflate, br',
          'Referer': 'https://duckduckgo.com/',
          'X-Requested-With': 'XMLHttpRequest',
          ...options.headers,
        },
      },
      (res) => {
        // handle redirects
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          const next = new URL(res.headers.location, url).toString();
          return httpGet(next, options).then(resolve).catch(reject);
        }
        if (res.statusCode !== 200) {
          return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        }
        const stream = decompressIfNeeded(res);
        let data = '';
        stream.on('data', (chunk) => (data += chunk));
        stream.on('end', () => resolve({ headers: res.headers, body: data }));
        stream.on('error', reject);
      }
    );
    req.on('error', reject);
    req.setTimeout(12000, () => {
      req.destroy(new Error('Request timeout'));
    });
    req.end();
  });
}

async function getVqd(query) {
  const { body } = await httpGet(`https://duckduckgo.com/?q=${encodeURIComponent(query)}&iax=images&ia=images`);
  const vqdMatch = body.match(/vqd['"]?[:=]['"]([\d-]+)['"]/);
  if (vqdMatch) return vqdMatch[1];
  // fallback pattern
  const vqdMatch2 = body.match(/vqd=([\d-]+)/);
  if (vqdMatch2) return vqdMatch2[1];
  throw new Error('Unable to extract vqd token');
}

async function ddgImageSearch(query, limit = 12) {
  const vqd = await getVqd(query);
  const { body } = await httpGet(
    `https://duckduckgo.com/i.js?q=${encodeURIComponent(query)}&o=json&p=1&s=0&l=us-en&vqd=${vqd}`
  );
  let json;
  try {
    json = JSON.parse(body);
  } catch (e) {
    // Sometimes DDG returns JS with retry, try one more time
    await new Promise((r) => setTimeout(r, 1200));
    const again = await httpGet(
      `https://duckduckgo.com/i.js?q=${encodeURIComponent(query)}&o=json&p=1&s=0&l=us-en&vqd=${vqd}`
    );
    json = JSON.parse(again.body);
  }
  const results = json.results || [];
  return results.slice(0, limit).map((r) => ({
    url: r.image,
    title: r.title,
    width: r.width,
    height: r.height,
  }));
}

function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith('http://') ? http : https;
    const req = lib.get(
      url,
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
          'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
          'Referer': 'https://duckduckgo.com/',
        },
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return downloadImage(new URL(res.headers.location, url).toString(), filepath)
            .then(resolve)
            .catch(reject);
        }
        if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
        const file = fs.createWriteStream(filepath);
        res.pipe(file);
        file.on('finish', () => file.close(resolve));
        file.on('error', reject);
      }
    );
    req.on('error', reject);
    req.setTimeout(15000, () => req.destroy(new Error('Timeout downloading image')));
  });
}

function safeFileName(base, index, url) {
  const extFromUrl = (url.split('?')[0].split('#')[0].match(/\.(jpg|jpeg|png|webp)$/i) || ['.jpg'])[0];
  return `${base}-${String(index).padStart(2, '0')}${extFromUrl.toLowerCase()}`;
}

async function fetchLabubuImages() {
  console.log('🎭 Fetching Labubu images from DuckDuckGo...');
  const outDir = path.join(__dirname, '../public/images/labubu');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const queries = [
    'Labubu Pop Mart figure white background',
    'Labubu vinyl figure product photo',
    'Labubu collectible figure official',
  ];

  let downloaded = 0;
  let idx = 1;
  for (const q of queries) {
    try {
      console.log(`\n🔎 ${q}`);
      const images = await ddgImageSearch(q, 8);
      for (const img of images) {
        const name = safeFileName('labubu-ddg', idx++, img.url);
        const filePath = path.join(outDir, name);
        if (fs.existsSync(filePath)) continue;
        try {
          await downloadImage(img.url, filePath);
          console.log(`✅ ${name}`);
          downloaded++;
          await new Promise((r) => setTimeout(r, 400));
        } catch (e) {
          console.log(`❌ Failed ${name}: ${e.message}`);
        }
      }
      await new Promise((r) => setTimeout(r, 1200));
    } catch (e) {
      console.log(`⚠️  Query failed: ${e.message}`);
    }
  }

  console.log(`\n🎉 Downloaded ${downloaded} images to public/images/labubu`);
  return downloaded;
}

if (require.main === module) {
  fetchLabubuImages().catch((e) => {
    console.error('Script failed:', e);
    process.exit(1);
  });
}

module.exports = { fetchLabubuImages };

// End of file
