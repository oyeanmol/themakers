import fs from 'fs';
import path from 'path';

console.log('\n==================================================');
console.log('  THEMAKERS ASSET AUDIT: EXTERNAL DOMAIN CHECK  ');
console.log('==================================================\n');

const SRC_DIR = path.join(process.cwd(), 'src');
const FORBIDDEN_PATTERNS = ['beew.studio', 'framerusercontent.com', 'beew-analysis'];
const violations = [];

function checkDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      checkDirectory(fullPath);
    } else if (/\.(tsx?|jsx?|css|html)$/.test(file)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      for (const pattern of FORBIDDEN_PATTERNS) {
        if (content.includes(pattern)) {
          violations.push({ file: path.relative(process.cwd(), fullPath), pattern });
        }
      }
    }
  }
}

if (fs.existsSync(SRC_DIR)) {
  checkDirectory(SRC_DIR);
}

if (violations.length > 0) {
  console.error('\x1b[31m%s\x1b[0m', '❌ AUDIT FAILED: Shipped code references forbidden external reference domains:');
  violations.forEach(v => console.error(`   - ${v.file} (found "${v.pattern}")`));
  console.log('==================================================\n');
  process.exit(1);
} else {
  console.log('\x1b[32m%s\x1b[0m', '✅ SUCCESS: 0 external reference domain links found in shipped code.\n');
  process.exit(0);
}
