import type { HomeLayoutProps } from 'fumadocs-ui/layouts/home';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import type { Locale } from './i18n';
import { localizedPath } from './i18n';
import { GITHUB_URL } from './site';

function DreamDynamicWorldTitle() {
  return (
    <span className="ddw-brand" aria-label="DreamDynamicWorld">
      DreamDynamicWorld
    </span>
  );
}

export function baseOptions(locale: Locale = 'zh'): BaseLayoutProps {
  return {
    nav: {
      title: <DreamDynamicWorldTitle />,
      url: localizedPath(locale, '/'),
    },
  };
}

/** Props for the home page's layout. */
export function homeOptions(locale: Locale): HomeLayoutProps {
  return {
    ...baseOptions(locale),
    githubUrl: GITHUB_URL,
    links: [
      { text: '文档', url: localizedPath(locale, '/docs'), active: 'nested-url' },
      { text: '天空', url: localizedPath(locale, '/docs/sky'), active: 'nested-url' },
      { text: '天气', url: localizedPath(locale, '/docs/weather'), active: 'nested-url' },
      { text: '风', url: localizedPath(locale, '/docs/wind'), active: 'nested-url' },
      { text: '控制台命令', url: localizedPath(locale, '/docs/tools/console'), active: 'nested-url' },
    ],
  };
}
