(function () {
  "use strict";

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer =
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const currentFile =
    (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  const MENU = [
    { id: "home", label: "Home", href: "index.html" },
    {
      id: "platform",
      label: "Platform",
      hint: "Core manufacturing applications & shop-floor modules",
      items: [
        {
          title: "MES",
          desc: "Work orders, execution, routing & traceability",
          href: "mes-product.html",
          children: [
            { title: "EMS (Equipment Management System)", href: "equipment-management.html" },
            { title: "MMS (Manufacturing Management System)", href: "mes-product.html#mms" },
            { title: "MOM (Manufacturing Operations Management)", href: "mom.html" },
            { title: "QMS (Quality Management System)", href: "qms.html" },
            { title: "PMS (Process Management System)", href: "process-manufacturing.html" },
            { title: "Report", href: "mes-product.html#report" },
          ],
        },
        {
          title: "WMS",
          desc: "Inventory, material flow & line replenishment",
          href: "wms.html",
          children: [
            { title: "WCS (Warehouse Control System)", href: "wms.html#wcs" },
            { title: "WES (Warehouse Execution System)", href: "wms.html#wes" },
            { title: "MRP (Material Requirements Planning)", href: "wms.html#mrp" },
            { title: "ERP (Enterprise Resource Planning)", href: "wms.html#erp" },
            { title: "OMS (Order Management System)", href: "wms.html#oms" },
            { title: "TMS (Transportation Management System)", href: "wms.html#tms" },
          ],
        },
      ],
    },
    {
      id: "technology",
      label: "Technology",
      hint: "Architecture, industrial protocols & intelligence",
      items: [
        {
          title: "Platform Architecture",
          desc: "5-layer open manufacturing ecosystem",
          href: "platform-architecture.html",
        },
        {
          title: "Industrial Connectivity",
          desc: "OPC UA, PLC, SECS/GEM, HSMS & APIs",
          href: "connectivity.html",
        },
        {
          title: "Industrial AI",
          desc: "Analytics, anomaly detection & insights",
          href: "industrial-ai.html",
        },
      ],
    },
    {
      id: "industries",
      label: "Industries",
      hint: "Solutions shaped around real production lines",
      items: [
        {
          title: "Discrete Manufacturing",
          desc: "Assembly, machining, serial & component genealogy",
          href: "discrete-manufacturing.html",
        },
        {
          title: "Process Manufacturing",
          desc: "Batch workflows, records & process control",
          href: "process-manufacturing.html",
        },
        {
          title: "Photovoltaics & New Energy",
          desc: "Solar traceability & equipment connectivity",
          href: "photovoltaics.html",
        },
      ],
    },
    {
      id: "services",
      label: "Services",
      hint: "Software, talent, industrial automation & technical training services",
      items: [
        {
          title: "Enterprise Software Development",
          desc: "Custom software, AI-powered solutions, HRMS, ERP and enterprise application development.",
          href: "enterprise-software-development.html",
          children: [
            {
              title: "AI-Powered Restaurant Management System",
              href: "nexoravc_restaurant_management_demo.html",
            },
            {
              title: "AI-Powered HRMS Portal",
              href: "hrms-portal.html",
            },
            {
              title: "NexoraVC Pharmacy Platform",
              href: "nexoravc-pharmacy-platform.html",
            },
            {
              title: "AI-Powered Learning Management System",
              href: "ai-learning-management-system.html",
            },
          ],
        },
        {
          title: "Talent Acquisition",
          desc: "End-to-end recruitment, workforce planning and talent solutions.",
          href: "nexoravc-enquiry-page.html",
        },
        {
          title: "Industrial Automation & Digital Transformation",
          desc: "PLC, SCADA, MES, Industry 4.0, smart manufacturing and automation solutions.",
          href: "index.html",
        },
        {
          title: "Training & Development",
          desc: "Technical training, industrial automation programs, skill development and corporate training.",
          href: "training.html",
          children: [
            { title: "Industrial Automation", href: "training.html#industrial-automation" },
            { title: "Robotics & Automation", href: "training.html#robotics-automation" },
            { title: "Gen AI & Agentic AI", href: "training.html#gen-ai-agentic-ai" },
            { title: "Manufacturing Engineering", href: "training.html#manufacturing-engineering" },
            { title: "Website Development", href: "training.html#website-development" },
            { title: "Advanced MS Excel & VBA Macro", href: "training.html#excel-vba-macro" },
            { title: "Power BI & Data Visualization", href: "training.html#power-bi-data-visualization" },
            { title: "ISA-95 Training", href: "training.html#isa-95-training" },
            { title: "Online HR Professional Training", href: "training.html#hr-professional-training" },
          ],
        },
      ],
    },
    {
      id: "more",
      label: "More",
      hint: "Insights, client feedback and career opportunities",
      items: [
        {
          title: "Blogs",
          desc: "Practical guides on MES, connectivity, AI and OpEx",
          href: "blogs.html",
        },
        {
          title: "Review",
          desc: "Share your project feedback and testimonial with us",
          href: "review.html",
        },
        {
          title: "Career",
          desc: "Join our automation, software, engineering and talent teams",
          href: "career.html",
        },
      ],
    },
    {
      id: "about-us",
      label: "About Us",
      hint: "Learn about NexoraVC, our capabilities and customer outcomes",
      items: [
        {
          title: "Our Story",
          desc: "Who we are, why we started and how we work",
          href: "about-us.html#our-story",
        },
        {
          title: "Our Expertise",
          desc: "Software, talent, automation & industrial training capabilities",
          href: "about-us.html#our-expertise",
        },
        {
          title: "Success Stories",
          desc: "Practical outcomes across industries and teams",
          href: "about-us.html#success-stories",
        },
        {
          title: "Our Leadership",
          desc: "Meet the team guiding NexoraVC's vision and delivery",
          href: "about-us.html#our-leadership",
        },
        {
          title: "Certifications & Recognitions",
          desc: "Company credentials and recognitions",
          href: "about-us.html#certifications-recognitions",
        },
      ],
    },
  ];

  const CHEVRON_SVG =
    '<svg class="nx-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.25 4.25 6 8l3.75-3.75" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function getActiveGroupId() {
    if (currentFile === "iot-platform.html") return "demo";
    if (
      currentFile === "manufacturing-engineering.html" ||
      currentFile === "index.html" ||
      currentFile === ""
    )
      return "home";
    for (const group of MENU) {
      if (
        group.href &&
        group.href.split("#")[0].toLowerCase() === currentFile
      ) {
        return group.id;
      }
      if (
        group.items &&
        group.items.some((it) => {
          if (it.href.split("#")[0].toLowerCase() === currentFile) return true;
          if (Array.isArray(it.children)) {
            return it.children.some((sub) => {
              if (sub.href.split("#")[0].toLowerCase() === currentFile) return true;
              return (
                Array.isArray(sub.children) &&
                sub.children.some((d) => d.href.split("#")[0].toLowerCase() === currentFile)
              );
            });
          }
          return false;
        })
      ) {
        return group.id;
      }
    }
    return "home";
  }

  function initNavbar() {
    const header = document.querySelector("header.nav");
    if (!header) return;

    // Keep header CTA identical on every page for consistent sizing & symmetry
    const ctaText = "Talk to Our Team";
    const ctaHref = "nexoravc-enquiry-page.html";

    const activeId = getActiveGroupId();

    const desktopItemsHtml = MENU.map((entry) => {
      const isActive = entry.id === activeId;
      if (entry.items) {
        return `<button type="button" class="nx-nav-item${
          isActive ? " is-active" : ""
        }" data-nx-trigger="${entry.id}" aria-expanded="false" aria-controls="nx-panel-${
          entry.id
        }">${entry.label}${CHEVRON_SVG}</button>`;
      }
      const attrs = entry.target
        ? ` target="${entry.target}"${
            entry.rel ? ` rel="${entry.rel}"` : ""
          }`
        : "";
      return `<a class="nx-nav-item${
        isActive ? " is-active" : ""
      }" data-nx-item="${entry.id}" href="${entry.href}"${attrs}>${entry.label}</a>`;
    }).join("");

    const megaPanelsHtml = MENU.filter((e) => e.items)
      .map((entry) => {
        const linksHtml = entry.items
          .map((item) => {
            const isCurr = item.href.toLowerCase() === currentFile;
            const itemAttrs = item.target
              ? ` target="${item.target}"${
                  item.rel ? ` rel="${item.rel}"` : ""
                }`
              : "";
            if (Array.isArray(item.children) && item.children.length) {
              const subItemsHtml = item.children
                .map((sub) => {
                  if (Array.isArray(sub.children) && sub.children.length) {
                    const deepHtml = sub.children
                      .map(
                        (d) =>
                          `<a class="nx-mega-sublink" href="${d.href}"><span class="nx-mega-subdot" aria-hidden="true"></span><span>${d.title}</span></a>`
                      )
                      .join("");
                    return `<div class="nx-mega-subnested">
                      <a class="nx-mega-sublink nx-has-deep" href="${sub.href}"><span class="nx-mega-subdot" aria-hidden="true"></span><span>${sub.title}</span><span class="nx-sub-caret" aria-hidden="true">›</span></a>
                      <div class="nx-mega-deeplist">${deepHtml}</div>
                    </div>`;
                  }
                  return `<a class="nx-mega-sublink" href="${sub.href}"><span class="nx-mega-subdot" aria-hidden="true"></span><span>${sub.title}</span></a>`;
                })
                .join("");
              return `<div class="nx-mega-nested">
                <div class="nx-mega-nested-head">
                  <a class="nx-mega-link${
                    isCurr ? " is-current" : ""
                  }" href="${item.href}"${itemAttrs}>
                    <span class="nx-mega-dot" aria-hidden="true"></span>
                    <span class="nx-mega-copy">
                      <strong>${item.title}</strong>
                      <span>${item.desc}</span>
                    </span>
                  </a>
                  <button type="button" class="nx-nested-toggle" aria-expanded="false" aria-label="Toggle ${item.title} options">${CHEVRON_SVG}</button>
                </div>
                <div class="nx-mega-sublist">${subItemsHtml}</div>
              </div>`;
            }
            return `<a class="nx-mega-link${
              isCurr ? " is-current" : ""
            }" href="${item.href}"${itemAttrs}>
              <span class="nx-mega-dot" aria-hidden="true"></span>
              <span class="nx-mega-copy">
                <strong>${item.title}</strong>
                <span>${item.desc}</span>
              </span>
              <span class="nx-mega-arrow" aria-hidden="true">→</span>
            </a>`;
          })
          .join("");
        return `<div class="nx-mega-panel" id="nx-panel-${entry.id}" data-nx-panel="${entry.id}" role="region" aria-label="${entry.label} links">
          <div class="nx-mega-meta">
            <span class="nx-mega-label"><span class="nx-live-dot" aria-hidden="true"></span>${entry.label}</span>
            <span class="nx-mega-hint">${entry.hint}</span>
          </div>
          <div class="nx-mega-grid${
            entry.items.length === 4 ? " is-2col" : ""
          }">${linksHtml}</div>
        </div>`;
      })
      .join("");

    const mobileGroupsHtml = MENU.map((entry) => {
      const isActive = entry.id === activeId;
      if (entry.items) {
        const subHtml = entry.items
          .map((item) => {
            const isCurr = item.href.toLowerCase() === currentFile;
            const itemAttrs = item.target
              ? ` target="${item.target}"${
                  item.rel ? ` rel="${item.rel}"` : ""
                }`
              : "";
            const nestedMob =
              Array.isArray(item.children) && item.children.length
                ? `<div class="nx-mob-nested">${item.children
                    .map((sub) => {
                      const deepMob =
                        Array.isArray(sub.children) && sub.children.length
                          ? `<div class="nx-mob-nested">${sub.children
                              .map(
                                (d) =>
                                  `<a class="nx-mob-sublink" href="${d.href}">${d.title}</a>`
                              )
                              .join("")}</div>`
                          : "";
                      return `<a class="nx-mob-sublink" href="${sub.href}">${sub.title}</a>${deepMob}`;
                    })
                    .join("")}</div>`
                : "";
            return `<a class="nx-mob-link${
              isCurr ? " is-current" : ""
            }" href="${item.href}"${itemAttrs}><span class="nx-mega-dot" aria-hidden="true"></span><span>${
              item.title
            }</span></a>${nestedMob}`;
          })
          .join("");
        return `<div class="nx-mob-group${isActive ? " is-open" : ""}">
          <button type="button" class="nx-mob-trigger${
            isActive ? " is-active" : ""
          }" aria-expanded="${isActive ? "true" : "false"}">
            <span>${entry.label}</span>${CHEVRON_SVG}
          </button>
          <div class="nx-mob-sub">${subHtml}</div>
        </div>`;
      }
      const attrs = entry.target
        ? ` target="${entry.target}"${
            entry.rel ? ` rel="${entry.rel}"` : ""
          }`
        : "";
      return `<div class="nx-mob-group">
        <a class="nx-mob-trigger${isActive ? " is-active" : ""}" href="${
        entry.href
      }"${attrs}>${entry.label}</a>
      </div>`;
    }).join("");

    header.classList.add("nx-nav-ready", "nx-nav-compact");
    header.innerHTML = `
      <div class="nx-nav-inner">
        <a class="nx-brand" href="${
          currentFile === "index.html" ||
          currentFile === "manufacturing-engineering.html" ||
          currentFile === ""
            ? "#home"
            : "index.html"
        }">
          <span class="nx-logo"><img src="assets/nexoravc-logo-mark.svg" alt="" width="28" height="24"></span>
          <span>NEXORAVC<small>OPEN INDUSTRIAL DIGITAL PLATFORM</small></span>
        </a>
        <nav class="nx-nav-track" aria-label="Primary navigation">
          <span class="nx-nav-pill" aria-hidden="true"></span>
          ${desktopItemsHtml}
        </nav>
        <div class="nx-nav-actions">
          <a class="nx-cta-btn nx-magnetic" href="${ctaHref}">${ctaText}</a>
          <a class="nx-demo-btn${
            currentFile === "iot-platform.html" ? " is-active" : ""
          }" href="iot-platform.html">Demo IOT Projects</a>
          <button type="button" class="nx-burger" aria-label="Toggle navigation menu" aria-expanded="false">
            <span class="nx-burger-lines" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
        </div>
      </div>
      <div class="nx-mega-wrap" aria-hidden="true">
        <div class="nx-mega-glow" aria-hidden="true"></div>
        <div class="nx-mega-inner">${megaPanelsHtml}</div>
      </div>
      <div class="nx-mobile-drawer" aria-hidden="true">
        ${mobileGroupsHtml}
        <a class="nx-cta-btn nx-mob-cta" href="${ctaHref}">${ctaText}</a>
        <a class="nx-demo-btn nx-mob-demo${
          currentFile === "iot-platform.html" ? " is-active" : ""
        }" href="iot-platform.html">Demo IOT Projects</a>
      </div>
    `;

    // Gliding pill highlight across top nav items
    const track = header.querySelector(".nx-nav-track");
    const pill = header.querySelector(".nx-nav-pill");
    const items = Array.from(header.querySelectorAll(".nx-nav-item"));
    const triggers = Array.from(header.querySelectorAll("[data-nx-trigger]"));
    const megaWrap = header.querySelector(".nx-mega-wrap");
    const megaGlow = header.querySelector(".nx-mega-glow");
    const panels = Array.from(header.querySelectorAll(".nx-mega-panel"));
    const activeItem = header.querySelector(".nx-nav-item.is-active");

    header.querySelectorAll(".nx-mega-nested").forEach((wrap) => {
      const toggle = wrap.querySelector(".nx-nested-toggle");
      if (!toggle) return;
      toggle.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isOpen = wrap.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });

    function movePillTo(el) {
      if (!el || !pill || !track) return;
      const trackRect = track.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      if (elRect.width === 0) return;
      pill.style.width = `${elRect.width}px`;
      pill.style.transform = `translateX(${elRect.left - trackRect.left}px)`;
      pill.style.opacity = "1";
    }

    function resetPill() {
      if (openPanelId) {
        const openTrigger = header.querySelector(
          `[data-nx-trigger="${openPanelId}"]`
        );
        if (openTrigger) {
          movePillTo(openTrigger);
          return;
        }
      }
      if (activeItem) {
        movePillTo(activeItem);
      } else if (pill) {
        pill.style.opacity = "0";
      }
    }

    let openPanelId = null;
    let closeTimer = null;
    let openTimer = null;

    function openPanel(id) {
      clearTimeout(closeTimer);
      openPanelId = id;
      megaWrap.classList.add("is-open");
      megaWrap.setAttribute("aria-hidden", "false");
      triggers.forEach((btn) => {
        const match = btn.getAttribute("data-nx-trigger") === id;
        btn.classList.toggle("is-open", match);
        btn.setAttribute("aria-expanded", match ? "true" : "false");
        if (match) {
          movePillTo(btn);
          const hdrRect = header.getBoundingClientRect();
          const btnRect = btn.getBoundingClientRect();
          const panelW = megaWrap.offsetWidth || 300;
          const desiredLeft = btnRect.left - hdrRect.left;
          const maxLeft = Math.max(12, hdrRect.width - panelW - 12);
          megaWrap.style.left = `${Math.max(12, Math.min(desiredLeft, maxLeft))}px`;
        }
      });
      panels.forEach((panel) => {
        panel.classList.toggle(
          "is-active",
          panel.getAttribute("data-nx-panel") === id
        );
      });
    }

    function closePanel(immediate) {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      const run = () => {
        openPanelId = null;
        megaWrap.classList.remove("is-open");
        megaWrap.setAttribute("aria-hidden", "true");
        triggers.forEach((btn) => {
          btn.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
        });
        panels.forEach((p) => p.classList.remove("is-active"));
        resetPill();
      };
      if (immediate) run();
      else closeTimer = setTimeout(run, 160);
    }

    items.forEach((el) => {
      const trigId = el.getAttribute("data-nx-trigger");
      el.addEventListener("mouseenter", () => {
        clearTimeout(closeTimer);
        movePillTo(el);
        if (trigId) {
          clearTimeout(openTimer);
          if (openPanelId && openPanelId !== trigId) {
            openPanel(trigId);
          } else {
            openTimer = setTimeout(() => openPanel(trigId), 65);
          }
        } else {
          // Hovering a plain link (Home / Contact) smoothly closes dropdown
          closePanel(true);
          movePillTo(el);
        }
      });

      el.addEventListener("focus", () => {
        movePillTo(el);
      });

      if (trigId) {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          if (openPanelId === trigId) closePanel(true);
          else openPanel(trigId);
        });
      }
    });

    track.addEventListener("mouseleave", () => {
      clearTimeout(openTimer);
      closeTimer = setTimeout(() => {
        if (!megaWrap.matches(":hover")) closePanel(true);
      }, 150);
    });

    megaWrap.addEventListener("mouseenter", () => {
      clearTimeout(closeTimer);
    });

    megaWrap.addEventListener("mouseleave", () => {
      closePanel(false);
    });

    // Cursor spotlight inside the open mega-menu panel
    if (finePointer && !prefersReduced) {
      megaWrap.addEventListener("pointermove", (e) => {
        const rect = megaWrap.getBoundingClientRect();
        megaGlow.style.left = `${e.clientX - rect.left}px`;
        megaGlow.style.top = `${e.clientY - rect.top}px`;
      });
    }

    header.addEventListener("mouseleave", () => {
      closePanel(false);
      resetPill();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closePanel(true);
        setMobileOpen(false);
      }
    });

    document.addEventListener("click", (e) => {
      if (!header.contains(e.target)) {
        closePanel(true);
        setMobileOpen(false);
      }
    });

    // Mobile drawer
    const burger = header.querySelector(".nx-burger");
    const drawer = header.querySelector(".nx-mobile-drawer");
    function setMobileOpen(open) {
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
    }

    burger.addEventListener("click", (e) => {
      e.stopPropagation();
      setMobileOpen(!drawer.classList.contains("is-open"));
    });

    drawer.querySelectorAll("button.nx-mob-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const grp = btn.closest(".nx-mob-group");
        const willOpen = !grp.classList.contains("is-open");
        grp.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
    });

    // Initial pill position & resize sync (no slide-in flash on load)
    if (pill) {
      const prevTransition = pill.style.transition;
      pill.style.transition = "none";
      resetPill();
      pill.offsetHeight; // force layout before restoring transition
      requestAnimationFrame(() => {
        pill.style.transition = prevTransition;
      });
    }
    window.addEventListener("resize", () => requestAnimationFrame(resetPill));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => requestAnimationFrame(resetPill));
    }

    // Scrolled glass elevation
    const onScroll = () => {
      header.classList.toggle("nx-scrolled", window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initHeroEnhancements() {
    // Pulsing status pill badge matching video
    document.querySelectorAll(".hero .eyebrow").forEach((eyebrow) => {
      if (!eyebrow.classList.contains("nx-status-badge")) {
        eyebrow.classList.add("nx-status-badge");
        const dot = document.createElement("span");
        dot.className = "nx-live-dot";
        dot.setAttribute("aria-hidden", "true");
        eyebrow.prepend(dot);
      }
    });

    // Ambient cursor orb inside .hero and .connect sections
    if (finePointer && !prefersReduced) {
      document.querySelectorAll(".hero, .connect").forEach((section) => {
        section.classList.add("nx-ambient-host");
        const orb = document.createElement("span");
        orb.className = "nx-ambient-orb";
        orb.setAttribute("aria-hidden", "true");
        section.prepend(orb);

        let tx = 0,
          ty = 0,
          cx = 0,
          cy = 0,
          raf = null;

        function tick() {
          cx += (tx - cx) * 0.11;
          cy += (ty - cy) * 0.11;
          orb.style.transform = `translate3d(${cx - 290}px, ${cy - 290}px, 0)`;
          if (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) {
            raf = requestAnimationFrame(tick);
          } else {
            raf = null;
          }
        }

        section.addEventListener("pointermove", (e) => {
          const rect = section.getBoundingClientRect();
          tx = e.clientX - rect.left;
          ty = e.clientY - rect.top;
          if (!section.classList.contains("is-hovered")) {
            cx = tx;
            cy = ty;
            section.classList.add("is-hovered");
          }
          if (!raf) raf = requestAnimationFrame(tick);
        });

        section.addEventListener("pointerleave", () => {
          section.classList.remove("is-hovered");
        });
      });
    }

    // Full-width cross-fading industrial slideshow across the entire hero section
    const heroSlider = document.querySelector(".hero.nx-full-hero-slider");
    if (heroSlider) {
      const heroImages = [
        "assets/hero-slide-1.jpg",
        "assets/hero-slide-2.jpg",
        "assets/hero-slide-3.jpg",
        "assets/hero-slide-4.jpg",
        "assets/hero-slide-5.jpg",
      ];

      const layers = heroImages.map((src, i) => {
        const layer = document.createElement("div");
        layer.className = "nx-hero-bg-layer" + (i === 0 ? " is-active" : "");
        layer.style.backgroundImage = `url('${src}')`;
        layer.setAttribute("aria-hidden", "true");
        heroSlider.prepend(layer);
        return layer;
      });

      const scrim = document.createElement("div");
      scrim.className = "nx-hero-scrim";
      scrim.setAttribute("aria-hidden", "true");
      heroSlider.insertBefore(scrim, heroSlider.querySelector(".container"));

      if (!prefersReduced && layers.length > 1) {
        let idx = 0;
        setInterval(() => {
          layers[idx].classList.remove("is-active");
          idx = (idx + 1) % layers.length;
          layers[idx].classList.add("is-active");
        }, 5000);
      }
    }

    // Gentle hover lift without nested 3D plane clipping clicks on hero links
    const heroVisual = document.querySelector(".hero-visual");
    if (heroVisual) {
      heroVisual.classList.add("nx-crossfade");
    }
  }

  function initSpotlightAndTilt() {
    const lightSelectors = [".card", ".feature", ".layer.blue", ".layer.neutral"];
    const darkSelectors = [
      ".tile",
      ".archnode",
      ".protocol",
      ".step",
      ".metric",
      ".layer.dark",
      ".layer.deep",
      ".layer.teal",
    ];
    const photoSelectors = [".industry"];

    function attachSpotlight(el, theme, maxTilt) {
      if (theme === "photo") {
        el.classList.add("nx-spot-photo");
      } else {
        el.classList.add("nx-spot", theme === "dark" ? "nx-spot-dark" : "nx-spot-light");
      }

      if (!finePointer) return;

      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);

        if (!prefersReduced && maxTilt > 0) {
          const px = x / rect.width - 0.5;
          const py = y / rect.height - 0.5;
          const rx = (-py * maxTilt).toFixed(2);
          const ry = (px * maxTilt).toFixed(2);
          el.style.transform = `perspective(720px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        }
      });

      el.addEventListener("pointerleave", () => {
        if (!prefersReduced && maxTilt > 0) {
          el.style.transform = "";
        }
      });
    }

    lightSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        attachSpotlight(el, "light", 5.5);
      });
    });

    darkSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        const tilt = el.classList.contains("tile") ? 8.5 : 5;
        attachSpotlight(el, "dark", tilt);
      });
    });

    photoSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        attachSpotlight(el, "photo", 4.5);
      });
    });

    // Make full "Explore Solutions" and "Blogs" cards clickable while keeping semantic <a>
    document.querySelectorAll("#more-solutions .card, #blogs .card").forEach((card) => {
      const link = card.querySelector("h3 a");
      if (!link) return;
      card.style.cursor = "pointer";
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        window.location.href = link.getAttribute("href");
      });
    });
  }

  function initArchitectureFocus() {
    document.querySelectorAll(".architecture").forEach((container) => {
      const nodes = container.querySelectorAll(".archnode");
      nodes.forEach((node) => {
        node.addEventListener("pointerenter", () => {
          container.classList.add("has-node-hover");
          node.classList.add("is-node-hovered");
        });
        node.addEventListener("pointerleave", () => {
          container.classList.remove("has-node-hover");
          node.classList.remove("is-node-hovered");
        });
      });
    });

    document.querySelectorAll(".layers").forEach((container) => {
      const layers = container.querySelectorAll(".layer");
      layers.forEach((layer) => {
        layer.addEventListener("pointerenter", () => {
          container.classList.add("has-node-hover");
          layer.classList.add("is-node-hovered");
        });
        layer.addEventListener("pointerleave", () => {
          container.classList.remove("has-node-hover");
          layer.classList.remove("is-node-hovered");
        });
      });
    });
  }

  function initMagneticButtons() {
    const buttons = document.querySelectorAll(".btn, .nx-cta-btn");
    buttons.forEach((btn) => {
      btn.classList.add("nx-magnetic");
      if (!finePointer || prefersReduced) return;

      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
        const cx = Math.max(-7, Math.min(7, dx));
        const cy = Math.max(-5, Math.min(5, dy));
        btn.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      });

      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  function initSocialFooter() {
    const adminSvg =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10 11V9a2 2 0 1 1 4 0v2"/></svg>';
    const linkedinSvg =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.44v6.3zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>';
    const whatsappSvg =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.9 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.87 11.87 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41z"/></svg>';
    const mailSvg =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4.24-8 5-8-5V6l8 5 8-5v2.24z"/></svg>';
    const gmailSvg =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M1.5 8.9v9.6c0 .83.67 1.5 1.5 1.5h2.5v-8.1l-4-3z"/><path fill="#34A853" d="M18.5 20H21c.83 0 1.5-.67 1.5-1.5V8.9l-4 3V20z"/><path fill="#FBBC04" d="M18.5 6.75v5.15l4-3V6.8c0-1.26-1.44-1.97-2.45-1.21L18.5 6.75z"/><path fill="#EA4335" d="M5.5 11.9V6.75L12 11.6l6.5-4.85v5.15L12 16.75 5.5 11.9z"/><path fill="#C5221F" d="M1.5 6.8v2.1l4 3V6.75L3.95 5.59C2.94 4.83 1.5 5.54 1.5 6.8z"/></svg>';
    const globeSvg =
      '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
    const pinSvg =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>';
    const phoneSvg =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>';

    // Unified site-wide footer (replaces existing footer or appends on pages without one)
    const year = new Date().getFullYear();
    const footerHtml = `
      <div class="nx-footer-inner">
        <div class="nx-footer-grid">
          <div>
            <a class="nx-footer-brand" href="index.html">
              <span class="nx-logo"><img src="assets/nexoravc-logo-mark.svg" alt="" width="28" height="24"></span>
              <span>NEXORAVC<small>OPEN INDUSTRIAL DIGITAL PLATFORM</small></span>
            </a>
            <ul class="nx-footer-contact-list">
              <li>
                <span class="nx-footer-contact-ico" aria-hidden="true">${phoneSvg}</span>
                <a href="tel:+918920119581">+91 89201 19581</a>
              </li>
              <li>
                <span class="nx-footer-contact-ico" aria-hidden="true">${mailSvg}</span>
                <a href="mailto:nexoravc@gmail.com">nexoravc@gmail.com</a>
              </li>
              <li>
                <span class="nx-footer-contact-ico is-stroke" aria-hidden="true">${globeSvg}</span>
                <a href="https://www.nexoravc.com" target="_blank" rel="noopener noreferrer">www.nexoravc.com</a>
              </li>
              <li>
                <span class="nx-footer-contact-ico" aria-hidden="true">${linkedinSvg}</span>
                <a href="https://www.linkedin.com/company/nexora-vc/posts/" target="_blank" rel="noopener noreferrer">nexoravc</a>
              </li>
              <li class="is-address">
                <span class="nx-footer-contact-ico" aria-hidden="true">${pinSvg}</span>
                <span>6th Floor, Tower B,<br>Bhutani Alphathum, Sector 90,<br>Noida, Uttar Pradesh &ndash; 201305</span>
              </li>
            </ul>
            <p class="nx-footer-desc">Connecting manufacturing operations, equipment, enterprise systems and AI-powered business applications.</p>
          </div>
          <div>
            <h4>Platform</h4>
            <div class="nx-footer-links">
              <a href="enterprise-software-development.html">Enterprise Software Development</a>
              <a href="nexoravc-enquiry-page.html">Talent Acquisition</a>
              <a href="index.html">Industrial Automation &amp; Digital Transformation</a>
              <a href="training.html">Training &amp; Development</a>
            </div>
          </div>
          <div>
            <h4>Demos &amp; Contact</h4>
            <div class="nx-footer-links">
              <a href="iot-platform.html">Live IoT Platform</a>
              <a href="nexoravc_restaurant_management_demo.html">AI Restaurant Management</a>
              <a href="hrms-portal.html">AI HRMS Portal</a>
              <a href="nexoravc-pharmacy-platform.html">NexoraVC Pharmacy Platform</a>
              <a href="ai-learning-management-system.html">AI Learning Management System</a>
              <a href="about-us.html">About Us</a>
              <a href="mailto:nexoravc@gmail.com">nexoravc@gmail.com</a>
            </div>
          </div>
        </div>
        <div class="nx-footer-bottom">
          <div class="nx-footer-copy">© ${year} NEXORAVC PRIVATE LIMITED. All rights reserved.</div>
          <div class="nx-footer-socials">
            <a class="nx-footer-soc-btn nx-admin" href="admin.html" aria-label="Open NexoraVC Admin Login Page">
              ${adminSvg}<span>Admin</span>
            </a>
            <a class="nx-footer-soc-btn nx-linkedin" href="https://www.linkedin.com/company/nexora-vc/posts/" target="_blank" rel="noopener noreferrer" aria-label="NexoraVC on LinkedIn">
              ${linkedinSvg}<span>LinkedIn</span>
            </a>
            <a class="nx-footer-soc-btn nx-whatsapp" href="https://wa.me/918920119581" target="_blank" rel="noopener noreferrer" aria-label="NexoraVC on WhatsApp">
              ${whatsappSvg}<span>WhatsApp</span>
            </a>
            <a class="nx-footer-soc-btn nx-mail" href="mailto:nexoravc@gmail.com" aria-label="Email NexoraVC at nexoravc@gmail.com">
              ${gmailSvg}<span>Mail</span>
            </a>
          </div>
        </div>
      </div>
    `;

    let footerEl = document.querySelector("footer.footer, footer.nx-unified-footer");
    if (footerEl) {
      footerEl.className = "nx-unified-footer";
      if (!footerEl.id) footerEl.id = "footer-contact";
      footerEl.innerHTML = footerHtml;
    } else {
      footerEl = document.createElement("footer");
      footerEl.className = "nx-unified-footer";
      footerEl.id = "footer-contact";
      footerEl.innerHTML = footerHtml;
      document.body.appendChild(footerEl);
    }

    if (!document.querySelector(".nx-social-rail")) {
      const rail = document.createElement("aside");
      rail.className = "nx-social-rail";
      rail.setAttribute("aria-label", "Connect with NexoraVC");
      rail.innerHTML = `
        <a class="nx-social-rail-btn nx-linkedin" href="https://www.linkedin.com/company/nexora-vc/posts/" target="_blank" rel="noopener noreferrer" aria-label="NexoraVC on LinkedIn">
          ${linkedinSvg}
          <span class="nx-social-rail-tip">LinkedIn</span>
        </a>
        <a class="nx-social-rail-btn nx-whatsapp" href="https://wa.me/918920119581" target="_blank" rel="noopener noreferrer" aria-label="NexoraVC on WhatsApp">
          ${whatsappSvg}
          <span class="nx-social-rail-tip">WhatsApp</span>
        </a>
        <a class="nx-social-rail-btn nx-mail" href="mailto:nexoravc@gmail.com" aria-label="Email NexoraVC at nexoravc@gmail.com">
          ${gmailSvg}
          <span class="nx-social-rail-tip">Mail</span>
        </a>
      `;
      document.body.appendChild(rail);
    }
  }

  function loadRagAssistant() {
    if (window.__nxRagInitialized || document.getElementById("nx-rag-script")) return;
    const script = document.createElement("script");
    script.id = "nx-rag-script";
    script.src = "rag-assistant.js";
    script.defer = true;
    document.body.appendChild(script);
  }

  function init() {
    initNavbar();
    initHeroEnhancements();
    initSpotlightAndTilt();
    initArchitectureFocus();
    initMagneticButtons();
    initSocialFooter();
    loadRagAssistant();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
