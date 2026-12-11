/* ==========================================================================
   LEO — MASTER BARBER | Interactive Features & WhatsApp Scheduling
   ========================================================================== */

// >>> UPDATE THIS NUMBER WITH LEO'S REAL WHATSAPP (country code + number, digits only) <<<
const WHATSAPP_NUMBER = "15550192834";
const DISPLAY_PHONE = "+1 (555) 019-2834";

const CUTS = [
  {
    id: "skin-fade-crop",
    name: "Skin Fade & Textured Crop",
    category: "fade",
    categoryLabel: "Fade",
    price: 45,
    duration: "45 min",
    img: "img/cut-skin-fade.jpg",
    desc: "Seamless zero-skin transition paired with point-cut texture on top and a razor-sharp fringe.",
  },
  {
    id: "classic-taper",
    name: "Classic Taper & Slick Back",
    category: "classic",
    categoryLabel: "Classic",
    price: 45,
    duration: "45 min",
    img: "img/cut-classic-taper.jpg",
    desc: "Timeless scissor-over-comb silhouette with clean temple tapers and effortless combed movement.",
  },
  {
    id: "drop-fade-beard",
    name: "Drop Fade & Beard Sculpt",
    category: "beard",
    categoryLabel: "Fade + Beard",
    price: 65,
    duration: "60 min",
    img: "img/cut-drop-fade-beard.jpg",
    desc: "Contoured mid drop fade blended smoothly into a sculpted beard with straight-razor cheek lines.",
  },
  {
    id: "buzz-lineup",
    name: "Precision Scissor & Line-Up",
    category: "fade",
    categoryLabel: "Detailing",
    price: 35,
    duration: "30 min",
    img: "img/cut-buzz-lineup.jpg",
    desc: "Clean perimeter detailing, razor-sharp hairline sculpting, and neck taper between full cuts.",
  },
  {
    id: "scissor-flow",
    name: "Tailored Scissor Flow",
    category: "classic",
    categoryLabel: "Scissor Cut",
    price: 50,
    duration: "50 min",
    img: "img/cut-scissor-flow.jpg",
    desc: "All-scissor layered cut engineered for medium-to-long hair that falls naturally with zero bulk.",
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave & Beard Detail",
    category: "beard",
    categoryLabel: "Beard & Shave",
    price: 35,
    duration: "35 min",
    img: "img/cut-beard-shave.jpg",
    desc: "Essential-oil steam towels, rich sandalwood lather, straight-razor precision, and soothing cold compress.",
  },
];

const EXTRA_SERVICES = [
  {
    id: "full-executive",
    name: "The Executive Experience",
    price: 80,
    duration: "75 min",
    desc: "Any signature haircut, full beard sculpt or hot towel shave, purifying charcoal mask, and wash.",
  },
];

const ALL_SERVICES = [...CUTS, ...EXTRA_SERVICES];
const TIME_SLOTS = ["09:00", "10:00", "11:00", "12:30", "14:00", "15:30", "17:00", "18:30"];

