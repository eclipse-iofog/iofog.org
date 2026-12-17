// iofog.org: Eclipse ioFog website and community docs (W2 of the rebuild; decision
// 2026-12-17-iofog-org-site in Datasance/company-knowledge). The site keeps the ioFog brand;
// it does not use the Datasance design system.
import fs from 'fs';
import path from 'path';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { themes as prismThemes } from 'prism-react-renderer';

// The GitHub light theme with its five low-contrast token colours darkened to at least 4.5:1
// on the code background #f6f8fa (WCAG AA, W4.1 check). Same hues, same token mapping.
const AA_SWAPS: Record<string, string> = {
  '#999988': '#636c76',
  '#e3116c': '#c4105e',
  '#36acaa': '#167270',
  '#00a4db': '#00739c',
  '#d73a49': '#c42b3c',
};
const lightCodeTheme = {
  ...prismThemes.github,
  styles: prismThemes.github.styles.map((s) => ({
    ...s,
    style: { ...s.style, ...(s.style.color && AA_SWAPS[s.style.color] ? { color: AA_SWAPS[s.style.color] } : {}) },
  })),
};
import versions from './src/config/versions.json';
import fillVersions from './src/remark/fillVersions';

// OpenAPI specs the component import found (docs/reference/<component>/_import.json).
function apiSpecs() {
  const root = path.join(__dirname, 'docs', 'reference');
  if (!fs.existsSync(root)) return [];
  const specs: { id: string; spec: string; route: string }[] = [];
  for (const dir of fs.readdirSync(root)) {
    const file = path.join(root, dir, '_import.json');
    if (!fs.existsSync(file)) continue;
    const info = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const api of info.apis || []) specs.push({ id: info.component, spec: api.spec, route: api.href });
  }
  return specs;
}

const config: Config = {
  title: 'Eclipse ioFog',
  tagline: 'Deploy, connect and operate workloads at the edge from one control plane.',
  favicon: 'images/favicon-32x32.png',
  url: 'https://iofog.org',
  baseUrl: '/',
  trailingSlash: true,
  organizationName: 'eclipse-iofog',
  projectName: 'iofog.org',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',
  future: {
    v4: true,
    faster: true,
  },
  markdown: {
    preprocessor: fillVersions,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          // Imported reference pages are edited in their component repos, not here.
          // No "Edit this page" link: the Contributing page says where a fix goes (founder, 2026-12-17).
          showLastUpdateTime: false,
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
        sitemap: { lastmod: null, changefreq: null, priority: null, ignorePatterns: ['/docs/3.7/**', '/docs/3/**'] },
      } satisfies Preset.Options,
    ],
    [
      'redocusaurus',
      {
        specs: apiSpecs(),
        theme: { primaryColor: '#4668fd' },
      },
    ],
  ],
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: false,
        explicitSearchResultPath: true,
      },
    ],
  ],
  themeConfig: {
    image: 'images/logos/iofog.png',
    colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
    announcementBar: undefined,
    navbar: {
      title: '',
      logo: { alt: 'Eclipse ioFog', src: 'images/logos/iofog.svg', href: '/' },
      items: [
        { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs' },
        { to: '/releases/', label: 'Releases', position: 'left' },
        { to: '/community/', label: 'Community', position: 'left' },
        { type: 'html', position: 'right', value: `<span class="navbar-version">${versions.docsLabel}</span>` },
        { href: 'https://github.com/eclipse-iofog', position: 'right', className: 'header-github-link', 'aria-label': 'Eclipse ioFog on GitHub' },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Eclipse ioFog',
          items: [
            { label: 'Docs', to: '/docs/get-started/what-is-iofog/' },
            { label: 'Releases', to: '/releases/' },
            { label: 'Community', to: '/community/' },
            { label: 'Older docs', to: '/docs/older-releases/' },
          ],
        },
        {
          title: 'Get involved',
          items: [
            { label: 'GitHub', href: 'https://github.com/eclipse-iofog' },
            { label: 'Discussions', href: 'https://github.com/orgs/eclipse-iofog/discussions' },
            { label: 'Mailing list', href: 'https://accounts.eclipse.org/mailing-list/iofog-dev' },
            { label: 'Project page', href: 'https://projects.eclipse.org/projects/iot.iofog' },
          ],
        },
        {
          title: 'Eclipse Foundation',
          items: [
            { label: 'Eclipse Foundation', href: 'https://www.eclipse.org' },
            { label: 'Privacy policy', href: 'https://www.eclipse.org/legal/privacy/' },
            { label: 'Terms of use', href: 'https://www.eclipse.org/legal/terms-of-use/' },
            { label: 'Copyright agent', href: 'https://www.eclipse.org/legal/copyright/' },
            { label: 'Legal', href: 'https://www.eclipse.org/legal/' },
            { label: 'Report a vulnerability', href: 'https://www.eclipse.org/security/' },
          ],
        },
      ],
      copyright: `Eclipse ioFog, ioFog and Eclipse are trademarks of the Eclipse Foundation. Copyright © ${new Date().getFullYear()} Eclipse Foundation.`,
    },
    prism: {
      theme: lightCodeTheme,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'go'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
