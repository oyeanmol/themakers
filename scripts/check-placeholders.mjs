import fs from 'fs';
import path from 'path';

console.log('\n==================================================');
console.log('  THEMAKERS PRE-LAUNCH PLACEHOLDER AUDIT CHECK  ');
console.log('==================================================\n');

const CONTENT_DIR = path.join(process.cwd(), 'src', 'content');
const placeholderFiles = [];

if (fs.existsSync(CONTENT_DIR)) {
  const files = fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.ts'));

  for (const file of files) {
    const content = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
    if (content.includes('isPlaceholder: true') || content.includes('TODO: Update before launch')) {
      placeholderFiles.push(file);
    }
  }
}

if (placeholderFiles.length > 0) {
  console.warn('\x1b[33m%s\x1b[0m', '⚠️  WARNING: PLACEHOLDER OR TODO CONTENT DETECTED IN THE FOLLOWING FILES:');
  placeholderFiles.forEach(f => console.warn(`   - src/content/${f}`));
  console.warn('\n\x1b[31m%s\x1b[0m', '❌ Pre-launch placeholder check failed! Replace all sample data before production deployment.');
  console.log('==================================================\n');
  process.exit(1);
} else {
  console.log('\x1b[32m%s\x1b[0m', '✅ SUCCESS: All content is production-ready! Zero placeholder badges remaining.\n');
  process.exit(0);
}
