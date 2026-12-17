import type { NextConfig } from 'next';

/**
 * GitHub Pages serves this repo at https://kremendev.github.io/ai-version/,
 * so every page and file needs the repo name in front of its path.
 */
const basePath = '/ai-version';

const nextConfig: NextConfig = {
   // Build plain HTML, CSS and JS into out/ (GitHub Pages can't run a server)
   output: 'export',
   basePath,
   // /bikes/ is saved as bikes/index.html, which GitHub Pages serves directly
   trailingSlash: true,
   images: {
      // The pictures are already resized and saved as AVIF/WebP
      unoptimized: true,
   },
   env: {
      // Lets components add the base path to links to files in public/
      NEXT_PUBLIC_BASE_PATH: basePath,
   },
};

export default nextConfig;
