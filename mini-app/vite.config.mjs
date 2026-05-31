import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';

function subresourceIntegrity() {
  return {
    name: 'phantom-sri',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const hashes = new Map();
      for (const [name, asset] of Object.entries(bundle)) {
        if (asset.type !== 'asset' && asset.type !== 'chunk') continue;
        const source = asset.type === 'asset' ? asset.source : asset.code;
        const buf = typeof source === 'string' ? Buffer.from(source) : Buffer.from(source);
        const digest = createHash('sha384').update(buf).digest('base64');
        hashes.set(name, `sha384-${digest}`);
      }

      const indexEntry = bundle['index.html'];
      if (!indexEntry || indexEntry.type !== 'asset') return;
      let html = indexEntry.source.toString();

      html = html.replace(
        /<(script|link)\b([^>]*?)(src|href)="\/([^"]+)"([^>]*)>/g,
        (full, tag, before, attr, urlPath, after) => {
          if (/\binteg(rity)?\s*=/.test(before + after)) return full;
          const hash = hashes.get(urlPath);
          if (!hash) return full;
          const crossorigin = /\bcrossorigin\b/i.test(before + after) ? '' : ' crossorigin="anonymous"';
          const extra = ` integrity="${hash}"${crossorigin}`;
          return `<${tag}${before}${attr}="/${urlPath}"${after}${extra}>`;
        }
      );

      indexEntry.source = html;
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), subresourceIntegrity()],
  esbuild: {
    drop: mode === 'production' ? ['console', 'debugger'] : [],
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3001',
      '/ws': { target: 'ws://localhost:3001', ws: true },
    },
  },
}));
