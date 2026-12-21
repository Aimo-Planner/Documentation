import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Aimo Docs';
export const siteUrl = 'https://docs.getaimo.app';
export const mainSiteUrl = 'https://getaimo.app';
export const siteDescription =
  'Documentation for Aimo, the task manager for Android: how to use it, and how your data, privacy and permissions are handled.';

export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
