/**
 * Serah Mukami — Software Developer Portfolio
 * Pure Vanilla JavaScript (ES6+)
 * Handles navigation, smooth scrolling, mobile drawer, project/skill filtering,
 * animated skill indicators, form validation, modals, CV download, and back-to-top.
 */

'use strict';

/* ==========================================================================
   PROJECT CASE STUDY DATA (Preserves verified Kabarak DBIT portfolio data)
   ========================================================================== */
const PROJECT_DETAILS = {
  'travelnest': {
    meta: 'Project 01 · Travel & Hospitality Web',
    title: 'TravelNest',
    description:
      'A modern travel agency website offering destinations, tour packages and online booking demonstrations. Built to showcase clean visual hierarchy, curated getaway packages, and an intuitive interactive booking flow.',
    impact:
      'Demonstrates responsive multi-section layout engineering, package discovery, and client-side booking validation for hospitality and tourism businesses.',
    features: [
      'Curated destinations showcase with transparent package highlights',
      'Tour package filtering and interactive itinerary overview',
      'Online booking demonstration workflow with real-time field validation',
      'Responsive grid architecture styled for desktop, tablet, and mobile screens'
    ],
    tags: 'Technologies: HTML · CSS · JavaScript'
  },
  'kipnex': {
    meta: 'Project 02 · Fashion & Retail Web',
    title: 'Kipnex',
    description:
      'A fashion and accessories business website crafted to present curated collections, product highlights, and brand storytelling with crisp editorial layouts and smooth interactive transitions.',
    impact:
      'Provides small and emerging fashion retailers with a sleek, mobile-friendly digital storefront ready for product catalog expansion.',
    features: [
      'Editorial product showcase for apparel and signature accessories',
      'Clean category browsing and responsive visual merchandising grid',
      'Interactive item preview and customer inquiry touchpoints',
      'Lightweight Vanilla JavaScript interactions without external frameworks'
    ],
    tags: 'Technologies: HTML · CSS · JavaScript'
  },
  'project-x': {
    meta: 'Project 03 · Research Systems',
    title: 'Project X',
    description:
      'A research project management system planned to coordinate research proposals, milestone tracking, documentation workflows, and supervisor review stages in a unified workspace.',
    impact:
      'Designed to replace fragmented spreadsheets and email threads with structured tracking for academic or organizational research teams.',
    features: [
      'Centralized tracking for research deliverables and stage milestones',
      'Structured researcher and supervisor progress visibility',
      'Document submission status and review timeline organization',
      'Technology stack currently under architecture evaluation'
    ],
    tags: 'Technologies: To be confirmed'
  },
  'bizinfo-corner': {
    meta: 'Business Intelligence & Web · Featured Concept',
    title: 'Bizinfo Corner',
    description:
      'Bizinfo Corner combines Business Information Technology concepts with modern web architecture. It explores how digital dashboards and structured business knowledge repositories empower emerging enterprises and entrepreneurs to make data-informed operational decisions.',
    impact:
      'Addresses information fragmentation in small enterprises by consolidating growth checklists, technology adoption guides, and operational metrics into a single accessible web portal.',
    features: [
      'Curated business information directory organized by enterprise growth stage',
      'Practical technology adoption framework tailored for Kenyan SMEs',
      'Key Performance Indicator (KPI) reference models for routine tracking',
      'Responsive web layout optimized across mobile, tablet, and desktop screens'
    ],
    tags: 'Business Intelligence · Web Development · Digital Solutions · Data'
  },
  'database-management-project': {
    meta: 'Databases & SQL · Academic Project',
    title: 'Database Management Project',
    description:
      'Built during Database Management coursework at Kabarak University. Focuses on full schema normalization up to Third Normal Form (3NF), entity-relationship integrity, stored queries, and consistent transaction modeling.',
    impact:
      'Eliminates redundant entries and update anomalies while supporting fast management queries for inventory, customer accounts, and sales.',
    features: [
      'Entity-Relationship (ER) diagramming for real-world business entities',
      'Normalized relational tables enforcing 1NF, 2NF, and 3NF integrity',
      'Multi-table SQL SELECT, JOIN, and GROUP BY analytical queries',
      'Indexed primary and foreign keys for reliable lookup performance'
    ],
    tags: 'SQL · Relational Schema · Data Modeling · 3NF Normalization'
  },
  'vbnet-desktop-application': {
    meta: 'Software Development · Academic Project',
    title: 'VB.NET Desktop Application',
    description:
      'Developed during Desktop Application Programming coursework, focusing on event-driven software architecture, form-level input validation, structured error handling, and data-bound controls for clerical record workflows.',
    impact:
      'Replaces error-prone manual spreadsheets with structured desktop input forms, automated data validation, and instant summary outputs.',
    features: [
      'Accessible Windows Forms GUI with logical tab sequencing',
      'Input type validation prior to record submission',
      'Full CRUD workflows (Create, Read, Update, Delete)',
      'Structured exception handling for reliable session continuity'
    ],
    tags: 'VB.NET · Windows Forms · CRUD · Event-Driven Logic'
  },
  'ms-access-database-project': {
    meta: 'Databases & Productivity · Academic Project',
    title: 'Microsoft Access Database Project',
    description:
      'Designed to demonstrate how small organizations can deploy a structured relational business information system using Microsoft Access without expensive server infrastructure.',
    impact:
      'Delivers an integrated desktop tool for tracking customers, stock levels, and invoices with minimal staff training required.',
    features: [
      'Multi-table relational architecture with enforced referential integrity',
      'Custom navigation dashboard and user-friendly data entry forms',
      'Parameter queries supporting date-range and category filtering',
      'Printable executive summaries and formatted invoice reports'
    ],
    tags: 'Microsoft Access · Parameter Queries · Forms · Reporting'
  },
  'data-analysis-project': {
    meta: 'Data & Analytics · Coming Soon',
    title: 'Data Analysis Project',
    description:
      'Currently in preparation for quantitative analytics coursework, applying descriptive statistics, pivot table synthesis, scenario modeling, and chart storytelling to organizational datasets.',
    impact:
      'Transforms raw operational logs into clear charts and summary indicators highlighting revenue trends and cost drivers.',
    features: [
      'Data cleansing and categorical standardization workflows',
      'Dynamic pivot tables and multi-dimensional summary charts',
      'Trend and variance evaluation across core business indicators',
      'Executive summary layout emphasizing actionable metrics'
    ],
    tags: 'Data Analysis · Excel Modeling · Pivot Tables · Visualization'
  },
  'networking-project': {
    meta: 'Networking & Infrastructure · Academic Project',
    title: 'Networking Project',
    description:
      'Completed under Networking Fundamentals at Kabarak University. Covers IPv4 addressing and VLSM subnetting, departmental VLAN planning, switch/router layout, and connectivity verification.',
    impact:
      'Supports logical separation of departmental network traffic while maintaining secure shared access to office servers and printers.',
    features: [
      'Hierarchical LAN topology planning (Core, Distribution, Access)',
      'Variable Length Subnet Masking (VLSM) address allocation',
      'Structured cabling and IP scheme documentation',
      'Ping latency and route verification testing checklist'
    ],
    tags: 'TCP/IP · IPv4 Subnetting · VLSM · LAN Infrastructure'
  },
  'project-placeholder-1': {
    meta: 'Editable Slot 01 · Web Application',
    title: 'Upcoming Project Slot 01',
    description:
      'Editable placeholder reserved for a future web application or client portal. Replace the title, description, category attribute (data-category), and technology list in index.html and main.js when ready.',
    impact:
      'Keeps the portfolio layout extensible so new software deliverables can be published cleanly without altering layout structure.',
    features: [
      'Update card title and summary inside #projectsGrid in index.html',
      'Set data-category to web, software, database, data, or networking',
      'Update matching PROJECT_DETAILS entry in js/main.js',
      'Add optional screenshot into portfolio/images/'
    ],
    tags: 'Technologies: To be added · Editable Template'
  },
  'project-placeholder-2': {
    meta: 'Editable Slot 02 · Software System',
    title: 'Upcoming Project Slot 02',
    description:
      'Editable placeholder reserved for a future desktop or full-stack software system. Designed for straightforward customization as new projects are completed.',
    impact:
      'Ready-to-publish template slot aligned with the portfolio visual grid and case study modal.',
    features: [
      'Replace placeholder copy with verified system specifications',
      'Document architecture, problem solved, and user workflow',
      'Specify final technologies and repository links if available',
      'Switch category filter tag from upcoming to software'
    ],
    tags: 'Technologies: To be added · Editable Template'
  },
  'project-placeholder-3': {
    meta: 'Editable Slot 03 · Data & Reporting',
    title: 'Upcoming Project Slot 03',
    description:
      'Editable placeholder reserved for an upcoming data analysis, Excel automation, or business intelligence project.',
    impact:
      'Allows seamless addition of quantitative analysis work and visual reporting case studies.',
    features: [
      'Document dataset scope and analytical methodology',
      'Highlight key operational metrics or insights uncovered',
      'List verified tools (e.g., SQL, Excel, Power BI, Python)',
      'Switch category filter tag from upcoming to data'
    ],
    tags: 'Technologies: To be added · Editable Template'
  },
  'project-placeholder-4': {
    meta: 'Editable Slot 04 · Capstone / Attachment',
    title: 'Upcoming Project Slot 04',
    description:
      'Editable placeholder reserved for an upcoming 2027 industrial attachment project or collaborative engineering deliverable.',
    impact:
      'Provides a dedicated showcase slot for verified industry or capstone software experience.',
    features: [
      'Record verified project scope approved by supervisor',
      'Summarize technical deliverables and team collaboration',
      'List confirmed tools, frameworks, and database systems',
      'Update category tag to match project domain'
    ],
    tags: 'Technologies: To be added · Editable Template'
  }
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initNavigationAndScroll();
  initSkillFilteringAndAnimations();
  initProjectFiltering();
  initModals();
  initContactFormValidation();
  initInteractiveUtilities();
});

