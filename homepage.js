(() => {
  const demo = document.getElementById('product-demo');
  if (demo) {
    const scenes = [
      {
        phrase: 'Move products.',
        section: 'INVENTORY',
        heading: 'Know exactly what is in stock.',
        metrics: [['Products tracked', '328', 'across your catalog'], ['Low stock', '12', 'ready for review'], ['Locations', '4', 'in one view']],
        panel: ['PRODUCT ACTIVITY', 'Inventory at a glance', 'LIVE VIEW'],
        rows: [['Classic Rice 5kg', 'Ikeja · 112 units', 'In stock'], ['Sunflower Oil 1L', 'Ikeja · 24 units', 'Moving'], ['Bath Soap Pack', 'Ikeja · 8 units', 'Low stock']],
        side: ['LOW STOCK ALERT', 'Stay ahead of demand.', 'See the products that need attention before they become missed sales.', ['Stock levels', 'Movement history']],
        caption: 'One clear view of every product, movement and stock level.'
      },
      {
        phrase: 'Sell everywhere.',
        section: 'CONNECTED SALES',
        heading: 'Every sale connected to your inventory.',
        metrics: [['Sales today', '42', 'in this illustration'], ['Sales channels', '3', 'one product record'], ['Orders to fulfill', '8', 'ready to review']],
        panel: ['SALES ACTIVITY', 'Where customers are buying', 'TODAY'],
        rows: [['In-person sales', 'Counter · Ikeja', '18 sales'], ['Online Storefront', 'Connected catalog', '16 sales'], ['Sales Links', 'Shared checkout', '8 sales']],
        side: ['ONE INVENTORY', 'Sell in more places.', 'Keep product records and sales activity together as you reach more customers.', ['Counter', 'Online', 'Links']],
        caption: 'Reach customers through more channels without losing the connection.'
      },
      {
        phrase: 'Operate across locations.',
        section: 'BRANCH OPERATIONS',
        heading: 'See the whole business in one place.',
        metrics: [['Locations', '4', 'connected branches'], ['Team members', '12', 'working together'], ['Stock transfers', '18', 'tracked this week']],
        panel: ['LOCATION OVERVIEW', 'Stock across your branches', 'THIS WEEK'],
        rows: [['Ikeja', 'Main store · 1,240 units', 'Open'], ['Lekki', 'Branch · 860 units', 'Open'], ['Yaba', 'Branch · 540 units', 'Open']],
        side: ['STOCK TRANSFER', 'Ikeja to Lekki', 'Follow stock as it moves between locations and keep each branch in view.', ['20 units moved', 'Record saved']],
        caption: 'Keep people, locations and stock movements connected.'
      },
      {
        phrase: 'Want to work smarter.',
        section: 'BUSINESS INTELLIGENCE',
        heading: 'Ask better questions. See what matters.',
        metrics: [['Products to review', '12', 'low stock signals'], ['Sales this week', '+18%', 'illustrative trend'], ['Questions asked', '8', 'with AI Assistant']],
        panel: ['AI ASSISTANT', 'A question grounded in your records', 'INSIGHT'],
        rows: [['Which products are running low?', 'Question from Ada', 'Asked'], ['Bath Soap Pack', '8 units at Ikeja', 'Review'], ['Sunflower Oil 1L', '24 units at Ikeja', 'Watch']],
        side: ['CLEARER DECISIONS', 'Turn records into answers.', 'Find patterns in sales and stock so you know where to focus next.', ['Reports', 'AI Assistant']],
        caption: 'Use your business records to spot what needs attention.'
      },
      {
        phrase: 'Never stop growing.',
        section: 'INVENIE APP STORE',
        heading: 'Add tools as your business grows.',
        metrics: [['Product records', '1', 'connected foundation'], ['Ways to sell', '3', 'shown here'], ['Locations', '4', 'in this example']],
        panel: ['EXPLORE TOOLS', 'Built to grow with you', 'APP STORE'],
        rows: [['Website Widgets', 'Show products on your site', 'Explore'], ['Online Storefront', 'Give customers a place to shop', 'Explore'], ['Sales Links', 'Share a checkout link', 'Explore']],
        side: ['WHAT COMES NEXT', 'Build on what you have.', 'Bring new tools into the same connected business platform.', ['Sell', 'Manage', 'Understand']],
        caption: 'Start with your business today. Add more as you grow.'
      }
    ];
    const finalLine = "you're becoming.";
    const fixed = document.getElementById('hero-fixed');
    const phrase = document.getElementById('hero-phrase');
    const announcement = document.getElementById('demo-announcement');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const metricNodes = [1, 2, 3].map(number => [
      document.getElementById('demo-metric-label-' + number),
      document.getElementById('demo-metric-value-' + number),
      document.getElementById('demo-metric-detail-' + number)
    ]);
    let index = 0;
    let timer;
    let transitionTimer;
    let manual = false;
    let paused = false;

    const fillList = (container, items, type) => {
      container.replaceChildren();
      items.forEach(item => {
        if (type === 'pill') {
          const pill = document.createElement('span');
          pill.textContent = item;
          container.append(pill);
          return;
        }
        const row = document.createElement('div');
        row.className = 'demo-row';
        const copy = document.createElement('span');
        copy.className = 'demo-row-copy';
        const name = document.createElement('strong');
        name.textContent = item[0];
        const detail = document.createElement('small');
        detail.textContent = item[1];
        copy.append(name, detail);
        const value = document.createElement('span');
        value.className = 'demo-row-value';
        value.textContent = item[2];
        row.append(copy, value);
        container.append(row);
      });
    };

    const render = (announce = false) => {
      const final = index === scenes.length;
      const scene = scenes[final ? scenes.length - 1 : index];
      demo.closest('.hero-stage').querySelectorAll('.hero-scene-photo').forEach((photo, number) => {
        photo.classList.toggle('is-active', number === (final ? scenes.length - 1 : index));
      });
      fixed.textContent = 'Built for businesses that';
      phrase.textContent = final ? finalLine : scene.phrase;
      document.getElementById('demo-section').textContent = final ? 'ONE CONNECTED PLATFORM' : scene.section;
      document.getElementById('demo-heading').textContent = final ? 'Built for what comes next.' : scene.heading;
      demo.querySelectorAll('.demo-sidebar span').forEach((item, number) => {
        item.classList.toggle('side-active', number === (final ? scenes.length - 1 : index));
      });
      scene.metrics.forEach((metric, number) => metric.forEach((value, part) => {
        metricNodes[number][part].textContent = value;
      }));
      ['demo-panel-kicker', 'demo-panel-title', 'demo-panel-marker'].forEach((id, number) => {
        document.getElementById(id).textContent = scene.panel[number];
      });
      ['demo-side-kicker', 'demo-side-title', 'demo-side-copy'].forEach((id, number) => {
        document.getElementById(id).textContent = scene.side[number];
      });
      fillList(document.getElementById('demo-list'), scene.rows, 'row');
      fillList(document.getElementById('demo-side-pills'), scene.side[3], 'pill');
      document.getElementById('demo-caption-kicker').textContent = final ? 'INVENIE / THE CONNECTED PLATFORM' : String(index + 1).padStart(2, '0') + ' / ' + scene.section;
      document.getElementById('demo-description').textContent = final ? 'One platform for the business you are becoming.' : scene.caption;
      document.getElementById('demo-count').textContent = final ? '05 / 05' : String(index + 1).padStart(2, '0') + ' / 05';
      document.getElementById('demo-progress-bar').style.width = (final ? 100 : (index + 1) * 20) + '%';
      if (announce) announcement.textContent = final ? "Built for businesses that you're becoming." : scene.phrase + ' ' + scene.caption;
    };

    const stop = () => {
      clearTimeout(timer);
      timer = undefined;
    };
    const schedule = () => {
      stop();
      if (!manual && !paused && !document.hidden && !reducedMotion.matches && index < scenes.length) {
        timer = setTimeout(() => changeTo(index + 1), 3600);
      }
    };
    const changeTo = (next, announce = false) => {
      stop();
      clearTimeout(transitionTimer);
      index = next;
      if (reducedMotion.matches) {
        render(announce);
        return;
      }
      phrase.dataset.phase = 'exit';
      demo.classList.add('is-changing');
      transitionTimer = setTimeout(() => {
        phrase.dataset.phase = 'enter';
        render(announce);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          phrase.dataset.phase = 'idle';
          demo.classList.remove('is-changing');
          schedule();
        }));
      }, 380);
    };
    const navigate = direction => {
      manual = true;
      changeTo((index + direction + scenes.length + 1) % (scenes.length + 1), true);
    };

    document.getElementById('demo-previous').addEventListener('click', () => navigate(-1));
    document.getElementById('demo-next').addEventListener('click', () => navigate(1));
    demo.addEventListener('pointerenter', () => { paused = true; stop(); });
    demo.addEventListener('pointerleave', () => { paused = false; schedule(); });
    demo.addEventListener('focusin', () => { paused = true; stop(); });
    demo.addEventListener('focusout', event => {
      if (!demo.contains(event.relatedTarget)) { paused = false; schedule(); }
    });
    document.addEventListener('visibilitychange', schedule);
    reducedMotion.addEventListener?.('change', () => {
      clearTimeout(transitionTimer);
      phrase.dataset.phase = 'idle';
      demo.classList.remove('is-changing');
      if (reducedMotion.matches) { index = scenes.length; render(); stop(); }
      else schedule();
    });
    if (reducedMotion.matches) index = scenes.length;
    render();
    schedule();
  }
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    reveals.forEach(element => observer.observe(element));
  } else reveals.forEach(element => element.classList.add('in-view'));
  const intelligenceBoard = document.querySelector('.intelligence-board');
  if (intelligenceBoard && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const counters = [...intelligenceBoard.querySelectorAll('[data-insight-counter]')];
    const counterObserver = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      counterObserver.disconnect();
      const start = performance.now();
      const duration = 1100;
      const animate = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counters.forEach(counter => {
          const unit = counter.dataset.unit;
          const decimals = unit === 'm' ? 2 : 0;
          const value = Number(counter.dataset.insightCounter) * eased;
          counter.textContent = '₦' + value.toLocaleString('en-NG', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
          }) + unit;
        });
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, { threshold: .2 });
    counterObserver.observe(intelligenceBoard);
  }
  const contactForm = document.querySelector('[data-landingsite-contact-form]');
  if (contactForm) {
    const status = document.getElementById('contact-status');
    contactForm.addEventListener('submit', async event => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const button = contactForm.querySelector('button[type="submit"]');
      const fields = new FormData(contactForm);
      button.disabled = true;
      status.textContent = 'Sending your message…';
      try {
        const response = await fetch(window.LANDING_SITE_CONTACT_US_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ siteId: window.LANDING_SITE_ID, name: fields.get('name'), email: fields.get('email'), message: fields.get('message') })
        });
        if (!response.ok) throw new Error(`Contact request failed: ${response.status}`);
        status.textContent = 'Thanks. Your message has been sent.';
        contactForm.reset();
      } catch {
        status.textContent = 'Your message could not be sent. Please try again later.';
      } finally {
        button.disabled = false;
      }
    });
  }
})();
