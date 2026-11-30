/**
 * CURASIA PET CLINIC - INTERACTIVE CLIENT SCRIPT
 * Lightweight, Vanilla JS - Zero External Dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMagneticCard();
  initExperiencePillars();
  initCopyrightYear();
  initBookingDefaults();
});

/* ------------------------------------------------------------
   NAVBAR & SCROLL BEHAVIOR
   ------------------------------------------------------------ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const bottomStrip = document.getElementById('bottomBookingStrip');

  let lastScrollY = window.scrollY;
  let scrollIdleTimer = null;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // Sticky shadow class
    if (currentScrollY > 15) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightActiveNavLink();

    // Don't auto-hide navbar while mobile drawer menu is open
    if (mobileDrawer && mobileDrawer.classList.contains('open')) {
      navbar.classList.remove('nav-hidden');
      return;
    }

    // At the very top of page (hero start)
    if (currentScrollY <= 40) {
      navbar.classList.remove('nav-hidden');
      if (bottomStrip) bottomStrip.classList.remove('visible');
    } else {
      const scrollDiff = currentScrollY - lastScrollY;

      if (scrollDiff > 2) {
        // SCROLLING DOWN:
        // 1. Hide top navbar above the view area
        navbar.classList.add('nav-hidden');
        // 2. Bring back bottom strip
        if (bottomStrip) bottomStrip.classList.add('visible');
      } else if (scrollDiff < -2) {
        // SCROLLING UP:
        // 1. Bring back top navbar
        navbar.classList.remove('nav-hidden');
        // 2. Remove bottom strip
        if (bottomStrip) bottomStrip.classList.remove('visible');
      }
    }

    lastScrollY = currentScrollY;

    // "when we are not scrolling hide both"
    clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
      if (window.scrollY > 40 && !(mobileDrawer && mobileDrawer.classList.contains('open'))) {
        navbar.classList.add('nav-hidden');
        if (bottomStrip) bottomStrip.classList.remove('visible');
      }
    }, 1200);
  }, { passive: true });

  // Mobile menu toggle
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen);
      if (isOpen) {
        navbar.classList.remove('nav-hidden');
      }
    });
  }
}

function closeMobileMenu() {
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  if (mobileDrawer) mobileDrawer.classList.remove('open');
  if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

function highlightActiveNavLink() {
  const sections = document.querySelectorAll('main section[id]');
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 120;
    const sectionId = current.getAttribute('id');
    const navLink = document.querySelector(`.nav-links a[href*="${sectionId}"]`);

    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.classList.add('active');
      } else {
        navLink.classList.remove('active');
      }
    }
  });
}

/* ------------------------------------------------------------
   MAGNETIC HERO PET PORTRAIT (CURSOR PARALLAX)
   ------------------------------------------------------------ */
