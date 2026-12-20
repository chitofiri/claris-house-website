/* ==========================================================================
   Clarus House — Interactive UI, Pathway Finder, Modals, Accessibility & Forms
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "clarus_comfort_prefs_v1";
  const BUSINESS_EMAIL = "family@clarushouse.co.uk";
  // Direct form-to-email AJAX endpoint (no mail app needed).
  // After hosting live, the first submission sends a one-time activation link to family@clarushouse.co.uk.
  const FORM_ENDPOINT = `https://formsubmit.co/ajax/${BUSINESS_EMAIL}`;

  const SERVICE_DETAILS = {
    "supervised-family-time": {
      category: "Family Time Services",
      image: "assets/images/supervised-play.jpg",
      imageAlt: "Parent and child drawing together during supervised family time",
      title: "Supervised Family Time – Safe Spaces, Stronger Bonds",
      summary:
        "Our service provides a safe, supportive, and neutral environment for supervised family time. Our goal is to help children maintain healthy, positive relationships with their loved ones while ensuring their emotional and physical well-being.",
      bullets: [
        "Delivered by trained, DBS-checked staff with compassion and professionalism",
        "Suitable for court-ordered or parent-arranged sessions",
        "Objective, factual observation notes available for court or care planning",
        "Homely, child-friendly rooms open 7 days a week (9am – 7pm)"
      ],
      ctaText: "Refer for Supervised Family Time",
      ctaHref: "referrals.html?service=Supervised%20Family%20Time"
    },
    "community-family-time": {
      category: "Family Time Services",
      image: "assets/images/community-walk.jpg",
      imageAlt: "Family walking together along a green park pathway",
      title: "Community Family Time – Spending Time in Everyday Places",
      summary:
        "Our Supervised Family Time in the Community service allows children to spend time with their loved ones in familiar public spaces—such as parks, cafés, or activity centres—while still receiving the support and oversight of our trained staff.",
      bullets: [
        "Helps families create natural, shared experiences outside a contact room",
        "Trained worker oversight ensures safety, structure, and child wellbeing",
        "Flexible scheduling across agreed locations in-county and out-of-county",
        "Accurate session records maintained for professionals and courts"
      ],
      ctaText: "Refer for Community Family Time",
      ctaHref: "referrals.html?service=Community%20Family%20Time"
    },
    "supported-family-time": {
      category: "Family Time Services",
      image: "assets/images/supported-play.jpg",
      imageAlt: "Parent and child enjoying supported play together",
      title: "Supported Family Time – Building Confidence in Family Time",
      summary:
        "A welcoming and child-focused space where children spend time with their loved ones in a safe and neutral environment, with staff on hand to provide reassurance when needed while encouraging families to manage their own interactions naturally.",
      bullets: [
        "Encourages confidence and natural parent-child interaction",
        "Staff nearby for gentle reassurance rather than continuous one-to-one observation",
        "Neutral, calm, child-centred rooms with age-appropriate toys and activities",
        "Supports progression towards independent arrangements where safe"
      ],
      ctaText: "Enquire About Supported Family Time",
      ctaHref: "referrals.html?service=Supported%20Family%20Time"
    },
    "hospital-family-time": {
      category: "Family Time Services",
      image: "assets/images/hospital-care.jpg",
      imageAlt: "Caring hand-holding support during a hospital family visit",
      title: "Hospital Family Time",
      summary:
        "Dedicated, supervised family time within hospital settings when safeguarding or support arrangements are required, ensuring every visit is calm, safe, and tailored to the child’s medical and emotional needs.",
      bullets: [
        "Close coordination with hospital staff, local authorities, and families",
        "Delivered by experienced, non-judgemental family workers",
        "Sensitive to clinical routines, privacy, and emotional wellbeing",
        "Clear factual documentation where required"
      ],
      ctaText: "Arrange Hospital Family Time",
      ctaHref: "referrals.html?service=Hospital%20Family%20Time"
    },
    "transportation-services": {
      category: "Family Time Services",
      image: "assets/images/transport-journey.jpg",
      imageAlt: "Child looking peacefully out of a car window during safe transport",
      title: "Transportation Services",
      summary:
        "Safe, reliable door-to-door transportation to and from family time sessions and agreed community locations, carried out by experienced, DBS-checked family workers.",
      bullets: [
        "Removes travel barriers and prevents unnecessary conflict during handovers",
        "Calm, child-focused approach so every child feels settled and safe",
        "Accurate journey and handover observations recorded for court or local authority",
        "Available 7 days a week between 9am and 7pm"
      ],
      ctaText: "Book Transportation Support",
      ctaHref: "referrals.html?service=Transportation%20Services"
    },
    "supported-handover": {
      category: "Family Time Services",
      image: "assets/images/homely-room.jpg",
      imageAlt: "Calm, neutral Clarus House room for stress-free handovers",
      title: "Supported Handover – Safe and Stress-Free Transitions",
      summary:
        "A safe, neutral, and structured way for children to move between parents or caregivers when direct contact between adults is not appropriate or safe—with minimal stress and zero direct adult interaction.",
      bullets: [
        "Staggered arrival and departure in a calm, neutral setting",
        "Trained staff facilitate smooth, conflict-free child transitions",
        "Supports both court-ordered and mutually agreed arrangements",
        "Promotes consistency and emotional safety for children"
      ],
      ctaText: "Refer for Supported Handover",
      ctaHref: "referrals.html?service=Supported%20Handover"
    },
    "virtual-family-time": {
      category: "Family Time Services",
      image: "assets/images/virtual-call.jpg",
      imageAlt: "Laptop setup for supported virtual family time sessions",
      title: "Virtual Family Time – Staying Connected Wherever You Are",
      summary:
        "Meaningful online family time via secure platforms when distance, health concerns, or interim safeguarding arrangements prevent in-person meetings.",
      bullets: [
        "Actively supported by a Clarus House worker to keep interactions positive",
        "Safe, moderated, and focused on the child’s engagement and comfort",
        "Flexible scheduling across evenings and weekends (9am – 7pm)",
        "Helps preserve continuity of relationships across distances"
      ],
      ctaText: "Schedule Virtual Contact",
      ctaHref: "referrals.html?service=Virtual%20Family%20Time"
    },
    "indirect-family-time": {
      category: "Indirect Services",
      image: "assets/images/indirect-letters.jpg",
      imageAlt: "Children crafting family keepsake cards together at a wooden table",
      title: "Indirect Services (Letterbox Contact)",
      summary:
        "When face-to-face family time is not appropriate or possible, our indirect contact (letterbox) service offers a safe, neutral way for children to stay in touch with parents and family members. We carefully review and pass on letters, cards, emails, photographs, gifts, and recorded messages in line with court orders or care plans, keeping addresses confidential and maintaining clear records for parents, local authorities, and the court.",
      bullets: [
        "All letters, cards, emails, photographs, gifts, and recorded messages carefully reviewed",
        "Aligned strictly with court orders and local authority care plans",
        "Keeps residential addresses strictly confidential at all times",
        "Clear, reliable records maintained for parents, local authorities, and the court"
      ],
      ctaText: "Enquire About Indirect Services",
      ctaHref: "referrals.html?service=Indirect%20Services"
    },
    "farewell-sessions": {
      category: "Family Time Services",
      image: "assets/images/children-smiling.jpg",
      imageAlt: "Calm, supportive environment for Farewell and Wish You Well sessions",
      title: "Farewell and Wish You Well Sessions",
      summary:
        "Clarus House offers carefully planned and sensitively managed farewell and wish you well sessions, delivered by trained and experienced family workers. We understand how emotional these moments can be, so we create a calm, supportive environment where children and parents can share meaningful time together. Each session is thoughtfully prepared to include lasting keepsakes—such as letters to children, photographs, and shared activities—that both parents and children can keep, while ensuring every child’s emotional wellbeing remains the top priority.",
      bullets: [
        "Carefully planned and sensitively managed by trained, experienced family workers",
        "Calm, supportive environment centred on each child’s emotional wellbeing",
        "Lasting keepsakes prepared—including letters to children, photographs, and shared activities",
        "Both parents and children receive meaningful keepsake memories to hold on to"
      ],
      ctaText: "Refer for a Farewell Session",
      ctaHref: "referrals.html?service=Farewell%20and%20Wish%20You%20Well%20Sessions"
    },
    "room-hire": {
      category: "Centre Facilities",
      image: "assets/images/homely-room.jpg",
      imageAlt: "Homely, confidential room hire space at Clarus House",
      title: "Room Hire",
      summary:
        "Clarus House offers calm, homely, and confidential room hire for social workers, local authority teams, legal professionals, CAFCASS officers, and partner agencies needing a neutral space to meet with children and families. Each room is child-friendly, welcoming, and designed to support safe, comfortable conversations, with age-appropriate toys, seating, and basic refreshment facilities available. Suitable for professional meetings, assessments, direct work, or supported family sessions without full supervision, our spaces can be booked flexibly seven days a week to suit urgent and planned arrangements.",
      bullets: [
        "Calm, homely, confidential rooms for Social Workers, Local Authorities, CAFCASS & Legal Professionals",
        "Child-friendly spaces with age-appropriate toys, comfortable seating, and refreshment facilities",
        "Ideal for professional meetings, assessments, direct work, or supported sessions without full supervision",
        "Flexible booking seven days a week (9am – 7pm) for urgent or planned arrangements"
      ],
      ctaText: "Book Room Hire",
      ctaHref: "referrals.html?service=Room%20Hire"
    },
    "respite-support": {
      category: "Flexible Respite Support",
      image: "assets/images/parenting-park.jpg",
      imageAlt: "Child enjoying safe, fun Flexible Respite Support outdoors",
      title: "Flexible Respite Support",
      summary:
        "Clarus House offers calm, reliable respite support for all foster carers, regardless of a child’s needs, as well as for parents caring for children with additional needs. Having a trusted, planned break helps carers and parents recharge while knowing their child is safe, understood, and well cared for. Delivered by experienced, neurodiverse-aware staff, each respite session can take place at our warm, sensory-considerate house, in the family’s own home, or out in the community. Every session is tailored to the individual child’s routines, communication style, and comfort needs. Whether it is a few hours during the day, after school, or at weekends, we focus on creating positive, engaging experiences that support each child’s wellbeing while giving foster carers and parents peace of mind. Operating 7 days a week, our flexible respite service can be arranged on a regular or ad-hoc basis in partnership with families, foster carers, and local authorities.",
      bullets: [
        "Safe, fun breaks and adventures—at Clarus House, at home, or out and about!",
        "Available for all foster carers regardless of a child’s needs, and parents caring for children with additional needs",
        "Delivered by experienced, neurodiverse-aware staff tailored to routines, communication style, and comfort needs",
        "Regular or ad-hoc daytime, after-school, or weekend sessions 7 days a week (9am – 7pm)"
      ],
      ctaText: "Refer for Respite Support",
      ctaHref: "referrals.html?service=Flexible%20Respite%20Support"
    },
    "parenting-programmes": {
      category: "Parenting Programmes, Interventions and Direct Work",
      image: "assets/images/reading-together.jpg",
      imageAlt: "Mother and child reading together on a cosy carpet",
      title: "Structured Programmes and Bespoke Sessions",
      summary:
        "Clarus House delivers structured parenting programmes, targeted interventions, and direct work designed to empower parents and promote safe, positive outcomes for children.",
      bullets: [
        "Core courses: Freedom Programme Training, Triple P Programme Training, Independent Living Skills for Parents, Parenting Skills and Observations, Tailored Parenting Interventions and Direct Work Sessions, and Outreach Support",
        "Tailor-made to address alcohol and substance misuse, domestic violence, mental health difficulties, learning disabilities, and other safeguarding concerns",
        "Adapted for neurodiverse parents (autism, ADHD, dyslexia, and sensory needs)",
        "Factual completion & progress reports evidencing meaningful engagement for the court"
      ],
      ctaText: "Refer for Parenting Programmes",
      ctaHref: "referrals.html?service=Parenting%20Programmes"
    },
    "neurodiversity-support": {
      category: "Neurodiversity",
      image: "assets/images/neurodiversity-art.jpg",
      imageAlt: "Calm creative activity supporting neurodiverse parents and children",
      title: "Supporting Neurodiverse Parents",
      summary:
        "At Clarus House, we have a specialist service accepting both professional referrals and self-referrals for parents with neurodiverse needs, including autism, ADHD, dyslexia, and other neurodevelopmental differences. We understand that standard parenting approaches and assessments do not always reflect how neurodiverse parents learn, process information, or communicate. We welcome referrals for specialist parenting support and tailored work designed to build parenting capacity. Our team adapts the environment, communication methods, and pace of sessions to match each parent’s sensory profile and learning style. By providing clear, structured, and practical interventions, we enable parents to develop their skills, build confidence, and demonstrate their ability to care for their children safely. If you are a professional looking to make a referral, or a neurodiverse parent wishing to self-refer for specialist parenting support, assessments, or targeted capacity-building work, please get in touch with our team to discuss your needs and how we can accommodate them.",
      bullets: [
        "Specialist service accepting both professional referrals and self-referrals",
        "Tailored for autism, ADHD, dyslexia, and other neurodevelopmental differences",
        "Environment, communication methods, and pace adapted to each parent’s sensory profile and learning style",
        "Clear, structured, practical interventions and targeted capacity-building work"
      ],
      ctaText: "Refer for Neurodiverse Support",
      ctaHref: "referrals.html?service=Neurodiverse%20Support"
    }
  };

  /* ------------------------------------------------------------------------
     1. Comfort & Accessibility Preferences
     ------------------------------------------------------------------------ */
  function loadComfortPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      applyComfortPrefs(saved);
    } catch (_) {}
  }

  function applyComfortPrefs(prefs) {
    const root = document.documentElement;
    const map = {
      calm: "comfort-calm",
      dyslexia: "comfort-dyslexia",
      warm: "comfort-warm",
      contrast: "comfort-contrast"
    };
    Object.keys(map).forEach((key) => {
      const active = Boolean(prefs[key]);
      root.classList.toggle(map[key], active);
      const btn = document.querySelector(`[data-comfort-toggle="${key}"]`);
      if (btn) btn.setAttribute("aria-pressed", String(active));
    });
  }

  function saveComfortPref(key, value) {
    let prefs = {};
    try {
      prefs = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (_) {
      prefs = {};
    }
    prefs[key] = value;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (_) {}
    applyComfortPrefs(prefs);
  }

  function initComfortPanel() {
    loadComfortPrefs();
    const toggleBtn = document.getElementById("comfortMenuBtn");
    const panel = document.getElementById("comfortPanel");
    if (!toggleBtn || !panel) return;

    function openPanel(show) {
      panel.classList.toggle("open", show);
      toggleBtn.setAttribute("aria-expanded", String(show));
    }

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openPanel(!panel.classList.contains("open"));
    });

    document.querySelectorAll("[data-open-comfort]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const drawer = document.getElementById("mobileDrawer");
        const backdrop = document.getElementById("mobileBackdrop");
        if (drawer && drawer.classList.contains("open")) {
          drawer.classList.remove("open");
          if (backdrop) backdrop.classList.remove("open");
          document.body.style.overflow = "";
        }
        openPanel(true);
      });
    });

    panel.querySelectorAll("[data-comfort-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-comfort-toggle");
        const nextVal = btn.getAttribute("aria-pressed") !== "true";
        saveComfortPref(key, nextVal);
      });
    });

    const resetBtn = document.getElementById("comfortResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (_) {}
        applyComfortPrefs({});
        showToast("Comfort settings reset to default.");
      });
    }

    document.addEventListener("click", (e) => {
      if (panel.classList.contains("open") && !panel.contains(e.target) && e.target !== toggleBtn) {
        openPanel(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Dynamic Header (Scroll Progress + Compact Mode + Live Hours) & Drawer
     ------------------------------------------------------------------------ */
  function initHeaderAndDrawer() {
    const header = document.querySelector(".site-header");
    const progressEl = document.getElementById("headerProgress");
    if (header) {
      const onScroll = () => {
        header.classList.toggle("scrolled", window.scrollY > 24);
        if (progressEl) {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
          progressEl.style.width = `${pct.toFixed(1)}%`;
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Live Opening Hours indicator (Open 7 Days, 9am - 7pm)
    const hour = new Date().getHours();
    const isOpenNow = hour >= 9 && hour < 19;
    const statusText = isOpenNow
      ? "Open Now • Until 7:00pm Today (Mon–Sun)"
      : "Open 7 Days a Week • 9:00am – 7:00pm";
    document.querySelectorAll("[data-live-status]").forEach((el) => {
      el.textContent = statusText;
    });

    // Dynamic footer year
    const yearStr = String(new Date().getFullYear());
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = yearStr;
    });

    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const drawer = document.getElementById("mobileDrawer");
    const backdrop = document.getElementById("mobileBackdrop");
    if (!openBtn || !drawer || !backdrop) return;

    const setOpen = (open) => {
      drawer.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    openBtn.addEventListener("click", () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    backdrop.addEventListener("click", () => setOpen(false));
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        closeDetailModal();
        const blogModal = document.getElementById("blogModal");
        if (blogModal && blogModal.classList.contains("open")) {
          blogModal.classList.remove("open");
          document.body.style.overflow = "";
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Hero Carousel
     ------------------------------------------------------------------------ */
  function initHeroCarousel() {
    const hero = document.querySelector("[data-hero-carousel]");
    if (!hero) return;

    const slidesData = [
      {
        badge: "Open 7 Days a Week • 9am – 7pm • Kettering, Northamptonshire",
        title: "Where Children Come First",
        text: "Working with children and families to build positive relationships in a safe, homely, and welcoming environment.",
        bgIndex: 0
      },
      {
        badge: "Parenting Programmes, Interventions and Direct Work",
        title: "Empowering Parents, Evidencing Progress",
        text: "Structured programmes and bespoke sessions — We deliver structured parenting interventions and bespoke direct sessions, including the Freedom Programme, Triple P, Independent Living Skills for Parents, tailored parenting sessions, and outreach support adapted for neurodiverse needs with clear court-ready progress reports.",
        bgIndex: 1
      },
      {
        badge: "Working with Local Authorities, CAFCASS & Families",
        title: "Helping Families Rebuild Stronger Connections",
        text: "From supervised and community family time to supported handovers and safe transportation, every child’s wellbeing remains our top priority.",
        bgIndex: 2
      }
    ];

    const bgEls = hero.querySelectorAll(".hero-slide-bg");
    const dots = hero.querySelectorAll(".hero-dot");
    const badgeEl = hero.querySelector("[data-hero-badge]");
    const titleEl = hero.querySelector("[data-hero-title]");
    const textEl = hero.querySelector("[data-hero-text]");
    const prevBtn = hero.querySelector("[data-hero-prev]");
    const nextBtn = hero.querySelector("[data-hero-next]");

    let current = 0;
    let timer = null;

    function renderSlide(idx) {
      current = (idx + slidesData.length) % slidesData.length;
      const item = slidesData[current];
      bgEls.forEach((bg, i) => bg.classList.toggle("active", i === item.bgIndex));
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === current);
        dot.setAttribute("aria-current", i === current ? "true" : "false");
      });
      if (badgeEl) badgeEl.textContent = item.badge;
      if (titleEl) {
        titleEl.textContent = item.title;
        titleEl.classList.remove("hero-text-animate");
        void titleEl.offsetWidth;
        titleEl.classList.add("hero-text-animate");
      }
      if (textEl) {
        textEl.textContent = item.text;
        textEl.classList.remove("hero-text-animate");
        void textEl.offsetWidth;
        textEl.classList.add("hero-text-animate");
      }
    }

    function startAuto() {
      stopAuto();
      if (document.documentElement.classList.contains("comfort-calm")) return;
      timer = setInterval(() => renderSlide(current + 1), 6500);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        renderSlide(i);
        startAuto();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        renderSlide(current - 1);
        startAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        renderSlide(current + 1);
        startAuto();
      });
    }

    hero.addEventListener("mouseenter", stopAuto);
    hero.addEventListener("mouseleave", startAuto);
    renderSlide(0);
    startAuto();
  }

  /* ------------------------------------------------------------------------
     4. Interactive Pathway Finder Wizard
     ------------------------------------------------------------------------ */
  function initPathwayFinder() {
    const finder = document.getElementById("pathwayFinder");
    if (!finder) return;

    let selectedRole = "parent";
    let selectedNeed = "family-time";

    const recommendations = {
      "parent:family-time": {
        title: "Safe, Homely Family Time Sessions",
        desc: "Whether court-ordered or mutually agreed, we offer Supervised, Supported, Community, and Virtual Family Time in a welcoming, neutral environment 7 days a week.",
        tags: ["Supervised Family Time", "Supported Family Time", "Supported Handover"],
        refType: "private",
        service: "Supervised Family Time",
        cta: "Start Private Referral"
      },
      "parent:programmes": {
        title: "Parenting Programmes, Interventions & Direct Work",
        desc: "Join Freedom Programme Training, Triple P, Independent Living Skills for Parents, tailored parenting sessions, or Outreach Support—with clear factual reports to evidence your progress.",
        tags: ["Freedom Programme", "Triple P Training", "Progress Reporting"],
        refType: "private",
        service: "Parenting Programmes",
        cta: "Enquire About Programmes"
      },
      "parent:neurodiverse": {
        title: "Supporting Neurodiverse Parents & Respite Support",
        desc: "Our specialist service accepts self-referrals and professional referrals, adapting environment, communication, and pace for autism, ADHD, or dyslexia—alongside Flexible Respite Support for parents caring for children with additional needs.",
        tags: ["Sensory-Considerate", "Flexible Respite Support", "Non-Judgemental"],
        refType: "private",
        service: "Neurodiverse Support",
        cta: "Refer for Neurodiverse Support"
      },
      "parent:logistics": {
        title: "Stress-Free Handovers & Transportation",
        desc: "Our DBS-checked family workers provide Supported Handovers (with zero adult contact) and door-to-door transportation so children feel calm and settled.",
        tags: ["Supported Handover", "Door-to-Door Transport", "Conflict-Free"],
        refType: "private",
        service: "Supported Handover",
        cta: "Arrange Handover / Transport"
      },
      "professional:family-time": {
        title: "Court-Ready Family Time & Flexible Respite Support",
        desc: "We partner with Social Workers, CAFCASS, and Solicitors to deliver supervised, community, hospital, farewell, and indirect family time, Flexible Respite Support for foster carers and parents, plus room hire with detailed, objective observation logs.",
        tags: ["Objective Court Reports", "Flexible Respite Support", "7 Days 9am–7pm"],
        refType: "la",
        service: "Supervised Family Time",
        cta: "Submit Professional Referral"
      },
      "professional:programmes": {
        title: "Parenting Programmes, Interventions & Direct Work",
        desc: "Bespoke programmes addressing domestic violence, alcohol/substance misuse, mental health, and learning disabilities, paired with Parenting Skills and Observations and factual court progress reports.",
        tags: ["CAFCASS & Court Ready", "Parenting Skills & Observations", "Bespoke Direct Work"],
        refType: "la",
        service: "Parenting Programmes",
        cta: "Refer for Programmes"
      },
      "professional:neurodiverse": {
        title: "Supporting Neurodiverse Parents",
        desc: "A specialist service accepting professional referrals and self-referrals, adapting our environment, communication methods, and pace for autism, ADHD, dyslexia, and neurodevelopmental differences alongside targeted capacity-building work.",
        tags: ["Supporting Neurodiverse Parents", "Sensory-Considerate", "Factual Reporting"],
        refType: "la",
        service: "Neurodiverse Support",
        cta: "Refer for Neurodiverse Support"
      },
      "professional:logistics": {
        title: "DBS-Checked Transport & Monitored Handovers",
        desc: "Reliable transport and supported handovers with accurate journey and handover observations recorded for care planning and court proceedings.",
        tags: ["Journey Observations", "Safe Transitions", "Urgent Placements"],
        refType: "la",
        service: "Transportation Services",
        cta: "Request Transport / Handover"
      }
    };

    const roleChips = finder.querySelectorAll("[data-finder-role]");
    const needChips = finder.querySelectorAll("[data-finder-need]");
    const titleEl = document.getElementById("finderTitle");
    const descEl = document.getElementById("finderDesc");
    const tagsEl = document.getElementById("finderTags");
    const ctaEl = document.getElementById("finderCta");

    function updateFinder() {
      const key = `${selectedRole}:${selectedNeed}`;
      const rec = recommendations[key] || recommendations["parent:family-time"];
      if (titleEl) titleEl.textContent = rec.title;
      if (descEl) descEl.textContent = rec.desc;
      if (tagsEl) {
        tagsEl.innerHTML = rec.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("");
      }
      if (ctaEl) {
        ctaEl.textContent = rec.cta;
        ctaEl.href = `referrals.html?type=${encodeURIComponent(rec.refType)}&service=${encodeURIComponent(rec.service)}`;
      }
    }

    roleChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        selectedRole = chip.getAttribute("data-finder-role");
        roleChips.forEach((c) => c.classList.toggle("active", c === chip));
        updateFinder();
      });
    });

    needChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        selectedNeed = chip.getAttribute("data-finder-need");
        needChips.forEach((c) => c.classList.toggle("active", c === chip));
        updateFinder();
      });
    });

    updateFinder();
  }

  /* ------------------------------------------------------------------------
     5. Service Filter Tabs & Interactive Detail Modal
     ------------------------------------------------------------------------ */
  function initServiceFilters() {
    const filterButtons = document.querySelectorAll("[data-service-filter]");
    const cards = document.querySelectorAll("[data-service-category]");
    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-service-filter");
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
        cards.forEach((card) => {
          const cat = card.getAttribute("data-service-category");
          const show = filter === "all" || cat.split(",").includes(filter);
          card.classList.toggle("hidden-card", !show);
        });
      });
    });
  }

  function openDetailModal(detailKey) {
    const modal = document.getElementById("detailModal");
    const data = SERVICE_DETAILS[detailKey];
    if (!modal || !data) return;

    const dialog = modal.querySelector(".modal-dialog");
    const modalImg = document.getElementById("modalImage");
    if (modalImg && data.image) {
      modalImg.src = data.image;
      modalImg.alt = data.imageAlt || data.title;
      modalImg.style.display = "block";
    }
    document.getElementById("modalCategory").textContent = data.category;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalSummary").textContent = data.summary;
    document.getElementById("modalList").innerHTML = data.bullets
      .map(
        (b) =>
          `<li class="modal-bullet-item">
            <span class="modal-bullet-check" aria-hidden="true">✓</span>
            <span>${b}</span>
          </li>`
      )
      .join("");
    const cta = document.getElementById("modalCta");
    cta.textContent = data.ctaText;
    cta.href = data.ctaHref;

    modal.classList.add("open");
    if (dialog) dialog.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }

  function closeDetailModal() {
    const modal = document.getElementById("detailModal");
    if (modal && modal.classList.contains("open")) {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    }
  }

  function initModals() {
    document.querySelectorAll("[data-open-service]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openDetailModal(btn.getAttribute("data-open-service"));
      });
    });

    const modal = document.getElementById("detailModal");
    if (!modal) return;
    const closeBtn = modal.querySelector("[data-modal-close]");
    if (closeBtn) closeBtn.addEventListener("click", closeDetailModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDetailModal();
    });
  }

  /* ------------------------------------------------------------------------
     6. Accordions, Referral Switcher & Forms
     ------------------------------------------------------------------------ */
  function initAccordions() {
    document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion-item");
        const isOpen = item.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  function initReferralTabs() {
    const tabBtns = document.querySelectorAll("[data-ref-tab]");
    const panels = document.querySelectorAll("[data-ref-panel]");
    if (!tabBtns.length || !panels.length) return;

    function selectTab(type) {
      tabBtns.forEach((b) => b.classList.toggle("active", b.getAttribute("data-ref-tab") === type));
      panels.forEach((p) => {
        const show = p.getAttribute("data-ref-panel") === type;
        p.style.display = show ? "block" : "none";
      });
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => selectTab(btn.getAttribute("data-ref-tab")));
    });

    const params = new URLSearchParams(window.location.search);
    const typeParam = params.get("type");
    const serviceParam = params.get("service");
    if (typeParam === "la" || typeParam === "private") {
      selectTab(typeParam);
    }
    if (serviceParam) {
      document.querySelectorAll('select[name="service"]').forEach((sel) => {
        for (const opt of sel.options) {
          if (opt.value.toLowerCase().includes(serviceParam.toLowerCase()) || opt.text.toLowerCase().includes(serviceParam.toLowerCase())) {
            sel.value = opt.value;
            break;
          }
        }
      });
    }
  }

  function formatFieldLabel(key) {
    const labels = {
      referral_type: "Referral Type",
      referrer_name: "Referrer Name & Role",
      organisation: "Local Authority / Organisation",
      name: "Full Name",
      phone: "Telephone",
      email: "Email Address",
      service: "Requested Service",
      proceeding_stage: "Proceeding Stage",
      neurodiverse_preferences: "Sensory / Communication Preferences",
      preferred_days: "Preferred Days",
      message: "Message / Referral Summary"
    };
    return labels[key] || key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function initForms() {
    document.querySelectorAll("form[data-clarus-form]").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        const formData = new FormData(form);
        // Silent honeypot spam guard
        if (String(formData.get("_honey") || "").trim()) {
          return;
        }

        const statusBox = form.querySelector(".form-status");
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.textContent : "";
        const name = String(formData.get("name") || formData.get("referrer_name") || "there").trim();
        const email = String(formData.get("email") || "").trim();
        const kind = form.getAttribute("data-clarus-form");
        const refType = String(formData.get("referral_type") || "").trim();

        const subject =
          kind === "referral"
            ? `Clarus House ${refType || "Referral"} from ${name}`
            : `Clarus House Website Enquiry from ${name}`;

        const payload = {
          _subject: subject,
          _template: "table",
          _captcha: "false",
          _honey: ""
        };
        if (email) {
          payload._replyto = email;
        }

        formData.forEach((val, key) => {
          if (key.startsWith("_")) return;
          const clean = String(val).trim();
          if (clean) payload[formatFieldLabel(key)] = clean;
        });

        const showStatus = (html, stateClass) => {
          if (!statusBox) return;
          statusBox.classList.remove("is-sending", "is-error", "is-success");
          if (stateClass) statusBox.classList.add(stateClass);
          statusBox.innerHTML = html;
          statusBox.classList.add("show");
        };

        if (window.location.protocol === "file:") {
          showStatus(
            `<strong>Preview Mode:</strong> Direct email sending requires the website to be hosted online (http/https). Once uploaded to your live domain, this form will send straight to <strong>${BUSINESS_EMAIL}</strong> without opening an email app.
             <div style="margin-top:8px;font-size:0.9rem;font-weight:500;">In the meantime, you can reach us on <a href="tel:01536648600" style="color:var(--clarus-blue);font-weight:700;">01536 648 600</a> or <strong>${BUSINESS_EMAIL}</strong>.</div>`,
            "is-error"
          );
          showToast("Direct sending activates once the website is hosted online.");
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending securely…";
        }
        showStatus("<strong>Sending your message directly to Clarus House…</strong> Please wait a moment.", "is-sending");

        try {
          const response = await fetch(FORM_ENDPOINT, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(payload)
          });

          const result = await response.json().catch(() => ({}));
          const ok = response.ok && result.success !== "false" && result.success !== false;

          if (!ok) {
            const msg = result.message || "We could not send your message just now.";
            throw new Error(msg);
          }

          form.reset();
          showStatus(
            `<strong>Thank you, ${escapeHtml(name)}!</strong> Your ${kind === "referral" ? "referral" : "message"} has been sent directly to our team at <strong>${BUSINESS_EMAIL}</strong>.
             <div style="margin-top:8px;font-size:0.9rem;font-weight:500;">We will be in touch as soon as possible. For urgent enquiries, call <a href="tel:01536648600" style="color:var(--clarus-blue);font-weight:700;">01536 648 600</a> (Mon–Sun, 9am–7pm).</div>`,
            "is-success"
          );
          showToast("Sent directly to Clarus House — thank you!");
        } catch (err) {
          showStatus(
            `<strong>Sorry, we could not send that right now.</strong> ${escapeHtml(err && err.message ? err.message : "Please check your internet connection and try again.")}
             <div style="margin-top:8px;font-size:0.9rem;font-weight:500;">You can also call us directly on <a href="tel:01536648600" style="color:var(--clarus-blue);font-weight:700;">01536 648 600</a> or email <strong>${BUSINESS_EMAIL}</strong>.</div>`,
            "is-error"
          );
          showToast("Could not send — please try again or call 01536 648 600.");
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
          }
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Blog Filter & Reader Modal
     ------------------------------------------------------------------------ */
  function initBlogReader() {
    const blogModal = document.getElementById("blogModal");
    const filterBtns = document.querySelectorAll("[data-blog-filter]");
    const blogCards = document.querySelectorAll("[data-blog-cat]");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-blog-filter");
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        blogCards.forEach((card) => {
          const match = cat === "all" || card.getAttribute("data-blog-cat") === cat;
          card.style.display = match ? "" : "none";
        });
      });
    });

    if (!blogModal) return;
    document.querySelectorAll("[data-read-article]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const articleEl = btn.closest("article");
        if (!articleEl) return;
        const title = articleEl.getAttribute("data-article-title") || articleEl.querySelector("h3")?.textContent || "";
        const cat = articleEl.getAttribute("data-article-cat") || "Clarus House Guide";
        const body = articleEl.getAttribute("data-article-body") || "";
        document.getElementById("blogModalCat").textContent = cat;
        document.getElementById("blogModalTitle").textContent = title;
        document.getElementById("blogModalBody").innerHTML = body;
        blogModal.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    const closeBtn = blogModal.querySelector("[data-blog-close]");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        blogModal.classList.remove("open");
        document.body.style.overflow = "";
      });
    }
    blogModal.addEventListener("click", (e) => {
      if (e.target === blogModal) {
        blogModal.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Copy to Clipboard, Natural Voice-Assisted Animal Friends & Scroll To Top
     ------------------------------------------------------------------------ */
  function initAnimalFriends() {
    let voiceEnabled = true;
    let currentAudio = null;
    const hasSpeech = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

    function stopSpeaking() {
      if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
      }
      if (hasSpeech) window.speechSynthesis.cancel();
      document.querySelectorAll(".is-speaking").forEach((el) => el.classList.remove("is-speaking"));
      document.querySelectorAll("[data-voice-stop]").forEach((btn) => {
        btn.style.display = "none";
      });
    }

    function speakText(text, activeBtn, audioSrc) {
      if (!voiceEnabled || (!audioSrc && !text)) return;
      stopSpeaking();

      const clearState = () => {
        if (activeBtn) activeBtn.classList.remove("is-speaking");
        document.querySelectorAll("[data-voice-stop]").forEach((btn) => {
          btn.style.display = "none";
        });
      };

      if (activeBtn) activeBtn.classList.add("is-speaking");
      document.querySelectorAll("[data-voice-stop]").forEach((btn) => {
        btn.style.display = "inline-flex";
      });

      if (audioSrc) {
        const audio = new Audio(audioSrc);
        currentAudio = audio;
        audio.onended = () => {
          if (currentAudio === audio) currentAudio = null;
          clearState();
        };
        audio.onerror = () => {
          if (currentAudio === audio) currentAudio = null;
          fallbackSpeak(text, clearState);
        };
        audio.play().catch(() => {
          if (currentAudio === audio) currentAudio = null;
          fallbackSpeak(text, clearState);
        });
        return;
      }

      fallbackSpeak(text, clearState);
    }

    function fallbackSpeak(text, clearState) {
      if (!hasSpeech || !text) {
        clearState();
        return;
      }
      const utter = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const friendly =
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en-gb")) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
      if (friendly) utter.voice = friendly;
      utter.lang = "en-GB";
      utter.rate = 0.96;
      utter.pitch = 1.06;
      utter.onend = clearState;
      utter.onerror = clearState;
      window.speechSynthesis.speak(utter);
    }

    // Voice mute/unmute & replay controls
    document.querySelectorAll("[data-voice-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        voiceEnabled = !voiceEnabled;
        if (!voiceEnabled) stopSpeaking();
        document.querySelectorAll("[data-voice-toggle]").forEach((b) => {
          b.textContent = voiceEnabled ? "🔊 Voice On" : "🔇 Voice Muted";
          b.setAttribute("aria-pressed", String(voiceEnabled));
        });
      });
    });

    document.querySelectorAll("[data-voice-stop]").forEach((btn) => {
      btn.addEventListener("click", stopSpeaking);
    });

    document.querySelectorAll("[data-voice-replay]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const speechEl = document.getElementById("kidsAnimalSpeech");
        const activeCard = document.querySelector("[data-animal-card].active");
        const text = (activeCard && activeCard.getAttribute("data-animal-msg")) || (speechEl && speechEl.textContent) || "";
        const audioSrc = activeCard ? activeCard.getAttribute("data-animal-audio") : null;
        if (!voiceEnabled) {
          voiceEnabled = true;
          document.querySelectorAll("[data-voice-toggle]").forEach((b) => {
            b.textContent = "🔊 Voice On";
            b.setAttribute("aria-pressed", "true");
          });
        }
        speakText(text, activeCard, audioSrc);
      });
    });

    const cards = document.querySelectorAll("[data-animal-card]");
    const speechEl = document.getElementById("kidsAnimalSpeech");
    if (cards.length && speechEl) {
      cards.forEach((card) => {
        const previewOnly = () => {
          cards.forEach((c) => c.classList.toggle("active", c === card));
          speechEl.textContent = card.getAttribute("data-animal-msg") || "";
        };
        card.addEventListener("mouseenter", previewOnly);
        card.addEventListener("click", () => {
          previewOnly();
          speakText(card.getAttribute("data-animal-msg") || "", card, card.getAttribute("data-animal-audio"));
        });
      });
    }

    const footerBtns = document.querySelectorAll("[data-footer-animal]");
    const footerQuote = document.getElementById("footerAnimalQuote");
    if (footerBtns.length && footerQuote) {
      footerBtns.forEach((btn) => {
        const previewFooter = () => {
          footerBtns.forEach((b) => b.classList.toggle("active", b === btn));
          footerQuote.textContent = btn.getAttribute("data-footer-msg") || "";
        };
        btn.addEventListener("mouseenter", previewFooter);
        btn.addEventListener("click", () => {
          previewFooter();
          speakText(btn.getAttribute("data-footer-msg") || "", btn, btn.getAttribute("data-animal-audio"));
        });
      });
    }
  }

  function initCopyAndScroll() {
    document.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-copy-text");
        if (navigator.clipboard && text) {
          navigator.clipboard.writeText(text).then(() => showToast(`Copied: ${text}`));
        }
      });
    });

    const scrollBtn = document.getElementById("scrollTopBtn");
    if (scrollBtn) {
      scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function showToast(msg) {
    let toast = document.getElementById("clarusToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "clarusToast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 3600);
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  /* ------------------------------------------------------------------------
     9. Dynamic Scroll-Reveal & Number Highlights (Fun, Smooth, Accessible)
     ------------------------------------------------------------------------ */
  function initScrollAnimations() {
    if (
      document.documentElement.classList.contains("comfort-calm") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = document.querySelectorAll(
      ".service-card, .blog-card, .animal-card, .fact-item, .split-layout > div, .finder-box, .contact-gold-card, .accordion-item"
    );
    if (!targets.length) return;

    targets.forEach((el, idx) => {
      el.classList.add("reveal-ready");
      el.style.transitionDelay = `${(idx % 4) * 70}ms`;
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));

    // Gentle count-up for facts-bar numbers
    const factsBar = document.querySelector(".facts-bar");
    if (factsBar) {
      const factObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            factsBar.querySelectorAll(".fact-number").forEach((numEl) => {
              const raw = numEl.textContent.trim();
              const match = raw.match(/^(\d+)(.*)$/);
              if (!match) return;
              const target = parseInt(match[1], 10);
              const suffix = match[2];
              const start = performance.now();
              const duration = 850;
              function step(now) {
                const p = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - p, 3);
                numEl.textContent = `${Math.max(1, Math.round(target * eased))}${suffix}`;
                if (p < 1) requestAnimationFrame(step);
                else numEl.textContent = raw;
              }
              requestAnimationFrame(step);
            });
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.35 }
      );
      factObs.observe(factsBar);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initComfortPanel();
    initHeaderAndDrawer();
    initHeroCarousel();
    initPathwayFinder();
    initServiceFilters();
    initModals();
    initAccordions();
    initReferralTabs();
    initForms();
    initBlogReader();
    initAnimalFriends();
    initCopyAndScroll();
    initScrollAnimations();
  });
})();
