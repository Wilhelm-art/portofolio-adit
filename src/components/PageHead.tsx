import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface PageHeadProps {
  title: string;
  description?: string;
}

const SITE_ORIGIN = 'https://www.portfolio-adit.web.id';

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function PageHead({ title, description }: PageHeadProps) {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
    const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
    const canonicalUrl = `${SITE_ORIGIN}${pathname}`;
    const idPath = isEnglish ? pathname.replace(/^\/en/, '') || '/' : pathname;
    const enPath = idPath === '/' ? '/en' : `/en${idPath}`;

    document.documentElement.lang = isEnglish ? 'en' : 'id';

    if (title) {
      document.title = title;
      setMetaContent('meta[name="title"]', title);
      setMetaContent('meta[property="og:title"]', title);
      setMetaContent('meta[name="twitter:title"]', title);
    }

    if (description) {
      setMetaContent('meta[name="description"]', description);
      setMetaContent('meta[property="og:description"]', description);
      setMetaContent('meta[name="twitter:description"]', description);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', canonicalUrl);
    }

    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:url"]', canonicalUrl);

    const altId = document.querySelector('link[rel="alternate"][hreflang="id"]');
    if (altId) altId.setAttribute('href', `${SITE_ORIGIN}${idPath}`);

    const altEn = document.querySelector('link[rel="alternate"][hreflang="en"]');
    if (altEn) altEn.setAttribute('href', `${SITE_ORIGIN}${enPath}`);

    const altDefault = document.querySelector('link[rel="alternate"][hreflang="x-default"]');
    if (altDefault) altDefault.setAttribute('href', `${SITE_ORIGIN}${idPath}`);
  }, [title, description, location.pathname]);

  return null;
}
