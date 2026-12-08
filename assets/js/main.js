/**
 * Xporus International — UI/UX Pro Max Frontend Interactive Controller
 * Connects with XporusStore to render CMS data and execute Pro Max interactions:
 * - Sticky Glassmorphic Navbar with Scroll-Spy Active Section Highlighting
 * - Dynamic Hero & Animated 4 Impact Metrics Counter (IntersectionObserver)
 * - 6 Core Services Grid (01-06 Indexed Cards + Deliverable Chips + Case Study Modal)
 * - Medoc Sourcing Style 3D Flip-Box Product Categories + Live Instant Search + Filter Pills
 * - 4 Co-Founders Leadership Team Grid
 * - Verified Client Testimonials Carousel Slider (Keyboard + Touch + Dots)
 * - Quote Request Modal & Contact Form -> Saves directly to Admin CRM
 */

document.addEventListener('DOMContentLoaded', () => {
  let cmsData = window.XporusStore.getData();
  const defaultCatFilter =
    document.getElementById('categories-grid')?.getAttribute('data-default-filter') || 'featured';
  let currentCategoryFilter = defaultCatFilter;
  let currentCategorySearch = '';
  let currentProductFilter = 'all';
  let currentProductSearch = '';
  let currentTestimonialSlide = 0;
  let currentWorkSlide = 0;
  let workCarouselTimer = null;
  let metricsAnimated = false;

  const OUR_WORK_GALLERY = [
    {
      image: 'assets/images/work/work-09-parquet-table-measurement.webp',
      badge: 'Stage 02 • Inline QA Check',
      title: 'Parquet Tabletop Dimensional Audit',
      caption: 'On-ground precision measurement against approved buyer ORDER FILE tolerances on the Jodhpur factory floor.'
    },
    {
      image: 'assets/images/work/work-07-carton-packaging-audit.webp',
      badge: 'Stage 03 • Pre-Shipment QA',
      title: 'Master Carton & Transit Packaging Test',
      caption: 'Verifying export carton dimensions, corrugated ply strength, and barcode labeling before container stuffing.'
    },
    {
      image: 'assets/images/work/work-12-container-loading-supervision.webp',
      badge: 'Logistics • Door-to-Door',
      title: '40ft Container Loading Supervision',
      caption: 'On-site supervision inside 40HQ containers ensuring moisture-free floor-to-ceiling carton stacking.'
    },
    {
      image: 'assets/images/work/work-05-european-buyer-visit.webp',
      badge: 'Clientele • Factory Tour',
      title: 'European Buyer On-Site Sample Sign-Off',
      caption: 'Hosting international retail buyers at our manufacturing clusters for final collection approval.'
    },
    {
      image: 'assets/images/work/work-08-dining-table-team-qa.webp',
      badge: 'Team QA • Batch Inspection',
      title: '4-Member Technical QA Team Inspection',
      caption: 'Simultaneous surface, joinery, and diameter verification across batch production runs.'
    },
    {
      image: 'assets/images/work/work-13-raw-wood-stage-check.webp',
      badge: 'Stage 01 • Pre-Production',
      title: 'White-Wood & Raw Timber Verification',
      caption: 'Inspecting kiln-dried raw wood construction and joinery accuracy prior to staining and lacquering.'
    },
    {
      image: 'assets/images/work/work-04-sideboard-warehouse.webp',
      badge: 'Merchandising • Production',
      title: 'Solid Wood & Iron Sideboard Line Audit',
      caption: 'Checking sliding hardware alignment, matte lacquer finish consistency, and internal shelving.'
    },
    {
      image: 'assets/images/work/work-14-resin-table-sampling.webp',
      badge: 'Consultancy • Sampling',
      title: 'Custom Resin & Wood Prototype Testing',
      caption: 'Recording custom sample dimensions and material specifications during new product development.'
    },
    {
      image: 'assets/images/work/work-06-cabinet-tape-check.webp',
      badge: 'Inline QA • Hardware Check',
      title: 'Cabinet Frame & Iron Track Inspection',
      caption: 'Hands-on verification of structural squareness and iron sliding-door clearance on the production floor.'
    },
    {
      image: 'assets/images/work/work-10-factory-batch-inspection.webp',
      badge: 'Scale • 50+ Factories',
      title: 'High-Volume Dining Collection QA Run',
      caption: 'Managing multi-container production batches with dedicated on-ground quality engineers.'
    },
    {
      image: 'assets/images/work/work-03-ihgf-delhi-fair.webp',
      badge: 'Global Trade • EPCH Fair',
      title: 'IHGF Delhi Export Fair Representation',
      caption: 'Showcasing seasonal Indian handcrafted furniture, lighting, and home décor trends to global buyers.'
    }
  ];

  // Initialize All Sections & Interactions
  renderAllSections();
  initNavbarAndScrollSpy();
  initCategorySearchAndFilters();
  initAllProductsSearchAndFilters();
  initModalsAndForms();
  initMetricsCounterObserver();

  // Listen for real-time updates from Admin Panel across tabs
  window.addEventListener('storage', (e) => {
    if (e.key === 'xporus_international_cms_v2') {
      cmsData = window.XporusStore.getData();
      renderAllSections();
    }
  });

  window.addEventListener('xporus-cms-updated', () => {
    cmsData = window.XporusStore.getData();
    renderAllSections();
  });

  function renderAllSections() {
    renderHeroAndSettings();
    renderMetricsBar();
    renderServicesGrid();
    renderServicesPageList();
    renderFooterServicesLinks();
    renderProductCategories();
    renderOurWorkCarousel();
    renderAllProductsCatalog();
    renderLeadershipTeam();
    renderTestimonialsCarousel();
    populateInquiryCategoryDropdowns();
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /* ==========================================================================
     1. Render Hero & Global Contact Settings
     ========================================================================== */
  function renderHeroAndSettings() {
    const s = cmsData.settings;
    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el && text) el.textContent = text;
    };

    setEl('hero-badge-text', s.heroBadge);
    const heroHeadlineEl = document.getElementById('hero-headline-text');
    if (heroHeadlineEl && s.heroHeadline) {
      if (s.heroHeadline.includes('Sourcing From India')) {
        heroHeadlineEl.innerHTML = escapeHtml(s.heroHeadline).replace(
          'Sourcing From India',
          '<span class="heading-accent">Sourcing From India</span>'
        );
      } else {
        heroHeadlineEl.textContent = s.heroHeadline;
      }
    }
    setEl('hero-subtext-text', s.heroSubtext);
    setEl('hero-primary-cta-text', s.heroPrimaryCta);
    setEl('hero-secondary-cta-text', s.heroSecondaryCta);

    setEl('contact-address-text', s.address);
    setEl('contact-phone-text', s.phone);
    setEl('contact-email-text', s.email);
    setEl('footer-address-text', s.address);
    setEl('footer-phone-text', s.phone);
    setEl('footer-email-text', s.email);
  }

  /* ==========================================================================
     2. Render Floating Metrics Bar + Animated Count-Up (UI/UX Pro Max)
     ========================================================================== */
  function renderMetricsBar() {
    const container = document.getElementById('metrics-grid');
    if (!container) return;

    container.innerHTML = cmsData.metrics
      .map(
        (m, idx) => `
      <div class="metric-item px-6 py-4 text-center ${
        idx < cmsData.metrics.length - 1 ? 'md:border-r md:border-slate-200/80' : ''
      }" style="transition-delay: ${idx * 80}ms;">
        <div
          class="metric-counter text-3xl sm:text-4xl font-extrabold text-blue-600 font-heading tracking-tight tabular-nums mb-1"
          data-target="${escapeHtml(m.value)}"
        >
          ${escapeHtml(m.value)}
        </div>
        <div class="text-xs sm:text-sm font-semibold text-slate-600 tracking-wide">${escapeHtml(
          m.label
        )}</div>
      </div>
    `
      )
      .join('');
  }

  function initMetricsCounterObserver() {
    const grid = document.getElementById('metrics-grid');
    const trigger = document.getElementById('metrics-slide-trigger') || grid;
    const slideBar = document.getElementById('metrics-slide-bar');
    if (!trigger) return;

    let barRevealed = false;
    function revealMetricsBar() {
      if (barRevealed) return;
      barRevealed = true;

      if (slideBar) {
        slideBar.classList.remove('opacity-0');
        slideBar.classList.add('opacity-100', 'is-driving');

        // 1. Truck parks & wheels stop, rear door swings open downward
        window.setTimeout(() => {
          slideBar.classList.remove('is-driving');
          slideBar.classList.add('is-parked', 'is-door-open');
        }, 1350);

        // 2. Metric numbers emerge from inside the open rear door & count up
        window.setTimeout(() => {
          slideBar.classList.add('is-cargo-out');
          if (!metricsAnimated) {
            metricsAnimated = true;
            animateMetricCounters();
          }
        }, 1600);
      } else if (!metricsAnimated) {
        metricsAnimated = true;
        animateMetricCounters();
      }
    }

    const checkTriggerInView = () => {
      if (barRevealed) return true;
      const rect = trigger.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        revealMetricsBar();
        return true;
      }
      return false;
    };

    if (checkTriggerInView()) return;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealMetricsBar();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.05 }
      );
      observer.observe(trigger);
    }

    // Fallback scroll check in case IntersectionObserver misses fast mobile scroll
    const onScrollCheck = () => {
      if (checkTriggerInView()) {
        window.removeEventListener('scroll', onScrollCheck);
      }
    };
    window.addEventListener('scroll', onScrollCheck, { passive: true });
  }

  function animateMetricCounters() {
    document.querySelectorAll('.metric-counter').forEach((el) => {
      const raw = el.getAttribute('data-target') || '';
      const match = raw.match(/^(\d+)(.*)$/);
      if (!match) return;
      const targetNum = parseInt(match[1], 10);
      const suffix = match[2] || '';
      const duration = 1100;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * targetNum);
        el.textContent = current + suffix;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = raw;
        }
      }
      requestAnimationFrame(tick);
    });
  }

  function slugifyService(title) {
    return String(title || '')
      .toLowerCase()
      .replace(/&amp;/g, 'and')
      .replace(/&/g, ' ')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  /* ==========================================================================
     3. Render 6 Core Services Grid (3x2 Layout — Pro Max Indexed Cards)
     ========================================================================== */
  function renderServicesGrid() {
    const container = document.getElementById('services-grid');
    if (!container) return;

    container.innerHTML = cmsData.services
      .map((srv, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const srvSlug = slugifyService(srv.title) || `service-${idx + 1}`;
        const deliverables = Array.isArray(srv.deliverables) ? srv.deliverables.slice(0, 2) : [];
        return `
      <div class="service-card shrink-0 snap-start w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-white rounded-2xl border border-blue-600/35 p-7 flex flex-col justify-between group">
        <span aria-hidden="true" class="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-blue-600 to-blue-400"></span>
        <div>
          <div class="flex items-center justify-between mb-5">
            <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200 shadow-sm">
              <i data-lucide="${escapeHtml(srv.icon || 'briefcase')}" class="w-6 h-6"></i>
            </div>
            <span class="text-xs font-extrabold text-slate-300 group-hover:text-blue-600/70 font-heading tabular-nums tracking-widest transition-colors">
              /${num}
            </span>
          </div>

          <h3 class="text-xl font-bold text-slate-900 font-heading mb-2.5 group-hover:text-blue-600 transition-colors">
            <a href="services#${srvSlug}" class="hover:underline">${escapeHtml(srv.title)}</a>
          </h3>
          <p class="text-slate-600 text-sm leading-relaxed mb-4">
            ${escapeHtml(srv.shortDesc)}
          </p>

          ${
            deliverables.length
              ? `<div class="flex flex-wrap gap-1.5 mb-5">
                  ${deliverables
                    .map(
                      (d) =>
                        `<span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600 group-hover:bg-blue-50/80 group-hover:text-blue-700 transition-colors">${escapeHtml(
                          d
                        )}</span>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </div>

        <div class="pt-3.5 border-t border-slate-100 flex items-center justify-between">
          <a
            href="services#${srvSlug}"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            <span>Learn More</span>
            <i data-lucide="arrow-right" class="w-4 h-4 transition-transform group-hover:translate-x-1"></i>
          </a>
          <button
            type="button"
            data-inquire-interest="Service: ${escapeHtml(srv.title)}"
            class="open-quote-with-interest inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-blue-600 transition-colors"
          >
            <span>Request Quote</span>
            <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    `;
      })
      .join('');

    container.querySelectorAll('.open-service-modal').forEach((btn) => {
      btn.addEventListener('click', () => {
        const srvId = btn.getAttribute('data-service-id');
        const srv = cmsData.services.find((s) => s.id === srvId);
        if (srv) openServiceDetailModal(srv);
      });
    });

    container.querySelectorAll('.open-quote-with-interest').forEach((btn) => {
      btn.addEventListener('click', () => {
        openQuoteModal(btn.getAttribute('data-inquire-interest'));
      });
    });

    // Horizontal Scroll Controls & Pagination Dots
    const prevBtn = document.getElementById('services-prev-btn');
    const nextBtn = document.getElementById('services-next-btn');
    const dotsWrap = document.getElementById('services-scroll-dots');

    const getStep = () => {
      const card = container.querySelector('.service-card');
      return card ? card.getBoundingClientRect().width + 24 : 360;
    };

    if (prevBtn) {
      prevBtn.onclick = () => {
        if (container.scrollLeft <= 10) {
          container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: -getStep(), behavior: 'smooth' });
        }
      };
    }

    if (nextBtn) {
      nextBtn.onclick = () => {
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: getStep(), behavior: 'smooth' });
        }
      };
    }

    if (dotsWrap) {
      const totalCards = cmsData.services.length;
      dotsWrap.innerHTML = Array.from({ length: totalCards })
        .map(
          (_, i) =>
            `<button type="button" data-srv-dot="${i}" aria-label="Go to service ${i + 1}" class="h-2 rounded-full transition-all ${
              i === 0 ? 'w-6 bg-blue-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
            }"></button>`
        )
        .join('');

      dotsWrap.querySelectorAll('[data-srv-dot]').forEach((dot) => {
        dot.addEventListener('click', () => {
          const idx = Number(dot.getAttribute('data-srv-dot'));
          container.scrollTo({ left: idx * getStep(), behavior: 'smooth' });
        });
      });

      const syncDots = () => {
        const step = getStep();
        const activeIdx = step > 0 ? Math.min(totalCards - 1, Math.round(container.scrollLeft / step)) : 0;
        dotsWrap.querySelectorAll('[data-srv-dot]').forEach((dot, i) => {
          dot.className = `h-2 rounded-full transition-all ${
            i === activeIdx ? 'w-6 bg-blue-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
          }`;
        });
      };

      container.addEventListener('scroll', syncDots, { passive: true });
    }
  }

  /* ==========================================================================
     3B. Render Services Individual Page Sequential Zig-Zag Showcase (services.html)
     ========================================================================== */
  function renderServicesPageList() {
    const container = document.getElementById('services-page-list');
    if (!container) return;

    const defaultServiceImages = [
      'assets/images/work/work-14-resin-table-sampling.webp',
      'assets/images/work/work-13-raw-wood-stage-check.webp',
      'assets/images/work/work-05-european-buyer-visit.webp',
      'assets/images/work/work-03-ihgf-delhi-fair.webp',
      'assets/images/work/work-09-parquet-table-measurement.webp',
      'assets/images/work/work-12-container-loading-supervision.webp'
    ];

    const services = cmsData.services || [];
    if (services.length === 0) {
      container.innerHTML = `
        <div class="p-12 text-center text-slate-500 text-sm">
          No services configured. Add services in the Admin Panel.
        </div>
      `;
      return;
    }

    container.innerHTML = services
      .map((srv, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const isEvenRow = idx % 2 === 1; // 0-based: idx 0 is row 1 (image left), idx 1 is row 2 (image right)
        const imgUrl = srv.image || defaultServiceImages[idx % defaultServiceImages.length];
        const deliverables = Array.isArray(srv.deliverables) ? srv.deliverables.slice(0, 2) : [];
        const fullParagraph = srv.fullDesc || srv.shortDesc || '';

        const imageCol = `
          <div class="lg:col-span-4 bg-slate-100 h-64 sm:h-72 lg:h-[390px] min-h-0 relative overflow-hidden ${
            isEvenRow ? 'order-1 lg:order-2' : ''
          }">
            <img
              src="${escapeHtml(imgUrl)}"
              alt="${num}. ${escapeHtml(srv.title)} — Xporus International"
              class="w-full h-full object-cover object-[50%_25%] block"
              loading="lazy"
            />
          </div>
        `;

        const contentCol = `
          <div class="lg:col-span-8 lg:h-[390px] p-8 sm:p-10 lg:px-14 lg:py-10 flex flex-col justify-center space-y-4 ${
            isEvenRow ? 'order-2 lg:order-1' : ''
          }">
            <div class="flex items-center gap-3">
              <span class="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700 tabular-nums shrink-0">
                ${num}
              </span>
              <h2 class="text-xl sm:text-2xl font-semibold text-slate-900 font-heading tracking-tight">
                ${escapeHtml(srv.title)}
              </h2>
            </div>

            <p class="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
              ${escapeHtml(fullParagraph)}
            </p>

            ${
              deliverables.length
                ? `
              <div class="flex flex-wrap items-center gap-2 pt-1">
                <span class="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/80">
                  Deliverables:
                </span>
                ${deliverables
                  .map(
                    (d) => `
                  <span class="px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                    ${escapeHtml(d)}
                  </span>
                `
                  )
                  .join('')}
              </div>
            `
                : ''
            }

            <div class="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-srv-quote="Service: ${escapeHtml(srv.title)}"
                class="srv-page-quote-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-blue-600/20 transition-all"
              >
                <span>Request Service Quote</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
              <a
                href="contact"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 hover:border-blue-300 text-slate-700 hover:text-blue-700 text-xs sm:text-sm font-semibold transition-all"
              >
                <span>Contact Us</span>
                <i data-lucide="phone" class="w-4 h-4"></i>
              </a>
            </div>
          </div>
        `;

        const srvSlug = slugifyService(srv.title) || `service-${idx + 1}`;
        return `
          <article id="${srvSlug}" class="grid grid-cols-1 lg:grid-cols-12 items-stretch scroll-mt-24 lg:h-[390px] overflow-hidden">
            ${isEvenRow ? contentCol + imageCol : imageCol + contentCol}
          </article>
        `;
      })
      .join('');

    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      }
    }

    container.querySelectorAll('.srv-page-quote-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openQuoteModal(btn.getAttribute('data-srv-quote'));
      });
    });
  }

  /* ==========================================================================
     3C. Dynamically Sync Footer "Core Services" Links Across All Pages
     ========================================================================== */
  function renderFooterServicesLinks() {
    const firstSrvLink = document.querySelector('footer ul a[href^="services#"]');
    if (!firstSrvLink) return;
    const ul = firstSrvLink.closest('ul');
    if (!ul) return;

    ul.innerHTML = (cmsData.services || [])
      .map(
        (srv, idx) => `
        <li>
          <a href="services#${slugifyService(srv.title) || `service-${idx + 1}`}" class="hover:text-white transition-colors">
            ${escapeHtml(srv.title)}
          </a>
        </li>
      `
      )
      .join('');
  }

  /* ==========================================================================
     4. Render Medoc Sourcing Style 3D Flip-Box Product Categories + Live Search
     ========================================================================== */
  function renderProductCategories() {
    const grid = document.getElementById('categories-grid');
    if (!grid) return;

    const allCats = cmsData.categories || [];
    const allBtn = document.querySelector('.cat-filter-btn[data-filter="all"]');
    if (allBtn) {
      allBtn.textContent = `All Categories (${allCats.length})`;
    }

    let filtered = allCats;

    // Apply Search Query Filter if present
    if (currentCategorySearch.trim() !== '') {
      const q = currentCategorySearch.trim().toLowerCase();
      filtered = filtered.filter((cat) => {
        const inTitle = (cat.title || '').toLowerCase().includes(q);
        const inSubs = (cat.subcategories || []).some((s) => s.toLowerCase().includes(q));
        return inTitle || inSubs;
      });
    } else if (currentCategoryFilter === 'featured') {
      filtered = filtered.filter((c) => c.featured);
      if (filtered.length === 0) filtered = (cmsData.categories || []).slice(0, 8);
    } else if (currentCategoryFilter !== 'all') {
      filtered = filtered.filter((c) => c.group === currentCategoryFilter);
    }

    const maxItems = Number(grid.getAttribute('data-max-items')) || 0;
    if (maxItems > 0 && currentCategorySearch.trim() === '') {
      filtered = filtered.slice(0, maxItems);
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full py-12 text-center bg-slate-50 rounded-2xl border border-slate-200/80">
          <p class="text-sm font-bold text-slate-700 mb-1">No matching product categories found for "${escapeHtml(
            currentCategorySearch
          )}"</p>
          <p class="text-xs text-slate-500 mb-4">We source 50+ custom product categories across India. Send us your custom product brief!</p>
          <button type="button" id="reset-cat-search-btn" class="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">
            Show All Categories
          </button>
        </div>
      `;
      document.getElementById('reset-cat-search-btn')?.addEventListener('click', () => {
        currentCategorySearch = '';
        const searchInput = document.getElementById('category-search-input');
        if (searchInput) searchInput.value = '';
        renderProductCategories();
      });
      return;
    }

    const getCategoryAnchorKey = (cat) => {
      const t = (cat.title || '').toUpperCase();
      if (t.includes('LAMP') || t.includes('LIGHT')) return 'lighting';
      if (t.includes('TEXTILE') || t.includes('LINEN')) return 'textiles';
      if (t.includes('KITCHEN') || t.includes('DINING')) return 'kitchen';
      if (t.includes('BATH')) return 'bath';
      if (t.includes('BAG') || t.includes('FASHION') || t.includes('ACCESSOR') && !t.includes('DÉCOR') && !t.includes('DECOR')) return 'fashion';
      if (t.includes('OUTDOOR') || t.includes('PATIO') || t.includes('GARDEN')) return 'outdoor';
      if (t.includes('CUSHION') || t.includes('RUG')) return 'rugs';
      if (t.includes('SEASON') || t.includes('CHRISTMAS') || t.includes('FESTIV')) return 'seasonal';
      if (t.includes('KID') || t.includes('NURSERY')) return 'kids';
      if (t.includes('IMPROVEMENT') || t.includes('DIY') || t.includes('HARDWARE')) return 'hardware';
      if (t.includes('DÉCOR') || t.includes('DECOR')) return 'decor';
      if (t.includes('FURNITURE')) return 'furniture';
      const slug = (cat.title || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      return slug || cat.group || 'furniture';
    };

    grid.innerHTML = filtered
      .map((cat) => {
        const subs = Array.isArray(cat.subcategories) ? cat.subcategories : [];
        const anchorKey = getCategoryAnchorKey(cat);
        return `
        <div class="flip-card" tabindex="0" aria-label="${escapeHtml(cat.title)} Category Card">
          <div class="flip-card-inner">
            <!-- FRONT PANEL (Photographic Background + Sapphire Overlay + Bold Title) -->
            <div class="flip-card-front">
              <img
                src="${escapeHtml(cat.image)}"
                alt="${escapeHtml(cat.title)} — Xporus International Export Category"
                loading="lazy"
                width="400"
                height="280"
              />
              <div class="flip-card-front-overlay"></div>
              <div class="relative z-10 px-3 text-center">
                <span class="inline-block w-8 h-0.5 bg-blue-300/90 mb-2.5 rounded-full"></span>
                <h3 class="text-lg sm:text-xl font-extrabold uppercase tracking-wider text-white font-heading drop-shadow-sm">
                  ${escapeHtml(cat.title)}
                </h3>
                <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-100/95 mt-2 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-xs">
                  <span>${subs.length} Subcategories</span>
                  <span>• Flip</span>
                </span>
              </div>
            </div>

            <!-- BACK PANEL (Medoc Style Subcategory Checklist + Smart Redirect to Products Page Section) -->
            <div class="flip-card-back">
              <div>
                <div class="flex items-center justify-between border-b border-white/20 pb-2.5 mb-3">
                  <h4 class="text-sm font-extrabold uppercase tracking-wider text-white font-heading truncate pr-2">
                    ${escapeHtml(cat.title)}
                  </h4>
                  <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-white/15 text-blue-100 shrink-0">
                    Export Ready
                  </span>
                </div>
                <ul class="space-y-1.5 text-xs text-blue-50 font-medium">
                  ${subs
                    .slice(0, 5)
                    .map(
                      (sub) => `
                    <li class="flex items-start gap-2">
                      <span class="text-blue-200 mt-0.5">•</span>
                      <span>${escapeHtml(sub)}</span>
                    </li>
                  `
                    )
                    .join('')}
                </ul>
              </div>

              <a
                href="products#cat-${escapeHtml(anchorKey)}"
                data-target-url="products#cat-${escapeHtml(anchorKey)}"
                class="cat-explore-link relative z-30 w-full mt-3 py-2 px-3 rounded-lg bg-white text-blue-700 hover:bg-blue-50 text-xs font-bold text-center transition-colors flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <span>Explore Products</span>
                <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
              </a>
            </div>
          </div>
        </div>
      `;
      })
      .join('');

    // Explicit click handler on Explore Products button
    grid.querySelectorAll('.cat-explore-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.stopPropagation();
        const url = link.getAttribute('data-target-url') || link.getAttribute('href');
        if (url) {
          window.location.href = url;
        }
      });
    });

    // Support tap-to-flip on touch devices & keyboard Enter/Space
    grid.querySelectorAll('.flip-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const exploreBtn = e.target.closest('.cat-explore-link');
        if (exploreBtn) {
          const url = exploreBtn.getAttribute('data-target-url') || exploreBtn.getAttribute('href');
          if (url) window.location.href = url;
          return;
        }
        card.classList.toggle('is-flipped');
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.classList.toggle('is-flipped');
        }
      });
    });

    if (window.lucide) window.lucide.createIcons();
  }

  /* ==========================================================================
     4A-2. Render "Our Work & Quality Testing in Action" Image Carousel (Homepage)
     Continuous Right-to-Left Auto-Scroll (Image-Only Cards)
     ========================================================================== */
  function renderOurWorkCarousel() {
    const grid = document.getElementById('work-carousel-grid');
    const dotsWrap = document.getElementById('work-carousel-dots');
    if (!grid) return;

    const total = OUR_WORK_GALLERY.length;
    if (total === 0) return;

    // Duplicate items so the right-to-left sliding track loops seamlessly
    const trackItems = [...OUR_WORK_GALLERY, ...OUR_WORK_GALLERY];

    // Only build the DOM track once so auto-scroll CSS transitions stay smooth
    if (!grid.querySelector('#work-slider-track')) {
      grid.className = 'overflow-hidden relative w-full';
      grid.innerHTML = `
        <div
          id="work-slider-track"
          class="flex items-stretch transition-transform duration-700 ease-in-out"
          style="will-change: transform;"
        >
          ${trackItems
            .map(
              (item) => `
            <div class="work-slide-card shrink-0 w-full md:w-1/2 lg:w-1/3 px-3">
              <div class="bg-[#0F1B38] rounded-2xl border border-[#2B3F6C] overflow-hidden shadow-lg hover:border-blue-400 transition-all duration-300 group">
                <div class="relative h-72 sm:h-80 overflow-hidden bg-slate-900">
                  <img
                    src="${escapeHtml(item.image)}"
                    alt="Xporus International Quality Inspection"
                    class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    const updateWorkCarouselPosition = (animate = true) => {
      const track = document.getElementById('work-slider-track');
      if (!track) return;
      const firstCard = track.querySelector('.work-slide-card');
      const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 0;

      track.style.transition = animate ? 'transform 700ms ease-in-out' : 'none';
      track.style.transform = `translate3d(-${currentWorkSlide * cardWidth}px, 0, 0)`;

      if (dotsWrap) {
        const activeDot = ((currentWorkSlide % total) + total) % total;
        dotsWrap.querySelectorAll('.work-dot').forEach((d, idx) => {
          d.className = `work-dot h-2.5 rounded-full transition-all ${
            idx === activeDot ? 'w-8 bg-blue-500' : 'w-2.5 bg-slate-600 hover:bg-slate-400'
          }`;
        });
      }
    };

    if (dotsWrap && dotsWrap.children.length !== total) {
      dotsWrap.innerHTML = OUR_WORK_GALLERY.map(
        (_, idx) => `
        <button
          type="button"
          data-work-slide="${idx}"
          aria-label="Go to Quality Inspection image ${idx + 1}"
          class="work-dot h-2.5 rounded-full transition-all ${
            idx === currentWorkSlide % total ? 'w-8 bg-blue-500' : 'w-2.5 bg-slate-600 hover:bg-slate-400'
          }"
        ></button>
      `
      ).join('');

      dotsWrap.querySelectorAll('.work-dot').forEach((dot) => {
        dot.addEventListener('click', () => {
          currentWorkSlide = Number(dot.getAttribute('data-work-slide'));
          updateWorkCarouselPosition(true);
        });
      });
    }

    const stepNextRightToLeft = () => {
      currentWorkSlide += 1;
      updateWorkCarouselPosition(true);
      if (currentWorkSlide >= total) {
        setTimeout(() => {
          currentWorkSlide = 0;
          updateWorkCarouselPosition(false);
        }, 720);
      }
    };

    const stepPrevLeftToRight = () => {
      if (currentWorkSlide <= 0) {
        currentWorkSlide = total;
        updateWorkCarouselPosition(false);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            currentWorkSlide = total - 1;
            updateWorkCarouselPosition(true);
          });
        });
      } else {
        currentWorkSlide -= 1;
        updateWorkCarouselPosition(true);
      }
    };

    const prevBtn = document.getElementById('work-prev-btn');
    const nextBtn = document.getElementById('work-next-btn');
    if (prevBtn) prevBtn.onclick = stepPrevLeftToRight;
    if (nextBtn) nextBtn.onclick = stepNextRightToLeft;

    updateWorkCarouselPosition(false);

    if (!window._xporusWorkResizeBound) {
      window._xporusWorkResizeBound = true;
      window.addEventListener('resize', () => updateWorkCarouselPosition(false));
    }

    if (workCarouselTimer) clearInterval(workCarouselTimer);
    let isWorkVisible = true;
    const startWorkTimer = () => {
      if (workCarouselTimer) clearInterval(workCarouselTimer);
      workCarouselTimer = setInterval(() => {
        if (isWorkVisible && !document.hidden) stepNextRightToLeft();
      }, 2800);
    };
    if ('IntersectionObserver' in window) {
      const workObs = new IntersectionObserver(
        (entries) => {
          isWorkVisible = entries[0] ? entries[0].isIntersecting : true;
        },
        { threshold: 0.05 }
      );
      workObs.observe(track);
    }
    startWorkTimer();
  }

  function initCategorySearchAndFilters() {
    document.querySelectorAll('.cat-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCategoryFilter = btn.getAttribute('data-filter');
        currentCategorySearch = '';
        const searchInput = document.getElementById('category-search-input');
        if (searchInput) searchInput.value = '';

        document.querySelectorAll('.cat-filter-btn').forEach((b) => {
          b.classList.remove('bg-blue-600', 'text-white', 'shadow-sm');
          b.classList.add('bg-white', 'text-slate-600', 'border-slate-200');
        });
        btn.classList.remove('bg-white', 'text-slate-600', 'border-slate-200');
        btn.classList.add('bg-blue-600', 'text-white', 'shadow-sm');
        renderProductCategories();
      });
    });

    const searchInput = document.getElementById('category-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentCategorySearch = e.target.value;
        renderProductCategories();
      });
    }
  }

  /* ==========================================================================
     4B. Render Unified All Individual Products Catalog (products.html)
     ========================================================================== */
  function renderAllProductsCatalog() {
    const grid = document.getElementById('all-products-grid');
    if (!grid) return;

    const allProducts = cmsData.products || [];
    let filtered = allProducts;

    if (currentProductFilter !== 'all') {
      filtered = filtered.filter((p) => p.categoryKey === currentProductFilter);
    }

    if (currentProductSearch.trim() !== '') {
      const q = currentProductSearch.trim().toLowerCase();
      filtered = filtered.filter((p) => {
        return (
          (p.title || '').toLowerCase().includes(q) ||
          (p.sku || '').toLowerCase().includes(q) ||
          (p.category || '').toLowerCase().includes(q) ||
          (p.material || '').toLowerCase().includes(q) ||
          (p.origin || '').toLowerCase().includes(q) ||
          (p.shortDesc || '').toLowerCase().includes(q)
        );
      });
    }

    const countEl = document.getElementById('all-products-count-text');
    if (countEl) {
      countEl.textContent =
        filtered.length === allProducts.length
          ? `Showing all ${allProducts.length} export products across 9 categories (3 products per category)`
          : `Showing ${filtered.length} of ${allProducts.length} export products`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full py-14 px-6 text-center bg-white rounded-2xl border border-slate-200/90 shadow-xs">
          <p class="text-base font-semibold text-slate-800 mb-1">No matching products found for "${escapeHtml(
            currentProductSearch
          )}"</p>
          <p class="text-xs text-slate-500 mb-4 max-w-md mx-auto">We manufacture 1,000+ custom SKUs across 50+ partner factories. Reset filters or send us your custom product brief.</p>
          <button
            type="button"
            id="reset-all-products-btn"
            class="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
          >
            Show All ${allProducts.length} Products
          </button>
        </div>
      `;
      document.getElementById('reset-all-products-btn')?.addEventListener('click', () => {
        currentProductFilter = 'all';
        currentProductSearch = '';
        const searchInput = document.getElementById('all-products-search-input');
        if (searchInput) searchInput.value = '';
        document.querySelectorAll('.prod-filter-btn').forEach((b) => {
          const isAll = b.getAttribute('data-prod-filter') === 'all';
          b.className = isAll
            ? 'prod-filter-btn px-4 py-2 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-xs border border-transparent transition-all'
            : 'prod-filter-btn px-3.5 py-2 rounded-full text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200 hover:border-blue-300 transition-all';
        });
        renderAllProductsCatalog();
      });
      return;
    }

    const categoryOrder = [
      { key: 'furniture', num: '01', label: 'Furniture', desc: 'Solid wood dining, living, and bedroom furniture crafted in our Jodhpur manufacturing clusters.' },
      { key: 'lighting', num: '02', label: 'Lamps & Lighting', desc: 'Hand-spun brass pendants, marble table lamps, and woven coastal chandeliers.' },
      { key: 'textiles', num: '03', label: 'Home Textiles', desc: 'Organic percale bedding, waffle throws, and hand-block printed table linens.' },
      { key: 'kitchen', num: '04', label: 'Kitchen & Dining', desc: 'Marble & acacia charcuterie boards, PVD forged flatware, and reactive glaze stoneware.' },
      { key: 'decor', num: '05', label: 'Home Décor & Accessories', desc: 'Architectural brass mirrors, recycled glass hurricanes, and artisanal ceramic vessels.' },
      { key: 'fashion', num: '06', label: 'Bags & Accessories', desc: 'Full-grain vegetable-tanned leather travel bags, heavyweight canvas totes, and raffia resort bags.' },
      { key: 'outdoor', num: '07', label: 'Outdoor Living', desc: 'All-weather plantation teak lounge sets, galvanized metal planters, and outdoor lanterns.' },
      { key: 'rugs', num: '08', label: 'Cushions & Rugs', desc: 'Hand-tufted New Zealand wool area rugs, crewel embroidered cushions, and braided poufs.' },
      { key: 'hardware', num: '09', label: 'Home Improvement & DIY', desc: 'Knurled solid brass cabinet hardware, Jaipur blue pottery knobs, and cast-iron shelf kits.' }
    ];

    // Also include any custom categoryKey added via Admin Panel
    allProducts.forEach((p) => {
      if (p.categoryKey && !categoryOrder.some((c) => c.key === p.categoryKey)) {
        categoryOrder.push({
          key: p.categoryKey,
          num: String(categoryOrder.length + 1).padStart(2, '0'),
          label: p.category || p.categoryKey,
          desc: `Export-ready ${p.category || p.categoryKey} crafted across our Indian manufacturing clusters.`
        });
      }
    });

    // Dynamically update filter pills with live product counts
    const pillsWrap = document.getElementById('product-filter-pills');
    if (pillsWrap) {
      const activeCats = categoryOrder.filter((c) => allProducts.some((p) => p.categoryKey === c.key));
      pillsWrap.innerHTML = [
        `<button
          type="button"
          data-prod-filter="all"
          class="${
            currentProductFilter === 'all'
              ? 'prod-filter-btn px-4 py-2 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-xs border border-transparent transition-all'
              : 'prod-filter-btn px-3.5 py-2 rounded-full text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200 hover:border-blue-300 transition-all'
          }"
        >
          All Products (${allProducts.length})
        </button>`,
        ...activeCats.map((c) => {
          const catCount = allProducts.filter((p) => p.categoryKey === c.key).length;
          const isAct = currentProductFilter === c.key;
          return `<button
            type="button"
            data-prod-filter="${escapeHtml(c.key)}"
            class="${
              isAct
                ? 'prod-filter-btn px-4 py-2 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-xs border border-transparent transition-all'
                : 'prod-filter-btn px-3.5 py-2 rounded-full text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200 hover:border-blue-300 transition-all'
            }"
          >
            ${escapeHtml(c.label)} (${catCount})
          </button>`;
        })
      ].join('');

      pillsWrap.querySelectorAll('.prod-filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentProductFilter = btn.getAttribute('data-prod-filter') || 'all';
          renderAllProductsCatalog();
        });
      });
    }

    const renderProductCard = (prd) => `
      <article
        id="${escapeHtml(prd.id)}"
        class="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-blue-300/90 transition-all duration-200 overflow-hidden flex flex-col justify-between group"
      >
        <div>
          <!-- Product Image -->
          <div
            class="relative h-60 overflow-hidden bg-slate-100 cursor-pointer open-prd-spec-btn"
            data-product-id="${escapeHtml(prd.id)}"
          >
            <img
              src="${escapeHtml(prd.image)}"
              alt="${escapeHtml(prd.title)}"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              width="420"
              height="260"
            />
          </div>

          <!-- Product Title Only -->
          <div class="p-5 pb-3">
            <h3
              data-product-id="${escapeHtml(prd.id)}"
              class="open-prd-spec-btn text-base sm:text-lg font-semibold text-slate-900 font-heading group-hover:text-blue-600 transition-colors leading-snug cursor-pointer"
            >
              ${escapeHtml(prd.title)}
            </h3>
          </div>
        </div>

        <!-- Product Card Action Footer -->
        <div class="px-5 pb-5 pt-2 flex items-center gap-2.5">
          <button
            type="button"
            data-product-id="${escapeHtml(prd.id)}"
            class="open-prd-spec-btn flex-1 py-2.5 px-3 rounded-xl border border-slate-200 hover:border-blue-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
          >
            <i data-lucide="eye" class="w-3.5 h-3.5 text-blue-600"></i>
            <span>Quick Specs</span>
          </button>
          <button
            type="button"
            data-prd-interest="Product: ${escapeHtml(prd.title)} (${escapeHtml(prd.sku)})"
            class="inquire-prd-btn flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all flex items-center justify-center gap-1.5"
          >
            <span>Request Quote</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </article>
    `;

    grid.innerHTML = categoryOrder
      .map((catMeta) => {
        const items = filtered.filter((p) => p.categoryKey === catMeta.key);
        if (items.length === 0) return '';
        return `
          <div id="cat-${escapeHtml(catMeta.key)}" class="scroll-mt-28 space-y-6">
            <!-- Category Section Header Bar -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div class="flex items-start sm:items-center gap-3.5">
                <span class="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 text-white text-sm font-semibold tabular-nums shrink-0 shadow-xs">
                  ${escapeHtml(catMeta.num)}
                </span>
                <div>
                  <div class="flex items-center gap-2.5">
                    <h2 class="text-xl sm:text-2xl font-semibold text-slate-900 font-heading tracking-tight">
                      ${escapeHtml(catMeta.label)}
                    </h2>
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200/70">
                      ${items.length} ${items.length === 1 ? 'Product' : 'Products'}
                    </span>
                  </div>
                  <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
                    ${escapeHtml(catMeta.desc)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                data-prd-interest="Category: ${escapeHtml(catMeta.label)}"
                class="inquire-prd-btn self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-blue-50 text-blue-600 border border-blue-200 text-xs font-semibold transition-colors shrink-0"
              >
                <span>Request Full ${escapeHtml(catMeta.label)} Catalog</span>
                <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
              </button>
            </div>

            <!-- 3 Individual Products Grid for This Category -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              ${items.map(renderProductCard).join('')}
            </div>
          </div>
        `;
      })
      .join('');

    grid.querySelectorAll('.open-prd-spec-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prdId = btn.getAttribute('data-product-id');
        const prd = (cmsData.products || []).find((p) => p.id === prdId);
        if (prd) openProductDetailModal(prd);
      });
    });

    grid.querySelectorAll('.inquire-prd-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openQuoteModal(btn.getAttribute('data-prd-interest'));
      });
    });

    if (window.lucide) window.lucide.createIcons();

    // Smart hash scroll when redirected from Homepage category card (e.g. products#cat-lighting)
    if (window.location.hash && window.location.hash.startsWith('#cat-')) {
      const targetEl = document.querySelector(window.location.hash);
      if (targetEl && !targetEl.hasAttribute('data-scrolled')) {
        targetEl.setAttribute('data-scrolled', 'true');
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }

  function initAllProductsSearchAndFilters() {
    document.querySelectorAll('.prod-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentProductFilter = btn.getAttribute('data-prod-filter') || 'all';
        document.querySelectorAll('.prod-filter-btn').forEach((b) => {
          b.className =
            'prod-filter-btn px-3.5 py-2 rounded-full text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200 hover:border-blue-300 transition-all';
        });
        btn.className =
          'prod-filter-btn px-4 py-2 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-xs border border-transparent transition-all';
        renderAllProductsCatalog();
      });
    });

    const searchInput = document.getElementById('all-products-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentProductSearch = e.target.value;
        renderAllProductsCatalog();
      });
    }
  }

  function openProductDetailModal(prd) {
    const modal = document.getElementById('product-detail-modal');
    if (!modal) return;

    const imgEl = document.getElementById('prd-modal-image');
    if (imgEl) {
      imgEl.src = prd.image;
      imgEl.alt = prd.title;
    }
    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val || '';
    };
    setTxt('prd-modal-sku', prd.sku);
    setTxt('prd-modal-category', prd.category);
    setTxt('prd-modal-origin', prd.origin);
    setTxt('prd-modal-title', prd.title);
    setTxt('prd-modal-desc', prd.shortDesc);
    setTxt('prd-modal-material', prd.material);
    setTxt('prd-modal-dimensions', prd.dimensions);
    setTxt('prd-modal-moq', prd.moq);

    const inquireBtn = document.getElementById('prd-modal-inquire-btn');
    if (inquireBtn) {
      inquireBtn.onclick = () => {
        modal.classList.add('hidden');
        openQuoteModal(`Product: ${prd.title} (${prd.sku})`);
      };
    }

    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  /* ==========================================================================
     4A-2. Render "Our Work & Quality Testing in Action" Image Carousel (Homepage)
     ========================================================================== */


  /* ==========================================================================
     5. Render 2 Co-Founders Executive Leadership Team (Design 1: Full-Scale Typography)
     ========================================================================== */
  function renderLeadershipTeam() {
    const container = document.getElementById('team-grid');
    if (!container) return;

    container.innerHTML = (cmsData.team || [])
      .map(
        (member) => `
      <div class="team-card bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-8 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between text-center sm:text-left group">
        <div>
          <div class="flex flex-col sm:flex-row items-center gap-6 pb-6 mb-5 border-b border-slate-100">
            <img
              src="${escapeHtml(member.image)}"
              alt="${escapeHtml(member.name)} — ${escapeHtml(member.role)} at Xporus International"
              class="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl object-cover object-top border-2 border-blue-100 shadow-sm shrink-0"
              loading="lazy"
              width="176"
              height="176"
            />
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-center justify-center sm:justify-between gap-2 mb-2">
                <span class="px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                  ${escapeHtml(member.role)}
                </span>
                <span class="px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-blue-600 text-white shrink-0">
                  ${escapeHtml(member.badge || 'Executive')}
                </span>
              </div>
              <h3 class="text-xl sm:text-2xl font-bold text-slate-900 font-heading group-hover:text-blue-600 transition-colors">
                ${escapeHtml(member.name)}
              </h3>
              <p class="text-sm sm:text-base font-semibold text-blue-600 mt-1">
                ${escapeHtml(member.specialty || '')}
              </p>
            </div>
          </div>
          <p class="text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
            ${escapeHtml(member.bio || '')}
          </p>
        </div>
      </div>
    `
      )
      .join('');
  }

  /* ==========================================================================
     6. Render Client Testimonials Carousel Slider (Verified Buyer Pro Max UI)
     ========================================================================== */
  function renderTestimonialsCarousel() {
    const track = document.getElementById('testimonials-grid');
    const dotsContainer = document.getElementById('testimonial-dots');
    if (!track || !dotsContainer) return;

    const list = cmsData.testimonials || [];
    if (list.length === 0) return;

    const pairs = [];
    for (let i = 0; i < list.length; i += 2) {
      pairs.push(list.slice(i, i + 2));
    }

    if (currentTestimonialSlide >= pairs.length) {
      currentTestimonialSlide = 0;
    }

    const activePair = pairs[currentTestimonialSlide] || pairs[0];

    track.innerHTML = activePair
      .map(
        (t) => `
      <div class="bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between relative">
        <div>
          <div class="flex items-center justify-between mb-5">
            <div class="flex items-center gap-2">
              <div class="flex items-center gap-0.5 text-amber-400" aria-label="${t.rating} out of 5 stars">
                ${Array.from({ length: Number(t.rating) || 5 })
                  .map(
                    () =>
                      `<svg class="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`
                  )
                  .join('')}
              </div>
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                ✓ Verified Partner
              </span>
            </div>
            <span class="text-4xl font-serif text-blue-600/80 leading-none select-none">”</span>
          </div>

          <p class="text-slate-700 text-sm sm:text-base leading-relaxed mb-6 font-normal">
            “${escapeHtml(t.quote)}”
          </p>
        </div>

        <div class="flex items-center justify-between pt-4 border-t border-slate-100">
          <div class="flex items-center gap-3.5">
            <img
              src="${escapeHtml(t.avatar)}"
              alt="${escapeHtml(t.clientName)}"
              class="w-12 h-12 rounded-full object-cover border-2 border-blue-100"
              loading="lazy"
              width="48"
              height="48"
            />
            <div>
              <h4 class="text-sm font-bold text-slate-900 font-heading">${escapeHtml(t.clientName)}</h4>
              <p class="text-xs text-slate-500">${escapeHtml(t.clientRole)}</p>
              <p class="text-xs font-semibold text-blue-600">${escapeHtml(t.company)}</p>
            </div>
          </div>
          <span class="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold bg-slate-100 text-slate-800 uppercase tracking-wider">
            ${escapeHtml(t.country || 'Global')}
          </span>
        </div>
      </div>
    `
      )
      .join('');

    dotsContainer.innerHTML = pairs
      .map(
        (_, idx) => `
      <button
        type="button"
        data-slide="${idx}"
        aria-label="Go to testimonial slide ${idx + 1}"
        class="testimonial-dot h-2.5 rounded-full transition-all ${
          idx === currentTestimonialSlide ? 'w-7 bg-blue-600' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
        }"
      ></button>
    `
      )
      .join('');

    dotsContainer.querySelectorAll('.testimonial-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        currentTestimonialSlide = Number(dot.getAttribute('data-slide'));
        renderTestimonialsCarousel();
      });
    });

    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    if (prevBtn) {
      prevBtn.onclick = () => {
        currentTestimonialSlide = (currentTestimonialSlide - 1 + pairs.length) % pairs.length;
        renderTestimonialsCarousel();
      };
    }
    if (nextBtn) {
      nextBtn.onclick = () => {
        currentTestimonialSlide = (currentTestimonialSlide + 1) % pairs.length;
        renderTestimonialsCarousel();
      };
    }
  }

  /* ==========================================================================
     7. Navbar Scroll-Spy, Back-to-Top & Mobile Drawer
     ========================================================================== */
  function initNavbarAndScrollSpy() {
    const header = document.getElementById('site-header');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const backToTopBtn = document.getElementById('back-to-top-btn');
    const navLinks = document.querySelectorAll('header nav a[href^="#"]');
    const sections = ['home', 'about', 'services', 'products', 'team', 'testimonials', 'contact'];

    let scrollRafPending = false;
    const handleScroll = () => {
      scrollRafPending = false;
      const y = window.scrollY;
      if (header) {
        header.classList.toggle('navbar-scrolled', y > 16);
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('hidden', y <= 500);
      }

      // Scroll-spy active link highlight
      let currentSec = 'home';
      for (const id of sections) {
        const secEl = document.getElementById(id);
        if (secEl && y >= secEl.offsetTop - 140) {
          currentSec = id;
        }
      }
      navLinks.forEach((link) => {
        const href = link.getAttribute('href').replace('#', '');
        const isActive = href === currentSec;
        link.classList.toggle('text-blue-600', isActive);
        link.classList.toggle('font-semibold', isActive);
        link.classList.toggle('border-b-2', isActive);
        link.classList.toggle('border-blue-600', isActive);
      });
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!scrollRafPending) {
          scrollRafPending = true;
          requestAnimationFrame(handleScroll);
        }
      },
      { passive: true }
    );

    backToTopBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
      });
    }
  }

  /* ==========================================================================
     8. Modals (Service Case Study & Quote Request) & Form Submissions
     ========================================================================== */
  function populateInquiryCategoryDropdowns() {
    const selects = document.querySelectorAll('.inquiry-interest-select');
    const options = [
      'General Sourcing & Business Consultation',
      ...(cmsData.services || []).map((s) => `Service: ${s.title}`),
      ...(cmsData.categories || []).map((c) => `Category: ${c.title}`),
      ...(cmsData.products || []).map((p) => `Product: ${p.title} (${p.sku})`)
    ];

    selects.forEach((sel) => {
      const currentVal = sel.value;
      sel.innerHTML = options
        .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
        .join('');
      if (currentVal && options.includes(currentVal)) {
        sel.value = currentVal;
      }
    });
  }

  function openServiceDetailModal(srv) {
    const modal = document.getElementById('service-detail-modal');
    if (!modal) return;

    document.getElementById('srv-modal-title').textContent = srv.title;
    document.getElementById('srv-modal-desc').textContent = srv.fullDesc || srv.shortDesc;
    document.getElementById('srv-modal-case').textContent =
      srv.caseStudy || 'Contact our consulting desk for tailored regional case studies.';

    const delivContainer = document.getElementById('srv-modal-deliverables');
    const deliverables = Array.isArray(srv.deliverables) ? srv.deliverables : [];
    delivContainer.innerHTML = deliverables
      .map(
        (d) => `
      <li class="flex items-center gap-2 text-sm text-slate-700">
        <i data-lucide="check-circle-2" class="w-4 h-4 text-blue-600 shrink-0"></i>
        <span>${escapeHtml(d)}</span>
      </li>
    `
      )
      .join('');

    const inquireBtn = document.getElementById('srv-modal-inquire-btn');
    inquireBtn.onclick = () => {
      modal.classList.add('hidden');
      openQuoteModal(`Service: ${srv.title}`);
    };

    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  /* ==========================================================================
     4A-2. Render "Our Work & Quality Testing in Action" Image Carousel (Homepage)
     ========================================================================== */


  function generateCaptchaCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 5; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  function attachCaptchaToForm(formEl) {
    if (!formEl || formEl.querySelector('.xporus-captcha-wrap')) return;
    const submitBtn = formEl.querySelector('button[type="submit"]');
    if (!submitBtn) return;

    const wrap = document.createElement('div');
    wrap.className = 'xporus-captcha-wrap pt-1';
    wrap.innerHTML = `
      <label class="block text-xs font-medium text-slate-700 mb-1.5">Security Verification (Captcha) *</label>
      <div class="flex items-center gap-2.5">
        <div
          class="captcha-code-box select-none px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-300 text-slate-800 font-heading font-semibold text-sm tracking-[0.28em] flex items-center justify-center min-w-[120px] shadow-2xs"
          style="background-image: repeating-linear-gradient(45deg, rgba(37,99,235,0.05) 0px, rgba(37,99,235,0.05) 6px, transparent 6px, transparent 12px);"
          aria-label="Captcha Security Code"
        ></div>
        <button
          type="button"
          class="captcha-refresh-btn p-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-600 hover:text-blue-600 transition-colors shrink-0"
          title="Refresh Captcha Code"
          aria-label="Refresh Captcha Code"
        >
          <i data-lucide="refresh-cw" class="w-4 h-4"></i>
        </button>
        <input
          type="text"
          name="captcha_input"
          required
          autocomplete="off"
          placeholder="Enter code"
          class="captcha-user-input w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm uppercase tracking-wider focus:ring-2 focus:ring-blue-600 outline-none"
        />
      </div>
      <p class="captcha-error-msg hidden text-xs text-red-600 font-medium mt-1.5">
        Invalid captcha code. Please enter the exact code shown.
      </p>
    `;

    formEl.insertBefore(wrap, submitBtn);

    const refreshCode = () => {
      const newCode = generateCaptchaCode();
      formEl.setAttribute('data-captcha-answer', newCode);
      const codeBox = wrap.querySelector('.captcha-code-box');
      if (codeBox) codeBox.textContent = newCode;
      const inp = wrap.querySelector('.captcha-user-input');
      if (inp) inp.value = '';
      const err = wrap.querySelector('.captcha-error-msg');
      if (err) err.classList.add('hidden');
    };

    wrap.querySelector('.captcha-refresh-btn')?.addEventListener('click', refreshCode);
    formEl._refreshCaptcha = refreshCode;
    refreshCode();
    if (window.lucide) window.lucide.createIcons();
  }

  /* ==========================================================================
     4A-2. Render "Our Work & Quality Testing in Action" Image Carousel (Homepage)
     ========================================================================== */


  function validateFormCaptcha(formEl) {
    const expected = (formEl.getAttribute('data-captcha-answer') || '').trim().toUpperCase();
    const inputEl = formEl.querySelector('.captcha-user-input');
    const errEl = formEl.querySelector('.captcha-error-msg');
    if (!inputEl) return true;

    const entered = inputEl.value.trim().toUpperCase();
    if (!expected || entered !== expected) {
      if (errEl) errEl.classList.remove('hidden');
      const newCode = generateCaptchaCode();
      formEl.setAttribute('data-captcha-answer', newCode);
      const codeBox = formEl.querySelector('.captcha-code-box');
      if (codeBox) codeBox.textContent = newCode;
      inputEl.value = '';
      inputEl.focus();
      return false;
    }

    if (errEl) errEl.classList.add('hidden');
    return true;
  }

  function openQuoteModal(preselectedInterest) {
    const modal = document.getElementById('quote-modal');
    if (!modal) return;

    const select = document.getElementById('modal-interest-select');
    if (select && preselectedInterest) {
      const exists = Array.from(select.options).some((o) => o.value === preselectedInterest);
      if (!exists) {
        const opt = document.createElement('option');
        opt.value = preselectedInterest;
        opt.textContent = preselectedInterest;
        select.prepend(opt);
      }
      select.value = preselectedInterest;
    }

    const modalForm = document.getElementById('quote-modal-form');
    if (modalForm && typeof modalForm._refreshCaptcha === 'function') {
      modalForm._refreshCaptcha();
    }

    document.getElementById('quote-modal-form-wrap').classList.remove('hidden');
    document.getElementById('quote-modal-success').classList.add('hidden');
    modal.classList.remove('hidden');
  }

  function initModalsAndForms() {
    document.querySelectorAll('.open-quote-modal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openQuoteModal(btn.getAttribute('data-interest') || '');
      });
    });

    document.querySelectorAll('.close-modal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.closest('.modal-backdrop').classList.add('hidden');
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.add('hidden');
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
      }
    });

    const modalForm = document.getElementById('quote-modal-form');
    if (modalForm) {
      attachCaptchaToForm(modalForm);
      modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateFormCaptcha(modalForm)) return;

        const formData = new FormData(modalForm);
        window.XporusStore.addInquiry({
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          company: formData.get('company'),
          interest: formData.get('interest'),
          message: formData.get('message')
        });
        modalForm.reset();
        if (typeof modalForm._refreshCaptcha === 'function') modalForm._refreshCaptcha();
        document.getElementById('quote-modal-form-wrap').classList.add('hidden');
        document.getElementById('quote-modal-success').classList.remove('hidden');
      });
    }

    const contactForm = document.getElementById('page-contact-form');
    if (contactForm) {
      attachCaptchaToForm(contactForm);
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateFormCaptcha(contactForm)) return;

        const formData = new FormData(contactForm);
        window.XporusStore.addInquiry({
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          company: formData.get('company'),
          interest: formData.get('interest'),
          message: formData.get('message')
        });
        contactForm.reset();
        if (typeof contactForm._refreshCaptcha === 'function') contactForm._refreshCaptcha();
        const toast = document.getElementById('contact-form-toast');
        if (toast) {
          toast.classList.remove('hidden');
          setTimeout(() => toast.classList.add('hidden'), 6000);
        }
      });
    }

    const newsForm = document.getElementById('newsletter-form');
    if (newsForm) {
      newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('newsletter-email');
        if (emailInput && emailInput.value.trim()) {
          window.XporusStore.addSubscriber(emailInput.value.trim());
          emailInput.value = '';
          const msg = document.getElementById('newsletter-msg');
          if (msg) {
            msg.classList.remove('hidden');
            setTimeout(() => msg.classList.add('hidden'), 4500);
          }
        }
      });
    }
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
});
