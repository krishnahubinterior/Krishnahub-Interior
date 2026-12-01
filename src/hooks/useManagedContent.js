import { useEffect, useState } from 'react';
import { photos } from '../data.js';

function normalize(kind, item) {
  if (kind === 'services') {
    return { slug: item.slug, name: item.title, category: item.category || 'Design', image: item.imageUrl || photos.details, description: item.description || '' };
  }
  if (kind === 'projects') {
    return {
      ...item,
      slug: item.slug,
      image: item.imageUrl || photos.living,
      location: item.location || 'Details to be confirmed',
      type: item.propertyType || 'Interior project',
      style: item.designStyle || 'Design concept',
      scope: item.scope || item.description || 'Project scope to be confirmed',
    };
  }
  return {
    ...item,
    slug: item.slug,
    name: item.title,
    image: item.imageUrl || photos.journal,
    date: item.date || 'Design journal',
    excerpt: item.description || '',
  };
}

export function useManagedContent(kind, fallback) {
  const [items, setItems] = useState(fallback);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/content/${kind}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Content request failed (${response.status}).`);
        return response.json();
      })
      .then((result) => {
        setItems(result.map((item) => normalize(kind, item)));
      })
      .catch((error) => {
        if (error.name !== 'AbortError') console.warn(`Using preview ${kind}; live content could not be loaded.`, error.message);
      });
    return () => controller.abort();
  }, [kind]);

  return items;
}

export function contentSlug(title) {
  return title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
