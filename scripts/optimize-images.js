import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import { join, parse } from 'path';
import { existsSync } from 'fs';

const QUALITY = 85;
const BACKGROUND_DIR = 'public/background';
const IMAGES_DIR = 'public/images';
const OUTPUT_DIR = 'public/optimized';

async function optimizeImage(inputPath, outputPath, quality = QUALITY) {
  try {
    const { name } = parse(inputPath);
    const outputWebP = outputPath.replace(/\.(png|jpg|jpeg)$/i, '.webp');
    
    await sharp(inputPath)
      .webp({ quality })
      .toFile(outputWebP);
    
    console.log(`✓ Optimized: ${name}`);
    return true;
  } catch (error) {
    console.error(`✗ Failed: ${inputPath}`, error.message);
    return false;
  }
}

async function processDirectory(dir, outputDir) {
  const files = await readdir(dir);
  
  for (const file of files) {
    if (/\.(png|jpg|jpeg)$/i.test(file)) {
      const inputPath = join(dir, file);
      const outputPath = join(outputDir, file);
      await optimizeImage(inputPath, outputPath);
    }
  }
}

async function main() {
  console.log('🎨 Starting image optimization...\n');
  
  // Create output directories
  if (!existsSync(OUTPUT_DIR)) {
    await mkdir(OUTPUT_DIR, { recursive: true });
  }
  if (!existsSync(join(OUTPUT_DIR, 'background'))) {
    await mkdir(join(OUTPUT_DIR, 'background'), { recursive: true });
  }
  if (!existsSync(join(OUTPUT_DIR, 'images'))) {
    await mkdir(join(OUTPUT_DIR, 'images'), { recursive: true });
  }
  
  // Process backgrounds
  console.log('📁 Processing backgrounds...');
  await processDirectory(BACKGROUND_DIR, join(OUTPUT_DIR, 'background'));
  
  // Process images (including scroll.png)
  console.log('\n📁 Processing images...');
  await processDirectory(IMAGES_DIR, join(OUTPUT_DIR, 'images'));
  
  console.log('\n✅ Optimization complete!');
  console.log(`📂 Optimized files saved to: ${OUTPUT_DIR}`);
}

main().catch(console.error);
