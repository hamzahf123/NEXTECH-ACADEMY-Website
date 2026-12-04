import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/* Jab custom domain live ho jaye to sirf ye ek line badlein. */
export const SITE_URL = 'https://nextech-academy-website.vercel.app';
export const OG_IMAGE = `${SITE_URL}/assets/img/og-nextech.jpg`;

function upsert(key, attr, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function Seo({ title, description, image = OG_IMAGE, type = 'website' }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!title) return;
    const url = SITE_URL + (pathname === '/' ? '/' : pathname);

    document.title = title;

    upsert('description', 'name', description);

    upsert('og:type', 'property', type);
    upsert('og:title', 'property', title);
    upsert('og:description', 'property', description);
    upsert('og:url', 'property', url);
    upsert('og:image', 'property', image);
    upsert('og:image:secure_url', 'property', image);

    upsert('twitter:card', 'name', 'summary_large_image');
    upsert('twitter:title', 'name', title);
    upsert('twitter:description', 'name', description);
    upsert('twitter:image', 'name', image);

    upsertLink('canonical', url);
  }, [title, description, image, type, pathname]);

  return null;
}
