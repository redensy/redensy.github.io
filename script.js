const UI = {
  en: { projects: "Projects", achievements: "Achievements", about: "About", interests: "Interests", skills: "Skills", contact: "Contact", sheet: "ENGINEERING PORTFOLIO", cert: "Certificate", certs: "Certificates", hFinals: "TEKNOFEST finals", toProfile: "Timeline & team history — profile view", hAwards: "awards & rankings", licenses: "Certifications & licenses", vPortfolio: "Portfolio", vProfile: "Profile" },
  tr: { projects: "Projeler", achievements: "Başarılar", about: "Hakkımda", interests: "İlgi Alanları", skills: "Yetenekler", contact: "İletişim", sheet: "MÜHENDİSLİK PORTFOLYOSU", cert: "Sertifika", certs: "Sertifikalar", hFinals: "TEKNOFEST finali", toProfile: "Zaman çizelgesi ve takım geçmişi — profil görünümü", hAwards: "ödül ve derece", licenses: "Sertifikalar ve lisanslar", vPortfolio: "Portfolyo", vProfile: "Profil" },
};

const S = window.SITE;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let lang = localStorage.getItem("lang") === "tr" ? "tr" : "en";
const t = (o) => (o && typeof o === "object" ? o[lang] ?? o.en : o ?? "");

const certLinks = (a) => a.certificates ? `<div class="certs">${a.certificates.length > 1 ? UI[lang].certs : UI[lang].cert}: ${a.certificates.map((c) => `<a href="${esc(c.file)}" target="_blank" rel="noopener">${esc(c.year)}</a>`).join(" | ")}</div>` : "";

// Eylül'de sınıf artar
const studyYear = () => {
  if (!S.studyStart) return "";
  const [y, m] = S.studyStart.split("-").map(Number), d = new Date();
  const n = d.getFullYear() - y + (d.getMonth() + 1 >= m ? 1 : 0);
  return lang === "tr" ? ` · ${n}. sınıf` : ` · ${n}${({ 1: "st", 2: "nd", 3: "rd" })[n] || "th"} year`;
};
const yr = (p) => { const a = p.start.slice(0, 4), b = p.end ? p.end.slice(0, 4) : ""; return p.end ? (a === b ? a : `${a} – ${b}`) : `${a} –`; };

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = UI[lang][el.dataset.i18n]));
  $("lang").textContent = lang === "en" ? "TR" : "EN";

  $("name").textContent = S.name;
  $("brand-name").textContent = S.name;

  // öne çıkanlar: başarılardan otomatik
  const isFin = (a) => /finalist/i.test(a.result.en);
  const finals = S.achievements.reduce((n, a) => n + (isFin(a) ? (a.certificates?.length || 1) : 0), 0);
  const awards = S.achievements.filter((a) => !isFin(a)).length;
  const best = S.achievements.find((a) => /^2nd in Turkey/.test(a.result.en));
  $("highlights").innerHTML = [
    best && [lang === "tr" ? "2." : "2nd", lang === "tr" ? "TÜBİTAK 2204-A Türkiye derecesi" : "in Turkey · TÜBİTAK 2204-A"],
    [finals, UI[lang].hFinals],
    [awards, UI[lang].hAwards],
  ].filter(Boolean).map(([v, k]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join("");
  $("role").textContent = t(S.role) + studyYear();
  $("rev").textContent = new Date().getFullYear();
  $("about-text").textContent = t(S.about);
  $("footer").textContent = t(S.footer);

  $("facts").innerHTML = S.facts.map((f) => `<div><dt>${esc(t(f.key))}</dt><dd>${esc(t(f.value))}</dd></div>`).join("");

  $("project-list").innerHTML = S.projects.map((p, i) => `
    <article class="project">
      ${p.image ? `<img src="${esc(p.image)}" alt="${esc(t(p.title))}" loading="lazy">` : `<div class="p-ph" aria-hidden="true">${esc(t(p.title).split(" — ")[0])}</div>`}
      <div class="p-body">
        <span class="p-id">P${String(i + 1).padStart(2, "0")}</span>
        <h4>${esc(t(p.title))}</h4>
        ${p.subtitle ? `<div class="p-sub">${esc(t(p.subtitle))}</div>` : ""}
        ${p.start || p.role ? `<div class="p-meta">${p.start ? `<span>${esc(yr(p))}</span>` : ""}${p.role ? `<span>${esc(t(p.role))}</span>` : ""}</div>` : ""}
        <p>${esc(t(p.description))}</p>
        <div class="tags">${(p.tags || []).map((x) => `<span>${esc(t(x))}</span>`).join("")}</div>
        ${p.links ? `<div class="p-links">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(t(l.label))} ↗</a>`).join("")}</div>` : ""}
      </div>
    </article>`).join("");

  $("achievement-list").innerHTML = [...S.achievements].reverse().map((a) =>
    `<li><span class="y">${esc(a.year)}</span><div><div class="t">${esc(t(a.title))}</div><div class="r">${esc(t(a.result))}</div>${a.note ? `<div class="note">${esc(t(a.note))}</div>` : ""}${certLinks(a)}</div></li>`).join("");

  $("cert-list").innerHTML = (S.certifications || []).map((c) =>
    `<li><span class="y">${esc(c.year)}</span><div><div class="t">${esc(t(c.title))}</div>${c.detail ? `<div class="r">${esc(t(c.detail))}</div>` : ""}</div></li>`).join("");

  $("interest-list").innerHTML = S.interests.map((i) => `<li>${esc(t(i))}</li>`).join("");
  $("skill-list").innerHTML = S.skills.map((s) => `<dt>${esc(t(s.group))}</dt><dd>${esc(t(s.items))}</dd>`).join("");
  $("link-list").innerHTML = S.links.map((l) => `<a href="${esc(t(l.url))}" target="_blank" rel="noopener">${esc(t(l.label))}</a>`).join("");
}

$("lang").addEventListener("click", () => {
  lang = lang === "en" ? "tr" : "en";
  localStorage.setItem("lang", lang);
  render();
});

render();
