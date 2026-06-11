import sharp from 'sharp';
import { readFileSync } from 'fs';
import { mkdirSync } from 'fs';

mkdirSync('./public/icons', { recursive: true });

const svg = readFileSync('./public/icon.svg');

const sizes = [
  { size: 180,  name: 'apple-touch-icon.png' },
  { size: 192,  name: 'icons/icon-192.png' },
  { size: 512,  name: 'icons/icon-512.png' },
  { size: 32,   name: 'favicon-32.png' },
];

for (const { size, name } of sizes) {
  await sharp(svg).resize(size, size).png().toFile(`./public/${name}`);
  console.log(`✓ public/${name}`);
}

console.log('Icons generated!');
