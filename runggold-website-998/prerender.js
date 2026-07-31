import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const toAbsolute = (p) => path.resolve(__dirname, p);

async function run() {
  console.log('--- Starting Pre-rendering (SSG) process ---');

  // Read index.html created by the client build
  const templatePath = toAbsolute('dist/index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Client build template not found at: ${templatePath}. Please run client build first!`);
  }
  const template = fs.readFileSync(templatePath, 'utf-8');

  // Dynamically import the compiled SSR entry-server bundle
  const bundlePath = toAbsolute('dist-ssr/entry-server.js');
  console.log(`Loading SSR bundle from: ${bundlePath}`);
  const { render } = await import(bundlePath);

  // Define routes requested by the user:
  const routesToPrerender = ['/', '/contact', '/services'];

  // Exact Title and Description from index.html to perform easy, bulletproof replacements
  const ORIGINAL_TITLE = 'รุ้งโกลด์ - รับซื้อทอง หลอมทอง เช็คเปอร์เซ็นต์ทอง ดอนหัวฬ่อ อมตะนคร ชลบุรี | ได้ราคาสูง จ่ายสดทันที';
  const ORIGINAL_DESC = 'รุ้งโกลด์ ศูนย์รับซื้อทองคำทุกชนิด หลอมทอง เช็คเปอร์เซ็นต์ทองด้วยเครื่องมือทันสมัย ให้ราคาสูง ยุติธรรม ประสบการณ์กว่า 25 ปี ย่านดอนหัวฬ่อ อมตะนคร ชลบุรี';

  for (const url of routesToPrerender) {
    console.log(`Rendering route: ${url}`);
    
    // Perform server rendering to string
    const appHtml = render(url);

    // Replace the <!--app-html--> placeholder
    let html = template.replace('<!--app-html-->', appHtml);

    // Apply custom SEO titles & descriptions for Line, Facebook, Google crawling
    if (url === '/contact') {
      html = html
        .replaceAll(ORIGINAL_TITLE, 'ติดต่อเรา - รุ้งโกลด์ | ร้านหลอมทองและรับซื้อทอง ดอนหัวฬ่อ ชลบุรี')
        .replaceAll(ORIGINAL_DESC, 'ติดต่อ รุ้งโกลด์ ร้านหลอมทองและรับซื้อทองเค ทองแท่ง ดอนหัวฬ่อ อมตะนคร ชลบุรี ประเมินราคาฟรี โทร 092-874-9556');
    } else if (url === '/services') {
      html = html
        .replaceAll(ORIGINAL_TITLE, 'บริการรับหลอมทองและเช็คเปอร์เซ็นต์ทอง - รุ้งโกลด์ ชลบุรี')
        .replaceAll(ORIGINAL_DESC, 'บริการของรุ้งโกลด์: รับซื้อทองคำทุกชนิด หลอมทองด้วยมาตรฐาน เช็คเปอร์เซ็นต์ทองอย่างแม่นยำด้วยเครื่อง X-Ray จากตระกูลชั้นนำของโลก');
    }

    // Output paths:
    // / -> dist/index.html
    // /contact -> dist/contact/index.html
    // /services -> dist/services/index.html
    if (url === '/') {
      const targetPath = toAbsolute('dist/index.html');
      fs.writeFileSync(targetPath, html, 'utf-8');
      console.log(`Successfully pre-rendered '/' to: ${targetPath}`);
    } else {
      const outDir = toAbsolute(`dist${url}`);
      if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
      }
      const targetPath = path.join(outDir, 'index.html');
      fs.writeFileSync(targetPath, html, 'utf-8');
      console.log(`Successfully pre-rendered '${url}' to: ${targetPath}`);
    }
  }

  // Clean up the temporary dist-ssr directory
  try {
    fs.rmSync(toAbsolute('dist-ssr'), { recursive: true, force: true });
    console.log('Cleaned up temporary SSR build directory "dist-ssr" successfully.');
  } catch (e) {
    console.warn('Warning: Could not remove temporary dist-ssr folder:', e);
  }

  console.log('--- Pre-rendering SSG build completed successfully! ---');
}

run().catch((err) => {
  console.error('Error during pre-rendering build:', err);
  process.exit(1);
});
