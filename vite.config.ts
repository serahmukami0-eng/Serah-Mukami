import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

function copyDirRecursive(src: string, dest: string) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

export default defineConfig(() => {
  const portfolioRoot = path.resolve(__dirname, 'portfolio');
  const distOutDir = path.resolve(__dirname, 'dist');

  return {
    root: portfolioRoot,
    publicDir: false as const,
    build: {
      outDir: distOutDir,
      emptyOutDir: true,
    },
    plugins: [
      {
        name: 'copy-portfolio-static-folders',
        closeBundle() {
          copyDirRecursive(path.join(portfolioRoot, 'cv'), path.join(distOutDir, 'cv'));
          copyDirRecursive(path.join(portfolioRoot, 'assets'), path.join(distOutDir, 'assets'));
          copyDirRecursive(path.join(portfolioRoot, 'images'), path.join(distOutDir, 'images'));
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
