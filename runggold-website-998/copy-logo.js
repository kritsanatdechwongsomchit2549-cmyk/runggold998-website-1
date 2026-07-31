import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const sourceFile = path.resolve(__dirname, 'src/assets/images/new_rung_gold_logo_1780896908608.png');
const targetFavicon = path.resolve(__dirname, 'public/favicon.png');
const targetLogo = path.resolve(__dirname, 'public/logo.png');

console.log('--- Copying updated logo to favicon.png & logo.png ---');

if (fs.existsSync(sourceFile)) {
  fs.copyFileSync(sourceFile, targetFavicon);
  fs.copyFileSync(sourceFile, targetLogo);
  console.log(`Successfully replaced:
  - public/favicon.png
  - public/logo.png
  with source logo: ${sourceFile}`);
} else {
  console.error(`Error: Source logo file not found at ${sourceFile}`);
  process.exit(1);
}
