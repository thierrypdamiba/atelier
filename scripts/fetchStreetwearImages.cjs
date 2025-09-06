const fs = require('fs');
const path = require('path');
const { fetchLabubuImages } = require('./fetchLabubuImages.cjs');
const https = require('https');
const http = require('http');
const zlib = require('zlib');

function decompressIfNeeded(response) {
  const enc = (response.headers['content-encoding'] || '').toLowerCase();
  if (enc.includes('br')) return response.pipe(zlib.createBrotliDecompress());
  if (enc.includes('gzip')) return response.pipe(zlib.createGunzip());
  if (enc.includes('deflate')) return response.pipe(zlib.createInflate());
  return response;
}

function httpGet(url, headers = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const lib = u.protocol === 'http:' ? http : https;
    const req = lib.request(
      {
        method: 'GET',
        hostname: u.hostname,
        path: u.pathname + (u.search || ''),
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
          'Accept': 'application/json, text/javascript, */*; q=0.01',
          'Accept-Language': 'en-US,en;q=0.9',
          'Accept-Encoding': 'gzip, deflate, br',
          'Referer': 'https://duckduckgo.com/',
          ...headers,
        },
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          const next = new URL(res.headers.location, url).toString();
          return httpGet(next, headers).then(resolve).catch(reject);
        }
        if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
        const stream = decompressIfNeeded(res);
        let data = '';
        stream.on('data', (c) => (data += c));
        stream.on('end', () => resolve(data));
        stream.on('error', reject);
      }
    );
    req.on('error', reject);
    req.setTimeout(12000, () => req.destroy(new Error('Timeout')));
    req.end();
  });
}

async function getVqd(query) {
  const html = await httpGet(`https://duckduckgo.com/?q=${encodeURIComponent(query)}&iax=images&ia=images`);
  const m = html.match(/vqd['"]?[:=]['"]([\d-]+)['"]/);
  if (m) return m[1];
  const m2 = html.match(/vqd=([\d-]+)/);
  if (m2) return m2[1];
  throw new Error('vqd not found');
}

async function ddgImages(query, limit = 6) {
  const vqd = await getVqd(query);
  const body = await httpGet(`https://duckduckgo.com/i.js?q=${encodeURIComponent(query)}&o=json&p=1&s=0&l=us-en&vqd=${vqd}`);
  let json = JSON.parse(body);
  const res = json.results || [];
  return res.slice(0, limit).map((r) => r.image);
}

function downloadImage(url, toPath) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith('http://') ? http : https;
    const req = lib.get(url, { headers: { 'User-Agent': 'Mozilla/5.0', Referer: 'https://duckduckgo.com/' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadImage(new URL(res.headers.location, url).toString(), toPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
      const file = fs.createWriteStream(toPath);
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
      file.on('error', reject);
    });
    req.on('error', reject);
    req.setTimeout(15000, () => req.destroy(new Error('Timeout downloading')));
  });
}

function parseMarkdownItems(mdPath) {
  const text = fs.readFileSync(mdPath, 'utf8');
  return Array.from(text.matchAll(/^##\s+\d+\.\s+(.+)$/gm)).map((m) => m[1]);
}

async function main() {
  const mdFiles = [
    path.join(__dirname, '../popular-streetwear-stockx.md'),
    path.join(__dirname, '../trending-streetwear-stockx.md'),
    path.join(__dirname, '../new-streetwear-stockx.md'),
  ];
  const queries = mdFiles.flatMap(parseMarkdownItems).map((t) => `${t} product photo white background`);

  const outDir = path.join(__dirname, '../public/images/streetwear');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  let index = 1;
  let downloaded = 0;
  for (const q of queries) {
    try {
      const images = await ddgImages(q, 2);
      for (const img of images) {
        const ext = (img.split('?')[0].match(/\.(jpg|jpeg|png|webp)$/i) || ['.jpg'])[0];
        const name = `streetwear-ddg-${String(index++).padStart(2, '0')}${ext.toLowerCase()}`;
        const to = path.join(outDir, name);
        if (fs.existsSync(to)) continue;
        await downloadImage(img, to);
        console.log(`✅ ${name}`);
        downloaded++;
        await new Promise((r) => setTimeout(r, 350));
      }
      await new Promise((r) => setTimeout(r, 900));
    } catch (e) {
      console.log(`⚠️  Failed ${q}: ${e.message}`);
    }
  }
  console.log(`\n🎉 Downloaded ${downloaded} streetwear images`);
}

if (require.main === module) {
  main().catch((e) => {
    console.error('Script failed:', e);
    process.exit(1);
  });
}

module.exports = { main };


