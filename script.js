// ====== EDIT THESE ======
const CONFIG = {
  bedrooms: "3",
  rent: "₹ 00,000 / month",
  location: "Flat G2, Block B, The Lawnz Apartments, Kokapet, Hyderabad, Telangana 500075",
  mapQuery: "The Lawnz Apartments Kokapet Hyderabad 500075",
  phone: "+918019571919",      // digits with country code
  whatsapp: "918019571919",    // country code + number, no + or spaces
};
// ========================

document.querySelectorAll("[data-cfg]").forEach(el => {
  const k = el.dataset.cfg;
  if (k === "phoneLink") { el.href = "tel:" + CONFIG.phone; el.textContent = CONFIG.phone; }
  else if (k === "mapLink") { el.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CONFIG.mapQuery); }
  else if (k === "waLink") { el.href = "https://wa.me/" + CONFIG.whatsapp; }
  else if (CONFIG[k]) el.textContent = CONFIG[k];
});

// Photos: put files in /images using the names in index.html (data-photo).
// Missing photos show a placeholder; missing gallery tiles are hidden.
let loaded = 0;
document.querySelectorAll("[data-photo]").forEach(el => {
  const src = "images/" + el.dataset.photo;
  const img = new Image();
  img.onload = () => { el.style.backgroundImage = `url("${src}")`; el.dataset.src = src; loaded++; el.classList.remove("empty"); note(); };
  img.onerror = () => { el.classList.add("empty"); if (el.closest(".g")) el.closest(".g").classList.add("missing"); note(); };
  img.src = src;
});
function note() {
  const n = document.getElementById("photoNote");
  if (n) n.style.display = document.querySelectorAll(".g:not(.missing)").length ? "none" : "block";
}

// Lightbox
const lb = document.getElementById("lb"), lbImg = lb.querySelector("img");
document.getElementById("galleryGrid").addEventListener("click", e => {
  const p = e.target.closest(".g")?.querySelector(".photo");
  if (p?.dataset.src) { lbImg.src = p.dataset.src; lb.classList.add("open"); }
});
lb.addEventListener("click", () => lb.classList.remove("open"));
document.addEventListener("keydown", e => e.key === "Escape" && lb.classList.remove("open"));

// Nav, reveal, year
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("solid", scrollY > 60);
addEventListener("scroll", onScroll); onScroll();
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
document.getElementById("yr").textContent = new Date().getFullYear();

// Enquiry -> WhatsApp
document.getElementById("enquiry").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `Hi, I'm interested in the furnished home.\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nMove-in: ${f.get("date") || "flexible"}\n${f.get("msg") || ""}`;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
});
