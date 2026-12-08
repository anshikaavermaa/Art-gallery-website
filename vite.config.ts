import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const staticDirs = ['pages', 'css', 'js', 'assets'];

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-pure-static-site',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) return;
          for (const dir of staticDirs) {
            const srcDir = path.resolve(__dirname, dir);
            const destDir = path.resolve(distDir, dir);
            if (fs.existsSync(srcDir)) {
              fs.cpSync(srcDir, destDir, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
