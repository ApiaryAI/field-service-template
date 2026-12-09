import { IS_TEMPLATE_DEMO } from '../lib/demo';
import { demoCopy } from '../content/demo';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '../components/blocks';
import { EmergencyBar } from '../components/Sections';
import { Header } from '../components/Header';
import { Tracking } from '../components/Tracking';
import { MIN_PUBLISHED, publishedCount } from '../lib/guides';
import { getMenus } from '../lib/menus';
import { on } from '../lib/sections';
import { motionBootScript } from '../lib/motion-boot';
import { site } from '../content/site';
import { businessStructuredData, IS_PRODUCTION_DEPLOYMENT, SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from '../lib/seo';
import '../content/theme.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: IS_PRODUCTION_DEPLOYMENT && site.googleVerification ? { google: site.googleVerification } : undefined,
  robots: { index: IS_PRODUCTION_DEPLOYMENT, follow: IS_PRODUCTION_DEPLOYMENT },
  title: {
    default: SITE_TITLE,
    template: `%s | ${site.name}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: site.name,
  openGraph: {
    type: 'website',
    locale: site.locale,
    siteName: site.name,
    title: site.openGraph.title,
    description: site.openGraph.description,
  },
  formatDetection: { telephone: !IS_TEMPLATE_DEMO, email: !IS_TEMPLATE_DEMO },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: 'light',
};

// The Guides link appears on the live site once MIN_PUBLISHED guides are published; always in dev.
const showGuides = on('guides') && (process.env.NODE_ENV !== 'production' || publishedCount() >= MIN_PUBLISHED);

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const menus = getMenus(showGuides);
  return (
    <html lang={site.language} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {!IS_TEMPLATE_DEMO && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessStructuredData).replace(/</g, '\\u003c') }} />}
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
        {site.fontPreload && <link rel="preload" href={site.fontPreload} as="font" type="font/woff2" crossOrigin="" />}
      </head>
      <body className={IS_TEMPLATE_DEMO ? 'hk-demo-site' : undefined}>
        {/* One slot either way, so switching the bar off leaves the page's element ids exactly as before. */}
        {on('emergency') ? <><a className="skip-link" href="#main">Skip to content</a><EmergencyBar /></> : <a className="skip-link" href="#main">Skip to content</a>}
        <Header menus={menus} />
        {IS_TEMPLATE_DEMO && <aside className="hk-demo-notice"><p className="container">{demoCopy.banner}</p></aside>}
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer menus={menus} />
        {IS_PRODUCTION_DEPLOYMENT && <Tracking production />}
      </body>
    </html>
  );
}
