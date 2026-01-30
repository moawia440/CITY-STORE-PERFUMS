"use strict";

/** ✅ غيّر رقم واتساب هنا (بدون +) */
const WHATSAPP_NUMBER = "201000051078";

/** ✅ بيانات المنتجات (ضفت img لكل منتج) */
const PRODUCTS = [
  {
    id: "p1",
    name: "عطر النخبة",
    price: 350,
    currency: "ج.م",
    family: "oriental",
    familyLabel: "شرقي",
    img: "assest/perfum.jpeg", // ✅ غيّرها لصورة المنتج الحقيقي
    tags: ["الأكثر طلبًا", "ثبات عالي"],
    notes: {
      top: ["حمضيات", "برغموت"],
      mid: ["عنبر", "ورد"],
      base: ["عود", "فانيلا"],
    },
    longevity: 5,
    sillage: 4,
  },
  {
    id: "p2",
    name: " Perfum Invictus",
    price: 2950,
    currency: "ج.م",
    family: "woody",
    familyLabel: "خشبي",
    img: "assest/perfum2.jpeg",
    tags: ["فاخر", "عود"],
    notes: {
      top: ["فلفل وردي", "ليمون"],
      mid: ["جلد", "بخور"],
      base: ["عود", "مسك"],
    },
    longevity: 5,
    sillage: 5,
  },
  {
    id: "p3",
    name: "Perfum Bleu de Chanel",
    price: 1950,
    currency: "ج.م",
    family: "citrus",
    familyLabel: "حمضي",
    img: "assest/perfum3.jpeg",
    tags: ["منعش", "نهاري"],
    notes: {
      top: ["برتقال", "ليمون"],
      mid: ["نيرولي", "زهور بيضاء"],
      base: ["خشب أرز", "مسك"],
    },
    longevity: 3,
    sillage: 3,
  },
  {
    id: "p4",
    name: " Perfum Sauvage Dior",
    price: 2250,
    currency: "ج.م",
    family: "floral",
    familyLabel: "زهري",
    img: "assest/perfum4.jpeg",
    tags: ["ناعم", "مميز"],
    notes: {
      top: ["كمثرى", "ورد"],
      mid: ["ياسمين", "زهر البرتقال"],
      base: ["باتشولي", "مسك"],
    },
    longevity: 4,
    sillage: 3,
  },
  {
    id: "p5",
    name: " Perfum Gucci Dulty",
    price: 2450,
    currency: "ج.م",
    family: "oriental",
    familyLabel: "شرقي",
    img: "assest/perfum5.jpeg",
    tags: ["بخور", "مسائي"],
    notes: {
      top: ["توابل", "زعفران"],
      mid: ["بخور", "عنبر"],
      base: ["خشب صندل", "فانيلا"],
    },
    longevity: 5,
    sillage: 4,
  },
  {
    id: "p6",
    name: " Perfum Hero Burberr",
    price: 1750,
    currency: "ج.م",
    family: "woody",
    familyLabel: "خشبي",
    img: "assest/perfum6.jpeg",
    tags: ["رجالي", "ثبات"],
    notes: {
      top: ["لافندر", "جريب فروت"],
      mid: ["جلد", "أخشاب"],
      base: ["باتشولي", "عنبر"],
    },
    longevity: 4,
    sillage: 4,
  },
];

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const grid = $("#productGrid");
const searchInput = $("#searchInput");
const filterBtns = $$(".pill");

const modal = $("#modal");
const modalBackdrop = $("#modalBackdrop");
const modalClose = $("#modalClose");

const modalName = $("#modalName");
const modalPrice = $("#modalPrice");
const modalFamily = $("#modalFamily");
const notesTop = $("#notesTop");
const notesMid = $("#notesMid");
const notesBase = $("#notesBase");
const longevity = $("#longevity");
const sillage = $("#sillage");
const modalWhats = $("#modalWhats");
const modalCopy = $("#modalCopy");
const modalImg = $("#modalImg"); // ✅ الآن img في HTML