document.addEventListener("DOMContentLoaded", () => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ---------- 1. Intro Curtain ---------- */
  const finishIntro = () => {
    $("#introCurtain").classList.add("done");
    document.body.classList.add("loaded");
  };
  window.addEventListener("load", () => setTimeout(finishIntro, 550));
  setTimeout(finishIntro, 2400);

  /* ---------- 2. Subtle Desktop Pointer Ring & Magnetic Buttons ---------- */
  const ring = $("#cursorRing");
  if (window.matchMedia("(hover: hover)").matches && ring) {
    let mx = innerWidth / 2;
    let my = innerHeight / 2;
    let rx = mx;
    let ry = my;

    addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      ring.classList.add("visible");
    });

    (function moveRing() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(moveRing);
    })();

    document.addEventListener("mouseover", (e) => {
      if (e.target.closest("a, button, .cut-thumb, .price-row, input, select")) {
        ring.classList.add("active");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("a, button, .cut-thumb, .price-row, input, select")) {
        ring.classList.remove("active");
      }
    });
  }

  $$(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.24;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });

  /* ---------- 3. Navbar, Scroll Progress & Hero Parallax ---------- */
  const navbar = $("#navbar");
  const progressBar = $("#scrollProgress");
  const heroBg = $("#heroBg");
  const hamburger = $("#hamburger");
  const navLinks = $("#navLinks");

  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("no-scroll", isOpen);
  });

  $$("a", navLinks).forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
    });
  });

  function onScroll() {
    const y = scrollY;
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    progressBar.style.width = `${maxScroll > 0 ? (y / maxScroll) * 100 : 0}%`;
    navbar.classList.toggle("scrolled", y > 40);

    if (y < innerHeight && document.body.classList.contains("loaded")) {
      heroBg.style.transform = `translateY(${y * 0.24}px) scale(1)`;
    }
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Active section spy
  const sectionSpy = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = en.target.id;
        $$("a", navLinks).forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-42% 0px -50% 0px" }
  );
  $$("main section[id]").forEach((s) => sectionSpy.observe(s));

  /* ---------- 4. Scroll Reveal & Counters ---------- */
  const revealIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          revealIO.unobserve(en.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
  );
  $$(".reveal").forEach((el) => revealIO.observe(el));

  const counterIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = Number(el.dataset.target);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const duration = 1600;

        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(eased * target).toLocaleString("en-US") + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        counterIO.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  $$(".counter").forEach((c) => counterIO.observe(c));

  /* ---------- 5. Live Studio Open/Closed Indicator ---------- */
  (function updateStudioStatus() {
    const now = new Date();
    const day = now.getDay(); // 0=Sun, 1=Mon, 2..5=Tue..Fri, 6=Sat
    const hour = now.getHours() + now.getMinutes() / 60;
    const isOpen = (day >= 2 && day <= 5 && hour >= 9 && hour < 20) || (day === 6 && hour >= 9 && hour < 18);
    const pill = $("#studioPill");
    pill.classList.toggle("open", isOpen);
    $(".pill-text", pill).textContent = isOpen ? "Chair Open Today" : "By Appointment";
  })();

  /* ---------- 6. Signature Cuts Lookbook & Filter ---------- */
  const cutsGrid = $("#cutsGrid");
  const filterBtns = $$(".filter-btn");
  const filterPill = $("#filterPill");

  function moveFilterPill(btn) {
    if (!btn || !filterPill) return;
    filterPill.style.left = `${btn.offsetLeft}px`;
    filterPill.style.width = `${btn.offsetWidth}px`;
  }

  function renderCuts(filter = "all") {
    const items = filter === "all" ? CUTS : CUTS.filter((c) => c.category === filter);
    cutsGrid.innerHTML = items
      .map(
        (cut, i) => `
      <article class="cut-card" style="animation-delay:${i * 0.07}s">
        <div class="cut-thumb" data-open-lb="${cut.id}">
          <span class="cut-tag">${cut.categoryLabel}</span>
          <button class="cut-zoom" type="button" data-open-lb="${cut.id}" aria-label="View ${cut.name} up close">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M11 8v6M8 11h6" stroke-linecap="round"/>
            </svg>
          </button>
          <img src="${cut.img}" alt="${cut.name} by Leo Master Barber" loading="lazy" />
        </div>
        <div class="cut-body">
          <div class="cut-head">
            <h3>${cut.name}</h3>
            <span class="cut-price">$${cut.price}</span>
          </div>
          <p>${cut.desc}</p>
          <div class="cut-foot">
            <span class="cut-time">◷ ${cut.duration}</span>
            <button type="button" class="book-cut-btn" data-book-cut="${cut.id}">Book This Cut</button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      moveFilterPill(btn);
      renderCuts(btn.dataset.filter);
    });
  });

  renderCuts("all");
  const syncPill = () => moveFilterPill($(".filter-btn.active"));
  requestAnimationFrame(syncPill);
  addEventListener("resize", syncPill);
  if (document.fonts) document.fonts.ready.then(syncPill);

  /* ---------- 7. Service Menu List ---------- */
  const priceList = $("#priceList");
  priceList.innerHTML = ALL_SERVICES.map(
    (s) => `
    <li class="price-row" data-book-cut="${s.id}" tabindex="0" role="button" aria-label="Select ${s.name} to book">
      <div class="price-row-main">
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
      </div>
      <div class="price-row-right">
        <strong>$${s.price}</strong>
        <small>${s.duration}</small>
      </div>
    </li>`
  ).join("");

  /* ---------- 8. Lightbox Modal ---------- */
  const lightbox = $("#lightbox");
  let activeLightboxCut = null;

  function openLightbox(id) {
    const cut = CUTS.find((c) => c.id === id);
    if (!cut) return;
    activeLightboxCut = cut;
    $("#lbImg").src = cut.img;
    $("#lbImg").alt = cut.name;
    $("#lbCat").textContent = cut.categoryLabel;
    $("#lbTitle").textContent = cut.name;
    $("#lbDesc").textContent = cut.desc;
    $("#lbDuration").textContent = cut.duration;
    $("#lbPrice").textContent = `$${cut.price}`;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbBackdrop").addEventListener("click", closeLightbox);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });

  $("#lbBookBtn").addEventListener("click", () => {
    if (!activeLightboxCut) return;
    const id = activeLightboxCut.id;
    closeLightbox();
    selectServiceAndScroll(id);
  });

  // Event delegation for gallery & service menu clicks
  document.addEventListener("click", (e) => {
    const bookTrigger = e.target.closest("[data-book-cut]");
    if (bookTrigger) {
      e.stopPropagation();
      selectServiceAndScroll(bookTrigger.dataset.bookCut);
      return;
    }
    const lbTrigger = e.target.closest("[data-open-lb]");
    if (lbTrigger) {
      openLightbox(lbTrigger.dataset.openLb);
    }
  });

  priceList.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const row = e.target.closest("[data-book-cut]");
      if (row) {
        e.preventDefault();
        selectServiceAndScroll(row.dataset.bookCut);
      }
    }
  });

  /* ---------- 9. Interactive WhatsApp Scheduling ---------- */
  const serviceSelect = $("#serviceSelect");
  const dateInput = $("#dateInput");
  const quickDays = $("#quickDays");
  const timeSlotsWrap = $("#timeSlots");
  const clientName = $("#clientName");
  const clientNotes = $("#clientNotes");
  const previewText = $("#previewText");
  const summaryPrice = $("#summaryPrice");
  const bookingForm = $("#bookingForm");

  $("#displayPhone").textContent = `${DISPLAY_PHONE} · Replies within 15 min`;

  // Populate service dropdown
  serviceSelect.innerHTML = ALL_SERVICES.map(
    (s) => `<option value="${s.id}">${s.name} — $${s.price} (${s.duration})</option>`
  ).join("");

  // Build next 4 open days (skipping Sunday=0 and Monday=1)
  function formatISODate(d) {
    const yr = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, "0");
    const da = String(d.getDate()).padStart(2, "0");
    return `${yr}-${mo}-${da}`;
  }

  function formatPrettyDate(iso) {
    if (!iso) return "Not selected";
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  }

  const upcomingOpenDays = [];
  const cursorDate = new Date();
  // If late in the day, start suggesting tomorrow
  if (cursorDate.getHours() >= 18) cursorDate.setDate(cursorDate.getDate() + 1);
  while (upcomingOpenDays.length < 4) {
    const dow = cursorDate.getDay();
    if (dow >= 2 && dow <= 6) {
      upcomingOpenDays.push(new Date(cursorDate));
    }
    cursorDate.setDate(cursorDate.getDate() + 1);
  }

  dateInput.min = formatISODate(new Date());
  dateInput.value = formatISODate(upcomingOpenDays[0]);

  quickDays.innerHTML = upcomingOpenDays
    .map((d, idx) => {
      const iso = formatISODate(d);
      const wk = d.toLocaleDateString("en-US", { weekday: "short" });
      const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      return `<button type="button" class="day-chip ${idx === 0 ? "active" : ""}" data-date="${iso}">
        <small>${wk}</small><strong>${label}</strong>
      </button>`;
    })
    .join("");

  quickDays.addEventListener("click", (e) => {
    const chip = e.target.closest(".day-chip");
    if (!chip) return;
    dateInput.value = chip.dataset.date;
    syncQuickDayChips();
    updateWhatsAppPreview();
  });

  function syncQuickDayChips() {
    $$(".day-chip", quickDays).forEach((c) => c.classList.toggle("active", c.dataset.date === dateInput.value));
  }

  dateInput.addEventListener("change", () => {
    syncQuickDayChips();
    updateWhatsAppPreview();
  });

  // Render time slots
  let selectedTime = TIME_SLOTS[2]; // default 11:00
  timeSlotsWrap.innerHTML = TIME_SLOTS.map(
    (t) => `<button type="button" class="slot-btn ${t === selectedTime ? "active" : ""}" data-time="${t}" role="radio" aria-checked="${t === selectedTime}">${t}</button>`
  ).join("");

  timeSlotsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".slot-btn");
    if (!btn) return;
    selectedTime = btn.dataset.time;
    $$(".slot-btn", timeSlotsWrap).forEach((b) => {
      const active = b.dataset.time === selectedTime;
      b.classList.toggle("active", active);
      b.setAttribute("aria-checked", String(active));
    });
    updateWhatsAppPreview();
  });

  function getSelectedService() {
    return ALL_SERVICES.find((s) => s.id === serviceSelect.value) || ALL_SERVICES[0];
  }

  function buildWhatsAppMessage() {
    const svc = getSelectedService();
    const name = clientName.value.trim() || "[Your Name]";
    const dateStr = formatPrettyDate(dateInput.value);
    const notes = clientNotes.value.trim();

    let msg = `Hi Leo! I'd like to schedule an appointment:\n`;
    msg += `• Name: ${name}\n`;
    msg += `• Service: ${svc.name} ($${svc.price})\n`;
    msg += `• Date: ${dateStr}\n`;
    msg += `• Time: ${selectedTime}`;
    if (notes) msg += `\n• Notes: ${notes}`;
    return msg;
  }

  function updateWhatsAppPreview() {
    const svc = getSelectedService();
    summaryPrice.textContent = `$${svc.price} · ${svc.duration}`;
    previewText.textContent = buildWhatsAppMessage();
  }

  [serviceSelect, clientName, clientNotes].forEach((el) => {
    el.addEventListener("input", updateWhatsAppPreview);
    el.addEventListener("change", updateWhatsAppPreview);
  });
  updateWhatsAppPreview();

  function selectServiceAndScroll(serviceId) {
    serviceSelect.value = serviceId;
    updateWhatsAppPreview();
    const svc = getSelectedService();
    $("#schedule").scrollIntoView({ behavior: "smooth", block: "start" });
    bookingForm.classList.remove("highlight");
    void bookingForm.offsetWidth;
    bookingForm.classList.add("highlight");
    showToast(`Selected "${svc.name}" — pick a day & send on WhatsApp`);
    setTimeout(() => clientName.focus({ preventScroll: true }), 650);
  }

  // Submit -> open WhatsApp with pre-filled booking message
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clientName.classList.remove("invalid");
    dateInput.classList.remove("invalid");

    if (clientName.value.trim().length < 2) {
      clientName.classList.add("invalid");
      clientName.focus();
      showToast("Please enter your name before opening WhatsApp.");
      return;
    }

    if (!dateInput.value) {
      dateInput.classList.add("invalid");
      dateInput.focus();
      showToast("Please choose a preferred date.");
      return;
    }

    const message = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp with your appointment details...");
  });

  // Direct WhatsApp links (footer + quick chat)
  const genericMsg = encodeURIComponent("Hi Leo! I'd like to check your next available time for a haircut.");
  const directWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${genericMsg}`;
  $("#footerWaLink").href = directWaUrl;

  /* ---------- 10. Toast Helper & Footer Year ---------- */
  const toastEl = $("#toast");
  let toastTimer;
  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
  }

  $("#year").textContent = new Date().getFullYear();
});
