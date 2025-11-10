import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const aiStudioCompatPlugin = () => {
  return {
    name: 'vite-plugin-aistudio-compat',
    enforce: 'pre' as const,
    transformIndexHtml(html: string) {
      // This transform function runs only during the 'vite build' process.
      // It takes the original index.html and modifies it for production deployment.
      
      // 1. Remove the Tailwind CDN script, as styles will be bundled.
      let result = html.replace(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>\s*/, '');
      
      // 2. Remove the inline tailwind.config script.
      result = result.replace(/<script>\s*tailwind\.config = {[\s\S]*?<\/script>\s*/s, '');
      
      // 3. Remove the inline <style> tag for tailwind directives.
      result = result.replace(/<style type="text\/tailwindcss">[\s\S]*?<\/style>\s*/s, '');
      
      // 4. Remove the importmap, as Vite handles dependency bundling.
      result = result.replace(/<script type="importmap">[\s\S]*?<\/script>\s*/s, '');
      
      // 5. Change the module script to point to our new build entry point.
      result = result.replace(
        '<script type="module" src="/index.tsx"></script>',
        '<script type="module" src="/src/main.tsx"></script>'
      );
      
      return result;
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), aiStudioCompatPlugin()],
  // Use relative paths for assets to support GitHub Pages deployment under a subpath.
  base: './', 
});