function initMagneticCard() {
  const card = document.getElementById('heroMagneticCard');
  const photo = document.getElementById('heroPhoto');

  if (!card || !photo || window.matchMedia('(hover: none)').matches) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const deltaX = (x - centerX) / centerX;
    const deltaY = (y - centerY) / centerY;

    const tiltX = -deltaY * 10;
    const tiltY = deltaX * 10;
    const moveX = deltaX * 12;
    const moveY = deltaY * 8;

    photo.style.transform = `scale(1.04) translate(${moveX}px, ${moveY}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    photo.style.transform = 'scale(1) translate(0px, 0px) rotateX(0deg) rotateY(0deg)';
  });
}

/* ------------------------------------------------------------
   SERVICES FILTERING & MODAL
   ------------------------------------------------------------ */
const SERVICES_DATA = {
  wellness: {
    title: 'Routine Wellness Examinations',
    category: 'Primary Care • 30–45 min',
    image: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=800&q=80',
    desc: 'Our unhurried wellness examinations are designed to detect subtle health changes early while keeping your pet relaxed and secure. We evaluate heart, lungs, dental status, abdominal palpation, coat, ears, and joint mobility.',
    highlights: [
      'Nose-to-tail physical assessment by experienced veterinary doctors',
      'Weight, body condition score, and personalized nutrition plan',
      'Cardiopulmonary (heart & lungs) screening with clean stethoscope',
      'Gentle pacing with treats and quiet examination zones'
    ],
    bookingValue: 'Routine Wellness Examination'
  },
  vaccines: {
    title: 'Pet Vaccinations & Immunization',
    category: 'Preventive Care • 20–30 min',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
    desc: 'Vaccines safeguard pets from lethal viral and bacterial threats. We tailor vaccination protocols specifically around your pet’s age, exposure risks, and outdoor lifestyle in Panchkula.',
    highlights: [
      'Puppy & kitten core series (Anti-Rabies, DHPPiL, Parvovirus, Corona, Tricat)',
      'Pre-vaccine vitals check to ensure healthy immune response',
      'Free digital vaccination certificate and reminders',
      'Internal deworming treatments for tapeworms, roundworms, and hookworms'
    ],
    bookingValue: 'Puppy / Kitten Vaccination'
  },
  emergency: {
    title: '24/7 Emergency & Critical Care',
    category: 'Emergency Wing • Immediate Triage',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
    desc: 'Emergencies do not wait for business hours. Curasia Pet Clinic maintains an active 24/7 emergency unit on Amartex Road, Sector 14, Panchkula. We are fully equipped for midnight vehicular trauma, snake or insect bites, heatstroke, acute vomiting, and respiratory distress.',
    highlights: [
      'Always-on duty veterinary doctors and trained nursing staff',
      'Oxygen therapy cages and continuous patient vital monitoring',
      'Emergency IV fluid infusion and pain management protocols',
      'Fast-track blood diagnostics and bedside imaging'
    ],
    bookingValue: '24/7 Emergency Medical Attention'
  },
  surgery: {
    title: 'Soft Tissue Surgery & Sterilization',
    category: 'Surgical Wing • Sterile Theatre',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    desc: 'We perform life-saving emergency and elective surgical procedures in a strictly sterile operating theatre with precision anesthesia and cardiac monitoring.',
    highlights: [
      'Emergency pyometra surgery (uterine infection removal)',
      'Routine canine & feline spaying (ovariohysterectomy) and neutering',
      'Lump removals, wound reconstructive surgery, and abdominal exploration',
      'Comprehensive pre-anesthetic screening and comfortable post-op recovery'
    ],
    bookingValue: 'Soft Tissue Surgery Consultation'
  },
  diagnostics: {
    title: 'Digital Diagnostics & Blood Laboratory',
    category: 'In-House Diagnostics • Same-Day Results',
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80',
    desc: 'Rapid testing is vital for accurate veterinary clinical diagnosis. Our in-house laboratory delivers complete blood counts, biochemical panels, and infectious disease tests in minutes so treatment begins without delay.',
    highlights: [
      'Complete Blood Count (CBC) with platelet and hemoglobin checks',
      'Liver & Kidney function serum profiles (LFT / KFT)',
      'Rapid Parvovirus, Canine Distemper, and Tick Fever snap tests',
      'Clear, plain-language walkthroughs of test results with the doctor'
    ],
    bookingValue: 'In-House Blood Test / Diagnostics'
  },
  grooming: {
    title: 'Professional Pet Grooming & Spa',
    category: 'Grooming & Hygiene • 45–60 min',
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80',
    desc: 'Clean skin and coat are essential for pet comfort and infection prevention. Our gentle pet groomers provide stress-free baths, hygiene trims, and therapeutic medicated washes.',
    highlights: [
      'Warm water bath with pH-balanced pet shampoos & blow dry',
      'Medicated anti-tick, anti-flea, and fungal skin dips',
      'Ear cleaning, eye clearing, and sanitary region trimming',
      'Painless nail clipping and paw pad soothing moisturization'
    ],
    bookingValue: 'Pet Grooming & Medicated Bath'
  }
};

let currentModalServiceKey = 'wellness';

function filterServices(category) {
  const tabs = document.querySelectorAll('.filter-tabs .tab-btn');
  tabs.forEach(tab => {
    if (tab.getAttribute('data-filter') === category) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

function openServiceModal(serviceKey) {
  const data = SERVICES_DATA[serviceKey];
  if (!data) return;

  currentModalServiceKey = serviceKey;
  document.getElementById('serviceModalTitle').textContent = data.title;
  document.getElementById('serviceModalCategory').textContent = data.category;
  document.getElementById('serviceModalImg').src = data.image;
  document.getElementById('serviceModalImg').alt = data.title;
  document.getElementById('serviceModalDesc').textContent = data.desc;

  const listEl = document.getElementById('serviceModalList');
  listEl.innerHTML = '';
  data.highlights.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `• ${item}`;
    listEl.appendChild(li);
  });

  const modal = document.getElementById('serviceDetailModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeServiceModal() {
  const modal = document.getElementById('serviceDetailModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

function bookFromServiceModal() {
  closeServiceModal();
  const data = SERVICES_DATA[currentModalServiceKey];
  openBookingModal(data ? data.bookingValue : '');
}

/* ------------------------------------------------------------
   ABOUT SECTION: EXPERIENCE PILLARS SWITCHER
   ------------------------------------------------------------ */
const PILLARS_DATA = {
  calm: {
    title: 'Quiet, separate spaces for dogs and cats',
    detail: 'Soft acoustics, natural daylight, warm fleece mats, and low-stress handling minimize sensory stress for pets before the examination even begins.'
  },
  emergency: {
    title: '24/7 Emergency Readiness & Critical Care',
    detail: 'Equipped 24 hours a day with duty veterinarians, oxygen support, critical IV therapy, and sterile emergency surgery capability for midnight trauma or acute distress.'
  },
  clarity: {
    title: 'Plain-language summaries & honest pricing',
    detail: 'You leave every appointment with transparent next steps, printed prescription notes, and clear cost expectations upfront with zero surprise charges.'
  },
  facility: {
    title: 'Full In-House Pharmacy, Lab & Grooming Salon',
    detail: 'Complete veterinary infrastructure in Sector 14, Panchkula: digital lab diagnostics, genuine pet medicines, operation theatre, and professional grooming under one roof.'
  }
};

function initExperiencePillars() {
  switchPillar('calm');
}

function switchPillar(pillarKey) {
  const data = PILLARS_DATA[pillarKey];
  if (!data) return;

  const buttons = document.querySelectorAll('.pillar-btn');
  buttons.forEach(btn => {
    if (btn.getAttribute('data-pillar') === pillarKey) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  const box = document.getElementById('pillarContentBox');
  const title = document.getElementById('pillarTitle');
  const detail = document.getElementById('pillarDetail');

  if (box && title && detail) {
    box.style.opacity = '0';
    box.style.transform = 'translateY(6px)';
    setTimeout(() => {
      title.textContent = data.title;
      detail.textContent = data.detail;
      box.style.opacity = '1';
      box.style.transform = 'translateY(0)';
    }, 150);
  }
}

/* ------------------------------------------------------------
   DOCTOR SECTION: ACCORDION
   ------------------------------------------------------------ */
function toggleAccordion(headerBtn) {
  const item = headerBtn.closest('.accordion-item');
  const body = item.querySelector('.accordion-body');
  const isOpen = headerBtn.classList.contains('active');

  // Close all other accordions
  document.querySelectorAll('.accordion-header').forEach(btn => {
    btn.classList.remove('active');
    btn.closest('.accordion-item').querySelector('.accordion-body').classList.remove('show');
  });

  if (!isOpen) {
    headerBtn.classList.add('active');
    body.classList.add('show');
  }
}

/* ------------------------------------------------------------
   JOURNAL ARTICLES & MODAL
   ------------------------------------------------------------ */
const JOURNAL_DATA = {
  article1: {
    title: 'Tick Fever & Monsoon Parasite Prevention in North India',
    meta: '5 min read • Preventive Health • Dr. Curasia Care Team',
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80',
    paragraphs: [
      'In Panchkula, Chandigarh, and the surrounding Shivalik foothills, ticks thrive during warm and humid months. Ticks transmit dangerous hemoprotozoan parasites—most notably Ehrlichia, Babesia, and Anaplasma—which destroy red blood cells and cause severe platelet drops.',
      'Common warning signs include lethargy, sudden high fever, refusal to eat, pale gums, and dark-colored urine. If left untreated for even 48 hours, tick fever can lead to acute renal complications.',
      'Prevention is always gentler and safer than treatment. We recommend regular oral chewables (such as Sarolaner/Fluralaner), medicated anti-tick dips, and a thorough body inspection after walks in grassy sectors or parks.'
    ]
  },
  article2: {
    title: 'The Essential Puppy & Kitten Vaccination Roadmap',
    meta: '4 min read • Pediatric Care • Curasia Immunization Protocol',
    image: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=800&q=80',
    paragraphs: [
      'Bringing home a new puppy or kitten is a joyous milestone, but maternal antibodies fade between 6 to 8 weeks of age, leaving young pets vulnerable to fatal viral infections such as Canine Parvovirus and Feline Panleukopenia.',
      'Our clinic administers the foundational puppy series starting at 6 weeks: Parvovirus/Corona primer, followed by DHPPiL multi-antigen boosters at 9 and 12 weeks, and the mandatory Anti-Rabies vaccine at 12–16 weeks.',
      'Always avoid taking unvaccinated puppies to public parks or dog greeting areas until at least two weeks following their final puppy shot series to allow robust immunity to develop.'
    ]
  },
  article3: {
    title: 'Recognizing Hidden Signs of Pain or Illness in Pets',
    meta: '6 min read • Emergency Awareness • Curasia Diagnostics',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
    paragraphs: [
      'Cats and dogs instinctively mask pain and illness to avoid appearing vulnerable. By the time a pet openly cries out or limps, a condition may have already progressed significantly.',
      'Subtle behavioral cues to look for include hiding in dark corners, sudden reluctance to climb stairs or jump on sofas, excessive panting, sudden changes in litter box habits, or a dull, unkempt coat.',
      'If your pet skips two consecutive meals, vomits bile, or shows swollen abdominal discomfort, visit our 24/7 clinic immediately for a rapid examination and CBC screening.'
    ]
  }
};

function openJournalModal(articleKey) {
  const data = JOURNAL_DATA[articleKey];
  if (!data) return;

  document.getElementById('journalModalTitle').textContent = data.title;
  document.getElementById('journalModalMeta').textContent = data.meta;
  document.getElementById('journalModalImg').src = data.image;
  document.getElementById('journalModalImg').alt = data.title;

  const contentEl = document.getElementById('journalModalContent');
  contentEl.innerHTML = '';
  data.paragraphs.forEach(para => {
    const p = document.createElement('p');
    p.textContent = para;
    contentEl.appendChild(p);
  });

  const modal = document.getElementById('journalModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeJournalModal() {
  const modal = document.getElementById('journalModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

/* ------------------------------------------------------------
   APPOINTMENT BOOKING MODAL
   ------------------------------------------------------------ */
function initBookingDefaults() {
  const dateInput = document.getElementById('bookDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }
}

function openBookingModal(preselectedService = '') {
  const modal = document.getElementById('bookingModal');
  const formBox = document.getElementById('modalFormContainer');
  const successBox = document.getElementById('modalSuccessContainer');

  formBox.classList.remove('hidden');
  successBox.classList.add('hidden');

  if (preselectedService) {
    const serviceSelect = document.getElementById('bookService');
    if (serviceSelect) {
      serviceSelect.value = preselectedService;
    }
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

function handleBookingSubmit(e) {
  e.preventDefault();

  const service = document.getElementById('bookService').value;
  const date = document.getElementById('bookDate').value;
  const time = document.getElementById('bookTime').value;
  const petName = document.getElementById('petName').value.trim();
  const species = document.getElementById('petSpecies').value;
  const ownerName = document.getElementById('ownerName').value.trim();
  const ownerPhone = document.getElementById('ownerPhone').value.trim();
  const notes = document.getElementById('ownerNotes').value.trim();

  // Build Summary Card
  const summaryEl = document.getElementById('bookingSummaryCard');
  summaryEl.innerHTML = `
    <strong>Appointment Details:</strong><br>
    • <strong>Service:</strong> ${service}<br>
    • <strong>Date &amp; Slot:</strong> ${date} (${time})<br>
    • <strong>Pet:</strong> ${petName} (${species})<br>
    • <strong>Pet Parent:</strong> ${ownerName} (<a href="tel:${ownerPhone}">${ownerPhone}</a>)<br>
    ${notes ? `• <strong>Notes:</strong> ${notes}<br>` : ''}
    • <strong>Clinic Location:</strong> Sector 14, Panchkula (Open 24/7)
  `;

  // Pre-fill WhatsApp URL for 1-click confirmation
  const rawText = `*New Appointment Request - Curasia Pet Clinic*\n\n` +
    `• *Service:* ${service}\n` +
    `• *Preferred Date:* ${date}\n` +
    `• *Time Slot:* ${time}\n` +
    `• *Pet Name:* ${petName} (${species})\n` +
    `• *Parent Name:* ${ownerName}\n` +
    `• *Phone:* ${ownerPhone}\n` +
    (notes ? `• *Notes:* ${notes}\n` : '') +
    `\nPlease confirm our appointment slot. Thank you!`;

  const waUrl = `https://wa.me/918511007039?text=${encodeURIComponent(rawText)}`;
  document.getElementById('whatsappSendBtn').href = waUrl;

  // Switch to success view
  document.getElementById('modalFormContainer').classList.add('hidden');
  document.getElementById('modalSuccessContainer').classList.remove('hidden');
}

