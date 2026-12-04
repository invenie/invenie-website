(function () {
  const root = document.getElementById('site-header');
  if (!root) return;
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const home = page === 'index.html';
  const resources = ['blog.html', 'article.html', 'faqs.html'].includes(page);
  const contact = home ? '#sm5exha' : 'index.html#sm5exha';
  const active = (pages) => pages.includes(page) ? ' aria-current="page"' : '';
  const chevron = '<svg class="header-chevron" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="m3.5 5.25 3.5 3.5 3.5-3.5"/></svg>';
  root.innerHTML = `
    <header class="site-header">
      <nav class="header-inner" aria-label="Main navigation">
        <a class="header-logo" href="index.html" aria-label="Invenie home"><img src="public/logos/White_Primary_logo_invenie.png" alt="Invenie"></a>
        <button class="header-toggle" id="mobile-menu-button" type="button" aria-controls="navigation-menu" aria-expanded="false" aria-label="Open navigation"><span></span><span></span><span></span></button>
        <div class="header-menu" id="navigation-menu">
          <div class="header-menu-main">
            <div class="header-dropdown">
              <button type="button" class="header-drop-button" aria-controls="features-menu" aria-expanded="false"${active(['solutions.html'])}>Features ${chevron}</button>
              <div class="header-drop-panel" id="features-menu">
                <div><small>SELL</small><a href="${home ? '#sales' : 'index.html#sales'}">Sales & POS<span>Record every sale</span></a><a href="${home ? '#channels' : 'index.html#channels'}">Online Storefront<span>Give customers a place to shop</span></a><a href="${home ? '#channels' : 'index.html#channels'}">Sales Links<span>Share a checkout link</span></a><a href="${home ? '#channels' : 'index.html#channels'}">Website Widgets<span>Embed products on your website</span></a><a href="${home ? '#channels' : 'index.html#channels'}">WhatsApp Catalog<span>Coming to Invenie</span></a></div>
                <div><small>MANAGE</small><a href="${home ? '#inventory' : 'index.html#inventory'}">Inventory<span>Know what is in stock</span></a><a href="${home ? '#operations' : 'index.html#operations'}">Branches & staff<span>Keep operations visible</span></a><small>UNDERSTAND</small><a href="${home ? '#insights' : 'index.html#insights'}">Reports & AI Assistant<span>Get answers from your records</span></a><a href="${home ? '#automation' : 'index.html#automation'}">AI Agents<span>Coming to Invenie</span></a><a href="${home ? '#app-store' : 'index.html#app-store'}">App Store<span>Add capabilities as you grow</span></a></div>
              </div>
            </div>
            <a href="${home ? '#who-its-for' : 'index.html#who-its-for'}">Who it's for</a>
            <a href="pricing.html"${active(['pricing.html'])}>Pricing</a>
            <div class="header-dropdown compact"><button type="button" class="header-drop-button" aria-controls="resources-menu" aria-expanded="false"${resources ? ' aria-current="page"' : ''}>Resources ${chevron}</button><div class="header-drop-panel" id="resources-menu"><a href="blog.html">Blog</a><a href="faqs.html">FAQs</a><a href="about.html">About Invenie</a><a href="${contact}">Contact</a></div></div>
          </div>
          <div class="header-actions"><a class="header-login" href="https://app.invenie.com">Log in</a><a class="header-demo" href="https://calendly.com/adepelumi/60min">Book a Demo</a><a class="header-cta" href="https://app.invenie.com/create-account">Start free</a></div>
        </div>
      </nav>
    </header>`;
  const menu = root.querySelector('#navigation-menu');
  const toggle = root.querySelector('#mobile-menu-button');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menu.classList.toggle('is-open', open);
  });
  root.querySelectorAll('.header-drop-button').forEach(button => {
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      root.querySelectorAll('.header-drop-button').forEach(other => other.setAttribute('aria-expanded', 'false'));
      button.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', event => {
    if (!root.contains(event.target)) root.querySelectorAll('.header-drop-button').forEach(button => button.setAttribute('aria-expanded', 'false'));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      root.querySelectorAll('.header-drop-button').forEach(button => button.setAttribute('aria-expanded', 'false'));
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
    }
  });
})();
