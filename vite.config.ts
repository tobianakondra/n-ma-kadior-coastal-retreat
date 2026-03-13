import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import obfuscatorPlugin from "./vite-plugin-obfuscator";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(), 
    mode === "development" && componentTagger(),
    mode === "production" && obfuscatorPlugin(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Optimisations pour la production avec esbuild (plus rapide que terser)
    minify: 'esbuild',
    // Désactive les source maps en production
    sourcemap: false,
    // Optimise la taille des chunks
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'react-vendor';
            }
            if (id.includes('framer-motion') || id.includes('lucide-react')) {
              return 'ui-vendor';
            }
            return 'vendor';
          }
        },
      },
    },
    // Compression et optimisation
    chunkSizeWarningLimit: 1500, // Augmenté car obfuscation ajoute du code
    cssCodeSplit: true,
    // Configuration esbuild pour obfuscation légère
    target: 'esnext',
    cssMinify: true,
  },
  esbuild: {
    // Supprime console.log en production
    drop: mode === 'production' ? ['console', 'debugger'] : [],
    // Minification des noms
    minifyIdentifiers: true,
    minifySyntax: true,
    minifyWhitespace: true,
  },
}));
