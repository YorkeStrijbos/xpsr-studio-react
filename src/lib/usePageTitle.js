import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { META } from '../content/home.js';
import { OG_IMAGE, SITE_URL } from '../config/site.js';

const BASE = 'XPSR Studio';

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

/**
 * Titel, meta-description, canonical en Open Graph per pagina.
 * title: korte titel ("Over ons" wordt "Over ons | XPSR Studio"); fullTitle: de titel precies zoals hij moet staan.
 * Zonder titel: de standaard van de homepage. image: pad onder public/ of een eigen URL.
 */
export function usePageTitle(title, description = META.description, { fullTitle, image = OG_IMAGE, noindex = false } = {}) {
  const { pathname } = useLocation();
  useEffect(() => {
    const t = fullTitle ?? (title ? `${title} | ${BASE}` : META.title);
    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;
    const img = image.startsWith('http') ? image : `${SITE_URL}${image}`;
    document.title = t;
    setMeta('name', 'description', description);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
    setMeta('property', 'og:title', t);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', img);
    setMeta('name', 'twitter:card', 'summary_large_image');
    // noindex: bijvoorbeeld cases met tijdelijk beeld of tekst.
    let robots = document.head.querySelector('meta[name="robots"][data-page]');
    if (noindex) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.name = 'robots';
        robots.dataset.page = '';
        document.head.appendChild(robots);
      }
      robots.content = 'noindex, nofollow';
    } else robots?.remove();
  }, [title, description, fullTitle, image, pathname, noindex]);
}
