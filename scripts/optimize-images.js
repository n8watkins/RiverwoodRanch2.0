import sharp from 'sharp';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const IMAGES_DIR = path.join(__dirname, '../public/images/ranch');
const SIZES = {
  desktop: { width: 1920, quality: 85 },
  tablet: { width: 1024, quality: 80 },
  mobile: { width: 640, quality: 75 }
};

async function convertToWebP() {
  try {
    const files = await fs.readdir(IMAGES_DIR);
    const jpgFiles = files.filter(file => file.endsWith('.jpg'));

    for (const file of jpgFiles) {
      const inputPath = path.join(IMAGES_DIR, file);
      const baseName = path.basename(file, '.jpg');
      
      // Convert to WebP
      const webpPath = path.join(IMAGES_DIR, `${baseName}.webp`);
      await sharp(inputPath)
        .webp({ quality: 85 })
        .toFile(webpPath);
      
      console.log(`✓ Converted ${file} to WebP`);
      
      // Create responsive sizes
      for (const [sizeName, config] of Object.entries(SIZES)) {
        const outputPath = path.join(IMAGES_DIR, `${baseName}-${sizeName}.webp`);
        await sharp(inputPath)
          .resize(config.width, null, { 
            withoutEnlargement: true,
            fit: 'inside'
          })
          .webp({ quality: config.quality })
          .toFile(outputPath);
        
        console.log(`  - Created ${sizeName} version (${config.width}px)`);
      }
    }
    
    console.log('\n✅ Image optimization complete!');
  } catch (error) {
    console.error('Error optimizing images:', error);
  }
}

convertToWebP();