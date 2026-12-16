// Contact intent only. A click does not confirm a submitted lead.
document.addEventListener('click', event => {
  const link = event.target.closest('#contact a');
  if (!link || typeof window.gtag !== 'function') return;
  const method = link.protocol === 'mailto:' ? 'email' : 'linkedin';
  window.gtag('event', 'contact_click', { method, page_path: location.pathname });
});
