import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Converts Vite's module script tag to a classic deferred script tag
 * so Adobe Photoshop UXP WebView loads the single IIFE bundle cleanly.
 */
function uxpHtmlCompatPlugin() {
  return {
    name: 'uxp-html-compat',
    enforce: 'post',
    transformIndexHtml(html) {
      return html
        .replace(
          /<script\s+type="module"\s+crossorigin\s+src="([^"]+)"><\/script>/g,
          '<script defer src="$1"></script>'
        )
        .replace(/\s+crossorigin(?=[\s>])/g, '');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), uxpHtmlCompatPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 100000,
    rollupOptions: {
      external: ['photoshop', 'uxp'],
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]',
      },
    },
  },
});