const yearEl = $("#year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/** روابط واتساب عامة */
const ctaWhats = $("#ctaWhats");
const ctaWhatsMobile = $("#ctaWhatsMobile");
const ctaWhatsFooter = $("#ctaWhatsFooter");
const floatWa = $("#floatWa");
const whatsappLink = $("#whatsappLink");

function buildWhatsAppLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function setGlobalWhatsLinks() {
  const baseMsg = "السلام عليكم، أريد الاستفسار عن عطور CITY STORE PERFUMS.";
  const link = buildWhatsAppLink(baseMsg);

  [ctaWhats, ctaWhatsMobile, ctaWhatsFooter, floatWa].forEach((el) => {
    if (!el) return;
    el.href = link;
    el.target = "_blank";
    el.rel = "noopener";
  });

  if (whatsappLink) {
    whatsappLink.href = link;
    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener";
    whatsappLink.textContent = "واتساب";
  }
}

/** Menu (Mobile) */
const navToggle = $("#navToggle");
const mobileNav = $("#mobileNav");
if (navToggle && mobileNav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    mobileNav.hidden = expanded;
  });

  $$("#mobileNav a").forEach((a) => {
    a.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}

/** State */
let state = { filter: "all", query: "" };

function formatPrice(p, c) {
  return `${Number(p).toLocaleString("ar-EG")} ${c}`;
}

function familyKeyToLabel(key) {
  switch (key) {
    case "woody":
      return "خشبي";
    case "citrus":
      return "حمضي";
    case "oriental":
      return "شرقي";
    case "floral":
      return "زهري";
    default:
      return "الكل";
  }
}

function buildProductMessage(prod) {
  const notes = [
    ...(prod.notes?.top || []),
    ...(prod.notes?.mid || []),
    ...(prod.notes?.base || []),
  ]
    .slice(0, 6)
    .join("، ");

  return (
    `السلام عليكم، أريد طلب عطر (${prod.name}) بسعر (${formatPrice(prod.price, prod.currency)}).` +
    (notes ? ` النوتات: ${notes}.` : "") +
    ` هل هو متاح؟`
  );
}

function createCard(prod) {
  const card = document.createElement("article");
  card.className = "card";
  card.setAttribute("data-id", prod.id);

  // ✅ مربع الصورة + img داخل HTML DOM
  const imgWrap = document.createElement("div");
  imgWrap.className = "card__img";

  const photo = document.createElement("img");
  photo.className = "card__photo";
  photo.src = prod.img || "assest/perfum.jpeg";
  photo.alt = prod.name || "صورة عطر";
  photo.loading = "lazy";

  imgWrap.appendChild(photo);

  const body = document.createElement("div");
  body.className = "card__body";

  const top = document.createElement("div");
  top.className = "card__top";

  const name = document.createElement("h3");
  name.className = "card__name";
  name.textContent = prod.name;

  const price = document.createElement("div");
  price.className = "card__price";
  price.textContent = formatPrice(prod.price, prod.currency);

  top.appendChild(name);
  top.appendChild(price);

  const meta = document.createElement("div");
  meta.className = "card__meta";

  const family = document.createElement("span");
  family.className = "tag tag--emerald";
  family.textContent = prod.familyLabel || familyKeyToLabel(prod.family);
  meta.appendChild(family);

  (prod.tags || []).slice(0, 2).forEach((t) => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = t;
    meta.appendChild(tag);
  });

  const actions = document.createElement("div");
  actions.className = "card__actions";

  const detailsBtn = document.createElement("button");
  detailsBtn.className = "smallbtn";
  detailsBtn.type = "button";
  detailsBtn.textContent = "التفاصيل";
  detailsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openModal(prod.id);
  });

  const waBtn = document.createElement("a");
  waBtn.className = "smallbtn smallbtn--gold";
  waBtn.textContent = "اطلب واتساب";
  waBtn.href = buildWhatsAppLink(buildProductMessage(prod));
  waBtn.target = "_blank";
  waBtn.rel = "noopener";
  waBtn.addEventListener("click", (e) => e.stopPropagation());

  actions.appendChild(detailsBtn);
  actions.appendChild(waBtn);

  body.appendChild(top);
  body.appendChild(meta);
  body.appendChild(actions);

  card.appendChild(imgWrap);
  card.appendChild(body);

  card.addEventListener("click", () => openModal(prod.id));

  return card;
}

function render() {
  if (!grid) return;

  const q = state.query.trim().toLowerCase();
  const f = state.filter;

  const filtered = PRODUCTS.filter((p) => {
    const matchesFilter = f === "all" ? true : p.family === f;
    const matchesQuery = q ? (p.name || "").toLowerCase().includes(q) : true;
    return matchesFilter && matchesQuery;
  });

  grid.innerHTML = "";
  if (!filtered.length) {
    grid.innerHTML = `
      <div class="muted" style="grid-column: span 12; padding: 18px;">
        لا توجد نتائج مطابقة… جرّب تغيير الفلتر أو البحث.
      </div>`;
    return;
  }

  filtered.forEach((p) => grid.appendChild(createCard(p)));
}