/* ------------------------------------------------------------
   INTERACTIVE CHATBOT WIDGET
   ------------------------------------------------------------ */
function toggleChatWidget() {
  const popup = document.getElementById('chatPopup');
  const isOpen = popup.classList.toggle('open');
  popup.setAttribute('aria-hidden', !isOpen);

  if (isOpen) {
    const dot = document.querySelector('.chat-unread-dot');
    if (dot) dot.style.display = 'none';
    setTimeout(() => {
      document.getElementById('chatInput').focus();
    }, 200);
  }
}

function sendQuickPrompt(promptText) {
  addChatMessage(promptText, 'user');
  generateBotReply(promptText);
}

function handleChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;

  addChatMessage(text, 'user');
  input.value = '';
  generateBotReply(text);
}

function addChatMessage(messageText, sender = 'bot') {
  const container = document.getElementById('chatMessages');
  const msgEl = document.createElement('div');
  msgEl.className = `chat-msg msg-${sender}`;

  const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  msgEl.innerHTML = `
    <div class="msg-bubble">${messageText}</div>
    <span class="msg-time">${timeStr}</span>
  `;

  container.appendChild(msgEl);
  container.scrollTop = container.scrollHeight;
}

function generateBotReply(userQuery) {
  const q = userQuery.toLowerCase();
  let reply = '';

  if (q.includes('hour') || q.includes('time') || q.includes('timing') || q.includes('open')) {
    reply = 'Curasia Pet Clinic is <strong>open 24 Hours, 7 Days a week</strong> including Sundays and holidays! Our emergency unit is staffed all night.';
  } else if (q.includes('emergency') || q.includes('night') || q.includes('vomit') || q.includes('urgent') || q.includes('accident')) {
    reply = 'For any emergency, call our direct 24/7 hotline at <a href="tel:+918511007039" style="color:#1F398D;font-weight:700;">+91 85110 07039</a> and visit our clinic immediately on Amartex Road, Sector 14, Panchkula.';
  } else if (q.includes('location') || q.includes('where') || q.includes('address') || q.includes('panchkula')) {
    reply = 'We are located on <strong>Amartex Road, Sector 14, Panchkula, Haryana (Near CSB Bank & Little Idli)</strong>. <a href="https://maps.app.goo.gl/h2PLEdhMqwk4ex9J9" target="_blank" style="color:#1F398D;text-decoration:underline;">Click here to open in Google Maps</a>.';
  } else if (q.includes('book') || q.includes('appointment') || q.includes('schedule')) {
    reply = 'You can easily request a visit by clicking the <strong>"Book Visit"</strong> button or chatting with us on <a href="https://wa.me/918511007039" target="_blank" style="color:#25D366;font-weight:700;">WhatsApp (+91 85110 07039)</a>.';
  } else if (q.includes('vaccin') || q.includes('shot') || q.includes('rabies') || q.includes('puppy')) {
    reply = 'We provide complete puppy, kitten, and adult pet immunization including Anti-Rabies, DHPPiL, Corona, and Tricat vaccines with digital vaccination cards.';
  } else if (q.includes('groom') || q.includes('bath') || q.includes('hair') || q.includes('tick')) {
    reply = 'Yes! We have gentle pet groomers providing medicated anti-tick baths, full coat styling, hygienic trimming, ear cleansing, and nail clipping.';
  } else if (q.includes('surgery') || q.includes('operation') || q.includes('pyometra') || q.includes('spay') || q.includes('neuter')) {
    reply = 'Our surgical wing conducts emergency pyometra, spaying, neutering, and wound reconstruction in a sterile, continuously monitored operation theatre.';
  } else {
    reply = 'Thank you for reaching out! Our team in Sector 14 Panchkula is available 24/7 to help your pet. Would you like to <a href="javascript:void(0)" onclick="openBookingModal()" style="color:#1F398D;font-weight:700;">book an appointment</a> or call us at <a href="tel:+918511007039" style="color:#1F398D;font-weight:700;">+91 85110 07039</a>?';
  }

  // Artificial short delay for realistic bot typing
  setTimeout(() => {
    addChatMessage(reply, 'bot');
  }, 400);
}

/* ------------------------------------------------------------
   COPYRIGHT YEAR & GLOBAL ESC KEY LISTENER
   ------------------------------------------------------------ */
function initCopyrightYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBookingModal();
      closeServiceModal();
      closeJournalModal();
      const popup = document.getElementById('chatPopup');
      if (popup && popup.classList.contains('open')) toggleChatWidget();
    }
  });

  // Close modals on clicking backdrop
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeBookingModal();
        closeServiceModal();
        closeJournalModal();
      }
    });
  });
}
