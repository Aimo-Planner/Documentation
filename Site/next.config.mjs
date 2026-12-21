import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  // Fully static site: `next build` writes plain files to `out/` for Cloudflare Pages.
  output: 'export',
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default withMDX(config);