/* ==========================================================================
   1. NAVIGATION, SMOOTH SCROLLING, MOBILE MENU & BACK-TO-TOP
   ========================================================================== */
function initNavigationAndScroll() {
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  // Toggle responsive mobile drawer
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });
  }

  // Close mobile drawer when a link is clicked
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileToggle && mobileNav) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      }
    });
  });

  // Smooth scrolling for all internal hash links with sticky header offset
  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerHeight = header ? header.offsetHeight : 70;
      const topPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight + 1;

      window.scrollTo({
        top: Math.max(0, topPosition),
        behavior: 'smooth'
      });
    });
  });

  // Back-to-top button click handler
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Scroll listener for progress bar, sticky header elevation, active nav & back-to-top
  const sectionIds = ['about', 'skills', 'projects', 'experience', 'attachment', 'contact'];

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (progressBar && docHeight > 0) {
      const percent = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${percent}%`;
    }

    if (header) {
      header.classList.toggle('scrolled', scrollTop > 20);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollTop > 400);
    }

    // Active section scroll-spy
    let currentSection = '';
    const offset = (header ? header.offsetHeight : 70) + 80;

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          currentSection = id;
        }
      }
    });

    navLinks.forEach((link) => {
      const navTarget = link.getAttribute('data-nav');
      const isMatch =
        navTarget === currentSection ||
        (currentSection === 'experience' && navTarget === 'projects');
      link.classList.toggle('active', isMatch);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   2. ANIMATED SKILL INDICATORS & CATEGORY TABS
   ========================================================================== */
function initSkillFilteringAndAnimations() {
  const skillFilterBtns = document.querySelectorAll('[data-skill-filter]');
  const skillCards = document.querySelectorAll('.skill-card');
  const revealItems = document.querySelectorAll('.reveal');

  // Helper to animate a single skill bar and counter
  const animateSkillCard = (card) => {
    const fill = card.querySelector('.skill-fill');
    const percentEl = card.querySelector('.skill-percent');
    if (!fill || !percentEl || fill.dataset.animated === 'true') return;

    const target = Number(fill.dataset.level || 0);
    fill.dataset.animated = 'true';
    fill.style.width = `${target}%`;

    // Smoothly count up percentage number
    const duration = 700;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const currentVal = Math.round(elapsed * target);
      percentEl.textContent = `${currentVal}%`;
      if (elapsed < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  // IntersectionObserver for scroll reveal & skill bar entrance
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target.classList.contains('skill-card')) {
              animateSkillCard(entry.target);
            }
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => {
      item.classList.add('is-visible');
      if (item.classList.contains('skill-card')) {
        animateSkillCard(item);
      }
    });
  }

  // Skill category filter buttons
  skillFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-skill-filter');

      skillFilterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-skill-category');
        const shouldShow = selected === 'all' || category === selected;
        card.hidden = !shouldShow;

        if (shouldShow) {
          card.classList.add('is-visible');
          animateSkillCard(card);
        }
      });
    });
  });
}

/* ==========================================================================
   3. PROJECT FILTERING BY CATEGORY
   ========================================================================== */
function initProjectFiltering() {
  const filterBtns = document.querySelectorAll('[data-project-filter]');
  const projectCards = document.querySelectorAll('[data-project-card]');
  const showcaseBlock = document.getElementById('showcaseProjectsBlock');
  const academicBlock = document.getElementById('academicProjectsBlock');
  const emptyMessage = document.getElementById('projectFilterEmpty');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedCategory = btn.getAttribute('data-project-filter');

      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      let visibleCount = 0;

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        const match = selectedCategory === 'all' || cardCategory === selectedCategory;
        card.hidden = !match;

        if (match) {
          visibleCount += 1;
          card.classList.add('is-visible');
        }
      });

      if (showcaseBlock) {
        const hasVisibleShowcase = Array.from(
          showcaseBlock.querySelectorAll('[data-project-card]')
        ).some((card) => !card.hidden);
        showcaseBlock.hidden = !hasVisibleShowcase;
      }

      if (academicBlock) {
        const hasVisibleAcademic = Array.from(
          academicBlock.querySelectorAll('[data-project-card]')
        ).some((card) => !card.hidden);
        academicBlock.hidden = !hasVisibleAcademic;
      }

      if (emptyMessage) {
        emptyMessage.hidden = visibleCount > 0;
      }
    });
  });
}

/* ==========================================================================
   4. MODALS (PROJECT CASE STUDY + CV PREVIEW & DOWNLOAD)
   ========================================================================== */
function initModals() {
  // Project Modal elements
  const projectModal = document.getElementById('projectModal');
  const closeProjectBtn = document.getElementById('closeProjectModal');
  const modalProjectCloseBtn = document.getElementById('modalProjectCloseBtn');
  const modalProjectInquireBtn = document.getElementById('modalProjectInquireBtn');
  const openProjectBtns = document.querySelectorAll('[data-open-project]');

  // CV Modal elements
  const cvModal = document.getElementById('cvModal');
  const closeCvBtn = document.getElementById('closeCvModal');
  const downloadCvFileBtn = document.getElementById('downloadCvFileBtn');
  const cvTriggers = [
    document.getElementById('headerCvBtn'),
    document.getElementById('mobileCvBtn'),
    document.getElementById('heroPreviewCvBtn'),
    document.getElementById('attachmentCvBtn')
  ].filter(Boolean);

  let activeProjectTitle = '';
  let lastFocusedElement = null;

  const openModal = (modalEl) => {
    if (!modalEl) return;
    lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    const focusTarget = modalEl.querySelector('.modal-close');
    if (focusTarget instanceof HTMLElement) {
      focusTarget.focus();
    }
  };

  const closeModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  // Populate & open Project Case Study Modal
  openProjectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-open-project');
      const details = projectId ? PROJECT_DETAILS[projectId] : null;
      if (!details) return;

      activeProjectTitle = details.title;
      document.getElementById('modalProjectMeta').textContent = details.meta;
      document.getElementById('modalProjectTitle').textContent = details.title;
      document.getElementById('modalProjectDesc').textContent = details.description;
      document.getElementById('modalProjectImpact').textContent = details.impact;
      document.getElementById('modalProjectTags').textContent = details.tags;

      const featuresList = document.getElementById('modalProjectFeatures');
      featuresList.innerHTML = '';
      details.features.forEach((feat) => {
        const li = document.createElement('li');
        li.textContent = feat;
        featuresList.appendChild(li);
      });

      openModal(projectModal);
    });
  });

  if (closeProjectBtn) closeProjectBtn.addEventListener('click', () => closeModal(projectModal));
  if (modalProjectCloseBtn) modalProjectCloseBtn.addEventListener('click', () => closeModal(projectModal));

  if (modalProjectInquireBtn) {
    modalProjectInquireBtn.addEventListener('click', () => {
      closeModal(projectModal);
      prefillContactAndScroll(`Project Inquiry: ${activeProjectTitle}`);
    });
  }

  // Open CV Preview Modal
  cvTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      // Close mobile drawer if open
      const mobileToggle = document.getElementById('mobileMenuToggle');
      const mobileNav = document.getElementById('mobileNav');
      if (mobileToggle && mobileNav && !mobileNav.hidden) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      }
      openModal(cvModal);
    });
  });

  if (closeCvBtn) closeCvBtn.addEventListener('click', () => closeModal(cvModal));

  // Download CV as a formatted file
  if (downloadCvFileBtn) {
    downloadCvFileBtn.addEventListener('click', () => {
      const cvContent = [
        'SERAH MUKAMI',
        'SOFTWARE DEVELOPER — Turning Ideas into Digital Solutions',
        'Diploma in Business Information Technology (DBIT) | Kabarak University, Kenya',
        'Email: mukamiserah4@gmail.com | Location: Nakuru, Kenya',
        'Availability: 2027 Industrial Attachment Placement (8-12 Weeks, Full-Time)',
        '',
        '============================================================',
        'PROFESSIONAL SUMMARY',
        '============================================================',
        'Final-semester Diploma in Business Information Technology (DBIT) student at',
        'Kabarak University with practical foundations in VB.NET, HTML5/CSS3/JavaScript,',
        'SQL & relational database design, data analysis, and TCP/IP networking.',
        '',
        '============================================================',
        'EDUCATION',
        '============================================================',
        '- Diploma in Business Information Technology (DBIT) — Kabarak University (2024 - 2026)',
        '  Coursework: Database Management, Desktop Application Programming, Networking,',
        '  Computer Applications, Quantitative Techniques, Business Management, Business Law.',
        '- Kenya Certificate of Secondary Education (KCSE) — Completed',
        '',
        '============================================================',
        'TECHNICAL SKILLS',
        '============================================================',
        '- Programming & Web: VB.NET, Desktop App Programming, HTML5, CSS3, Vanilla JavaScript, C',
        '- Databases & Analytics: SQL, ER Modeling, 1NF-3NF Normalization, Microsoft Access, Excel',
        '- Infrastructure: OSI Model, TCP/IP, IPv4 Subnetting (VLSM), Office IT Operations',
        '',
        '============================================================',
        'WEB, SOFTWARE & ACADEMIC PROJECTS',
        '============================================================',
        '1. Bizinfo Corner — Digital Business Intelligence Platform Concept',
        '2. TravelNest — Modern Travel Agency & Booking Demo Website (HTML, CSS, JS)',
        '3. Kipnex — Fashion & Accessories Business Website (HTML, CSS, JS)',
        '4. Project X — Research Project Management System (Stack: To be confirmed)',
        '5. Database Management Project — Normalized 3NF SQL Schema & Queries',
        '6. VB.NET Desktop Application — Windows Forms Record Management System',
        '7. Microsoft Access Database Project — Relational SME Operations System',
        '8. Networking Project — Multi-Department IPv4 VLSM & LAN Topology Plan'
      ].join('\n');

      const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Serah_Mukami_Software_Developer_CV.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast('CV file downloaded: Serah_Mukami_Software_Developer_CV.txt');
    });
  }

  // Close modals on backdrop click or Escape key
  [projectModal, cvModal].forEach((modalEl) => {
    if (!modalEl) return;
    modalEl.addEventListener('click', (event) => {
      if (event.target === modalEl) {
        closeModal(modalEl);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (projectModal && !projectModal.hidden) closeModal(projectModal);
      if (cvModal && !cvModal.hidden) closeModal(cvModal);
    }
  });
}

/* ==========================================================================
   5. WORKING CONTACT FORM VALIDATION
   ========================================================================== */
function initContactFormValidation() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const subjectInput = document.getElementById('contactSubject');
  const messageInput = document.getElementById('contactMessage');
  const charCount = document.getElementById('messageCharCount');

  const errorName = document.getElementById('errorName');
  const errorEmail = document.getElementById('errorEmail');
  const errorSubject = document.getElementById('errorSubject');
  const errorMessage = document.getElementById('errorMessage');

  const successBox = document.getElementById('formSuccessBox');
  const successSenderName = document.getElementById('successSenderName');
  const openEmailClientBtn = document.getElementById('openEmailClientBtn');
  const resetFormBtn = document.getElementById('resetFormBtn');
  const mailtoFallbackBtn = document.getElementById('mailtoFallbackBtn');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (input, errorEl, message) => {
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      return false;
    }
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
    return true;
  };

  const validateName = () => {
    const val = nameInput.value.trim();
    if (!val) return setFieldError(nameInput, errorName, 'Please enter your full name.');
    if (val.length < 2) return setFieldError(nameInput, errorName, 'Name must be at least 2 characters.');
    return setFieldError(nameInput, errorName, '');
  };

  const validateEmail = () => {
    const val = emailInput.value.trim();
    if (!val) return setFieldError(emailInput, errorEmail, 'Please provide your email address.');
    if (!emailPattern.test(val)) return setFieldError(emailInput, errorEmail, 'Enter a valid email address (e.g. name@company.co.ke).');
    return setFieldError(emailInput, errorEmail, '');
  };

  const validateSubject = () => {
    const val = subjectInput.value.trim();
    if (!val) return setFieldError(subjectInput, errorSubject, 'Please specify a subject or purpose.');
    if (val.length < 3) return setFieldError(subjectInput, errorSubject, 'Subject must be at least 3 characters.');
    return setFieldError(subjectInput, errorSubject, '');
  };

  const validateMessage = () => {
    const val = messageInput.value.trim();
    if (!val) return setFieldError(messageInput, errorMessage, 'Please write a brief message.');
    if (val.length < 15) return setFieldError(messageInput, errorMessage, 'Message should be at least 15 characters long.');
    return setFieldError(messageInput, errorMessage, '');
  };

  // Live character counter & blur validation
  messageInput.addEventListener('input', () => {
    if (charCount) {
      charCount.textContent = `${messageInput.value.length} / 500`;
    }
    if (messageInput.hasAttribute('aria-invalid')) validateMessage();
  });

  nameInput.addEventListener('blur', validateName);
  emailInput.addEventListener('blur', validateEmail);
  subjectInput.addEventListener('blur', validateSubject);
  messageInput.addEventListener('blur', validateMessage);

  // Clear errors while typing if previously invalid
  nameInput.addEventListener('input', () => {
    if (nameInput.hasAttribute('aria-invalid')) validateName();
  });
  emailInput.addEventListener('input', () => {
    if (emailInput.hasAttribute('aria-invalid')) validateEmail();
  });
  subjectInput.addEventListener('input', () => {
    if (subjectInput.hasAttribute('aria-invalid')) validateSubject();
  });

  const launchMailClient = () => {
    const subj = encodeURIComponent(subjectInput.value.trim() || '2027 Industrial Attachment Inquiry');
    const body = encodeURIComponent(
      `Hello Serah,\n\nMy name is ${nameInput.value.trim() || '[Your Name]'}.\n\n${messageInput.value.trim()}\n\nReply to: ${emailInput.value.trim()}`
    );
    window.location.href = `mailto:mukamiserah4@gmail.com?subject=${subj}&body=${body}`;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      showToast('Please correct the highlighted form fields.');
      return;
    }

    if (successSenderName) {
      successSenderName.textContent = nameInput.value.trim();
    }
    form.hidden = true;
    successBox.hidden = false;
    showToast('Inquiry validated and ready to send.');
  });

  if (openEmailClientBtn) openEmailClientBtn.addEventListener('click', launchMailClient);
  if (mailtoFallbackBtn) mailtoFallbackBtn.addEventListener('click', launchMailClient);

  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      form.reset();
      if (charCount) charCount.textContent = '0 / 500';
      [nameInput, emailInput, subjectInput, messageInput].forEach((el) => el.removeAttribute('aria-invalid'));
      [errorName, errorEmail, errorSubject, errorMessage].forEach((el) => {
        if (el) el.textContent = '';
      });
      successBox.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }
}

/* ==========================================================================
   6. INTERACTIVE UTILITIES (Copy Email, Attachment Inquiry Pre-fill, Toast)
   ========================================================================== */
function initInteractiveUtilities() {
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const attachmentInquireBtn = document.getElementById('attachmentInquireBtn');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('mukamiserah4@gmail.com');
        copyEmailBtn.textContent = 'Copied';
        showToast('Email copied: mukamiserah4@gmail.com');
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        showToast('Email: mukamiserah4@gmail.com');
      }
    });
  }

  if (attachmentInquireBtn) {
    attachmentInquireBtn.addEventListener('click', () => {
      prefillContactAndScroll('2027 Industrial Attachment Placement Opportunity');
    });
  }
}

function prefillContactAndScroll(subjectText) {
  const contactSection = document.getElementById('contact');
  const subjectInput = document.getElementById('contactSubject');
  const form = document.getElementById('contactForm');
  const successBox = document.getElementById('formSuccessBox');

  if (form && successBox && form.hidden) {
    successBox.hidden = true;
    form.hidden = false;
  }

  if (subjectInput) {
    subjectInput.value = subjectText;
  }

  if (contactSection) {
    const header = document.getElementById('siteHeader');
    const offset = header ? header.offsetHeight : 70;
    window.scrollTo({
      top: contactSection.getBoundingClientRect().top + window.scrollY - offset + 1,
      behavior: 'smooth'
    });

    setTimeout(() => {
      const nameInput = document.getElementById('contactName');
      if (nameInput) nameInput.focus();
    }, 500);
  }
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}