/** Filters */
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    state.filter = btn.dataset.filter || "all";
    render();
  });
});

/** Search */
let searchTimer = null;
if (searchInput) {
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = searchInput.value || "";
      render();
    }, 120);
  });
}

/** Modal */
let currentProduct = null;

function fillNotes(container, items) {
  if (!container) return;
  container.innerHTML = "";
  items.forEach((it) => {
    const chip = document.createElement("span");
    chip.className = "note-chip";
    chip.textContent = it;
    container.appendChild(chip);
  });
}

function fillBars(container, n) {
  if (!container) return;
  container.innerHTML = "";
  const total = 5;
  for (let i = 1; i <= total; i++) {
    const bar = document.createElement("span");
    bar.className = "bar" + (i <= n ? " is-on" : "");
    container.appendChild(bar);
  }
}

function openModal(id) {
  const prod = PRODUCTS.find((p) => p.id === id);
  if (!prod || !modal) return;
  currentProduct = prod;

  if (modalName) modalName.textContent = prod.name;
  if (modalPrice)
    modalPrice.textContent = formatPrice(prod.price, prod.currency);
  if (modalFamily)
    modalFamily.textContent = prod.familyLabel || familyKeyToLabel(prod.family);

  // ✅ صورة المودال الآن img
  if (modalImg) {
    modalImg.src = prod.img || "assest/perfum.jpeg";
    modalImg.alt = prod.name || "صورة عطر";
  }

  fillNotes(notesTop, prod.notes?.top || []);
  fillNotes(notesMid, prod.notes?.mid || []);
  fillNotes(notesBase, prod.notes?.base || []);

  fillBars(longevity, prod.longevity || 3);
  fillBars(sillage, prod.sillage || 3);

  const waMsg = buildProductMessage(prod);
  if (modalWhats) {
    modalWhats.href = buildWhatsAppLink(waMsg);
    modalWhats.target = "_blank";
    modalWhats.rel = "noopener";
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  currentProduct = null;
}

if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
if (modalClose) modalClose.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && modal.classList.contains("is-open"))
    closeModal();
});

if (modalCopy) {
  modalCopy.addEventListener("click", async () => {
    if (!currentProduct) return;

    const text =
      `عطر: ${currentProduct.name}\n` +
      `السعر: ${formatPrice(currentProduct.price, currentProduct.currency)}\n` +
      `الفئة: ${currentProduct.familyLabel || familyKeyToLabel(currentProduct.family)}\n` +
      `نوتات عليا: ${(currentProduct.notes?.top || []).join("، ")}\n` +
      `قلب: ${(currentProduct.notes?.mid || []).join("، ")}\n` +
      `قاعدة: ${(currentProduct.notes?.base || []).join("، ")}\n`;

    try {
      await navigator.clipboard.writeText(text);
      modalCopy.textContent = "تم النسخ ✓";
      setTimeout(() => (modalCopy.textContent = "نسخ التفاصيل"), 1200);
    } catch {
      modalCopy.textContent = "تعذر النسخ";
      setTimeout(() => (modalCopy.textContent = "نسخ التفاصيل"), 1200);
    }
  });
}

/** Init */
setGlobalWhatsLinks();
render();

// City Store coords from the provided Google Maps link
const CITY_STORE = [31.2012714, 29.8876538];

const map = L.map("leafletMap", {
  scrollWheelZoom: false, // اختياري: يمنع الزووم بالماوس داخل الصفحة
}).setView(CITY_STORE, 16);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

L.marker(CITY_STORE).addTo(map).bindPopup("City Store").openPopup();

// ST Header Mobile Toggle
(() => {
  const burger = document.getElementById("stBurger");
  const menu = document.getElementById("stMnav");
  if (!burger || !menu) return;

  burger.addEventListener("click", () => {
    const open = !menu.hasAttribute("hidden");
    burger.setAttribute("aria-expanded", String(!open));
    if (open) menu.setAttribute("hidden", "");
    else menu.removeAttribute("hidden");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.setAttribute("hidden", "");
      burger.setAttribute("aria-expanded", "false");
    });
  });
})();
