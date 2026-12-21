import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { IconGlobe } from '@/components/icons';
import { Logo } from '@/components/logo';
import { docsRoute, mainSiteUrl } from './shared';

/** Shared navigation for the Home page and 404 page. */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Logo />,
      url: '/',
      transparentMode: 'top',
    },
    links: [
      { text: 'Guide', url: docsRoute, active: 'url' },
      { text: 'Privacy', url: `${docsRoute}/privacy-and-permissions`, active: 'nested-url' },
      { text: 'Security', url: `${docsRoute}/security`, active: 'nested-url' },
      { text: 'Legal', url: `${docsRoute}/legal/privacy-policy`, active: 'nested-url' },
      { text: 'getaimo.app', url: mainSiteUrl, external: true, on: 'nav' },
    ],
  };
}

/** Minimal navigation for the Spacious docs layout: section switching lives in the sidebar dropdown, icon links live in the top-right panel header. */
export function docsLayoutOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Logo />,
      url: '/',
    },
    links: [
      {
        type: 'icon',
        label: 'Aimo website',
        text: 'getaimo.app',
        icon: <IconGlobe />,
        url: mainSiteUrl,
        external: true,
      },
    ],
  };
}
