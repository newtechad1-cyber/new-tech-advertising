// A missing resource must stay a missing resource when the prerenderer captures it.
export function installNotFoundMetadata(doc) {
  const previousTitle = doc.title;
  const title = 'Page Not Found | New Tech Advertising';
  const records = [
    ['robots', 'noindex, nofollow'],
    ['prerender-status-code', '404'],
  ].map(([name, value]) => {
    const existing = doc.querySelector('meta[name="' + name + '"]');
    const node = existing || doc.createElement('meta');
    const previous = existing?.getAttribute('content');
    node.setAttribute('name', name);
    node.setAttribute('content', value);
    if (!existing) doc.head.appendChild(node);
    return { name, node, existing, previous, value };
  });
  doc.title = title;

  return () => {
    for (const { name, node, existing, previous, value } of records) {
      // A newly mounted public page may already have replaced this metadata.
      if (node.getAttribute('content') !== value) continue;
      if (name === 'prerender-status-code' && previous === '404') {
        node.remove();
      } else if (existing) {
        if (previous == null) node.removeAttribute('content');
        else node.setAttribute('content', previous);
      } else node.remove();
    }
    if (doc.title === title) doc.title = previousTitle;
  };
}
