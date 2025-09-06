#!/usr/bin/env python3
import os
import requests
import time
from urllib.parse import quote_plus

# Items from our markdown files
ITEMS_TO_DOWNLOAD = {
    'streetwear': [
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
    'accessories': [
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
    'labubu': [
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
}

def sanitize_filename(filename):
    """Convert item name to safe filename"""
    return filename.lower().replace(' ', '-').replace('/', '-').replace('\\', '-')

def download_image_from_url(url, filepath):
    """Download image from direct URL"""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        response = requests.get(url, headers=headers, stream=True, timeout=10)
        if response.status_code == 200:
            with open(filepath, 'wb') as f:
                for chunk in response.iter_content(chunk_size=8192):
                    f.write(chunk)
            return True
    except Exception as e:
        print(f"❌ Error downloading {filepath}: {e}")
    return False

def search_unsplash_image(query):
    """Search for images on Unsplash (free to use)"""
    # Unsplash Source API - provides free images
    unsplash_url = f"https://source.unsplash.com/800x600/?{quote_plus(query)}"
    return unsplash_url

def search_picsum_image():
    """Get a placeholder image from Lorem Picsum"""
    return "https://picsum.photos/800/600"

def download_images_for_category(category, items):
    """Download images for a specific category"""
    print(f"\n📁 Processing {category} images:")
    
    # Create directory
    output_dir = f"../public/images/{category}"
    os.makedirs(output_dir, exist_ok=True)
    
    downloaded = 0
    
    for i, item in enumerate(items):
        print(f"🔍 Searching for: {item}")
        
        # Generate filename
        filename = f"{sanitize_filename(item)}.jpg"
        filepath = os.path.join(output_dir, filename)
        
        # Skip if file already exists
        if os.path.exists(filepath):
            print(f"✅ Already exists: {filename}")
            downloaded += 1
            continue
        
        # Try different image sources
        success = False
        
        # Try Unsplash first (real product photos)
        try:
            unsplash_url = search_unsplash_image(item)
            if download_image_from_url(unsplash_url, filepath):
                print(f"✅ Downloaded from Unsplash: {filename}")
                success = True
                downloaded += 1
        except Exception as e:
            print(f"⚠️ Unsplash failed for {item}: {e}")
        
        # If Unsplash fails, use a placeholder
        if not success:
            try:
                picsum_url = search_picsum_image()
                if download_image_from_url(picsum_url, filepath):
                    print(f"✅ Downloaded placeholder: {filename}")
                    downloaded += 1
            except Exception as e:
                print(f"❌ All sources failed for {item}: {e}")
        
        # Be respectful with requests
        time.sleep(1)
    
    return downloaded

def main():
    print("🖼️ Starting image download for markdown files...\n")
    
    total_downloaded = 0
    
    for category, items in ITEMS_TO_DOWNLOAD.items():
        downloaded = download_images_for_category(category, items)
        total_downloaded += downloaded
    
    print(f"\n✅ Downloaded {total_downloaded} images total!")
    print("🎉 Images are now available for your StockX markdown files!")

if __name__ == "__main__":
    main()
