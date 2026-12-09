
const $ = s => document.querySelector(s);

const TX = {
  en: {
    sub: "Prototype with sample data",
    consult: "Consult a vet",
    all: "All",
    vets: "Vets",
    pharm: "Pharmacies",
    groom: "Grooming",
    allp: "All pets",
    cat: "Cats",
    dog: "Dogs",
    rabbit: "Rabbits",
    bird: "Birds",
    lvet: "Vet",
    lpharmacy: "Pharmacy",
    lgrooming: "Grooming",
    ver: "✔ Verified",
    nover: "Not verified yet",
    gmaps: "Open in Google Maps",
    chatHere: "Chat with a vet here",
    off: "Vet is offline",
    none: "No matches for this filter",
    h24: "Open 24 hours",
    stitle: "Consult a vet",
    lnote: "Every vet here is verified by VetLink. Pick one who is online to start.",
    on: "Online now",
    offl: "Offline",
    chat: "Chat",
    yrs: "{n}+ years of experience",
    pay: "Payment",
    pkg: "Choose a session",
    min: "{n} minutes",
    method: "Payment method",
    qris: "QRIS",
    ewallet: "E-wallet",
    bank: "Bank transfer",
    total: "Total",
    payBtn: "Pay {a}",
    paying: "Processing…",
    paidnote: "Paid: {n}-minute session.",
    simnote: "Simulated payment. No real money is charged.",
    where: "📍 {p}: see it on the map",
    note: "Prototype: replies are simulated and are not medical advice.",
    ph: "Describe your pet’s symptoms",
    send: "Send",
    hello: "Hello! I’m {n}. Tell me what is going on with your pet.",
    r: [
      "Thanks for the details. How long has this been going on, and is your pet still eating and drinking normally?",
      "I see. Based on what you describe, I recommend an in-person check-up soon. Tap the clinic name above to see it on the map.",
      "I’m here if you have more questions. If your pet has trouble breathing or gets worse, please go to a clinic right away."
    ],
    full: "Fullscreen",
    mini: "Mini chat"
  },

  id: {
    sub: "Prototipe dengan data contoh",
    consult: "Konsultasi dokter",
    all: "Semua",
    vets: "Dokter hewan",
    pharm: "Apotek",
    groom: "Grooming",
    allp: "Semua hewan",
    cat: "Kucing",
    dog: "Anjing",
    rabbit: "Kelinci",
    bird: "Burung",
    lvet: "Dokter hewan",
    lpharmacy: "Apotek",
    lgrooming: "Grooming",
    ver: "✔ Terverifikasi",
    nover: "Belum terverifikasi",
    gmaps: "Buka di Google Maps",
    chatHere: "Chat dengan dokter di sini",
    off: "Dokter sedang offline",
    none: "Tidak ada hasil untuk filter ini",
    h24: "Buka 24 jam",
    stitle: "Konsultasi dokter",
    lnote: "Semua dokter di sini sudah diverifikasi VetLink. Pilih yang online untuk mulai.",
    on: "Online sekarang",
    offl: "Offline",
    chat: "Chat",
    yrs: "Pengalaman {n}+ tahun",
    pay: "Pembayaran",
    pkg: "Pilih sesi",
    min: "{n} menit",
    method: "Metode pembayaran",
    qris: "QRIS",
    ewallet: "E-wallet",
    bank: "Transfer bank",
    total: "Total",
    payBtn: "Bayar {a}",
    paying: "Memproses…",
    paidnote: "Lunas: sesi {n} menit.",
    simnote: "Pembayaran simulasi. Tidak ada uang yang ditagih.",
    where: "📍 {p}: lihat di peta",
    note: "Prototipe: balasan hanya simulasi, bukan nasihat medis.",
    ph: "Ceritakan gejala hewanmu",
    send: "Kirim",
    hello: "Halo! Saya {n}. Ceritakan apa yang terjadi pada hewan peliharaanmu.",
    r: [
      "Terima kasih infonya. Sudah berapa lama ini terjadi, dan apakah hewanmu masih mau makan dan minum seperti biasa?",
      "Saya mengerti. Dari yang kamu ceritakan, saya sarankan pemeriksaan langsung dalam waktu dekat. Tap nama klinik di atas untuk melihatnya di peta.",
      "Saya di sini kalau ada pertanyaan lagi. Jika hewanmu sulit bernapas atau memburuk, segera bawa ke klinik."
    ],
    full: "Layar penuh",
    mini: "Mini chat"
  }
};

let L = (navigator.language || "en").toLowerCase().startsWith("id")
  ? "id"
  : "en";

const t = (k, v) => {
  let s = TX[L][k] ?? TX.en[k];

  if (typeof s === "string") {
    for (const x in v) {
      s = s.replace("{" + x + "}", v[x]);
    }
  }

  return s;
};

const ix = () => L === "id" ? 1 : 0;

const fmt = n => "Rp " + n.toLocaleString(
  L === "id" ? "id-ID" : "en-US"
);

const CAT = {
  vet: {
    icon: "🏥",
    c: "var(--vet)"
  },
  pharmacy: {
    icon: "💊",
    c: "var(--pharm)"
  },
  grooming: {
    icon: "✂️",
    c: "var(--groom)"
  }
};

const PRICE = {
  15: 25000,
  30: 45000
};

const PLACES = [
  {
    id: 1,
    name: "Sehat Sentosa Animal Clinic",
    type: "vet",
    sp: ["cat", "dog"],
    s: [
      "General practice and vaccination",
      "Praktik umum dan vaksinasi"
    ],
    e: [
      "10+ years of experience",
      "Pengalaman 10+ tahun"
    ],
    ver: true,
    h: "08:00–20:00",
    x: 30,
    y: 36
  },
  {
    id: 2,
    name: "PawCare Animal Hospital",
    type: "vet",
    sp: ["cat", "dog", "rabbit"],
    s: [
      "Surgery and emergency care",
      "Bedah dan gawat darurat"
    ],
    e: [
      "15+ years of experience",
      "Pengalaman 15+ tahun"
    ],
    ver: true,
    h: "",
    x: 68,
    y: 24
  },
  {
    id: 3,
    name: "Avian Sehat Clinic",
    type: "vet",
    sp: ["bird"],
    s: [
      "Birds and exotic pets",
      "Burung dan hewan eksotis"
    ],
    e: [
      "8+ years of experience",
      "Pengalaman 8+ tahun"
    ],
    ver: true,
    h: "09:00–17:00",
    x: 80,
    y: 50
  },
  {
    id: 4,
    name: "Apotek Hewan Mitra",
    type: "pharmacy",
    sp: ["cat", "dog", "rabbit", "bird"],
    s: [
      "Pet medicine and supplements",
      "Obat dan suplemen hewan"
    ],
    e: [
      "Licensed pharmacist on duty",
      "Apoteker berlisensi bertugas"
    ],
    ver: true,
    h: "08:00–21:00",
    x: 18,
    y: 54
  },
  {
    id: 5,
    name: "Vet Pharma Corner",
    type: "pharmacy",
    sp: ["cat", "dog"],
    s: [
      "Prescriptions and vitamins",
      "Resep dan vitamin"
    ],
    e: [
      "5+ years in operation",
      "Beroperasi 5+ tahun"
    ],
    ver: false,
    h: "10:00–19:00",
    x: 52,
    y: 44
  },
  {
    id: 6,
    name: "Fluffy Grooming Studio",
    type: "grooming",
    sp: ["cat", "dog", "rabbit"],
    s: [
      "Bathing, trimming, and nail care",
      "Mandi, potong bulu, dan perawatan kuku"
    ],
    e: [
      "6+ years in operation",
      "Beroperasi 6+ tahun"
    ],
    ver: true,
    h: "09:00–18:00",
    x: 40,
    y: 62
  },
  {
    id: 7,
    name: "Happy Tails Salon",
    type: "grooming",
    sp: ["dog"],
    s: [
      "Breed-specific styling",
      "Gaya sesuai ras"
    ],
    e: [
      "4+ years in operation",
      "Beroperasi 4+ tahun"
    ],
    ver: true,
    h: "10:00–19:00",
    x: 86,
    y: 34
  },
  {
    id: 8,
    name: "Kucing Kita Cat Clinic",
    type: "vet",
    sp: ["cat"],
    s: [
      "Cat specialist",
      "Spesialis kucing"
    ],
    e: [
      "12+ years of experience",
      "Pengalaman 12+ tahun"
    ],
    ver: true,
    h: "10:00–20:00",
    x: 14,
    y: 20
  }
];

const VETS = [
  {
    id: 1,
    name: "drh. Dimas Pratama",
    place: 1,
    sp: ["cat", "dog"],
    yrs: 10,
    on: true
  },
  {
    id: 2,
    name: "drh. Annisa Rahma",
    place: 2,
    sp: ["cat", "dog", "rabbit"],
    yrs: 15,
    on: true
  },
  {
    id: 3,
    name: "drh. Kevin Wijaya",
    place: 3,
    sp: ["bird"],
    yrs: 8,
    on: false
  },
  {
    id: 4,
    name: "drh. Sari Lestari",
    place: 8,
    sp: ["cat"],
    yrs: 12,
    on: true
  }
];

let fCat = "all";
let fSp = "all";
let sel = null;
let chatVet = null;
let replies = 0;
let view = "list";
let pkg = 15;
let method = "qris";

const wide = () => matchMedia("(min-width:860px)").matches;

const ini = v => v.name.split(" ")[1][0];


/* Maps */

function chipRow(el, opts, cur, pick) {
  el.innerHTML = "";

  opts.forEach(([k, l, c]) => {
    const b = document.createElement("button");

    b.className = "chip" + (c ? " cc" : "");

    if (c) {
      b.style.setProperty("--c", c);
    }

    b.textContent = l;
    b.setAttribute("aria-pressed", String(k === cur));

    b.onclick = () => pick(k);

    el.appendChild(b);
  });
}

function renderFilters() {
  chipRow(
    $("#fcat"),
    [
      ["all", t("all")],
      ["vet", "🏥 " + t("vets"), CAT.vet.c],
      ["pharmacy", "💊 " + t("pharm"), CAT.pharmacy.c],
      ["grooming", "✂️ " + t("groom"), CAT.grooming.c]
    ],
    fCat,
    k => {
      fCat = k;
      renderFilters();
      renderPins();
    }
  );

  chipRow(
    $("#fsp"),
    [
      ["all", t("allp")],
      ["cat", "🐱 " + t("cat")],
      ["dog", "🐶 " + t("dog")],
      ["rabbit", "🐰 " + t("rabbit")],
      ["bird", "🐦 " + t("bird")]
    ],
    fSp,
    k => {
      fSp = k;
      renderFilters();
      renderPins();
    }
  );
}

function renderPins() {
  const m = $("#map");

  m.querySelectorAll(".pin").forEach(n => n.remove());

  const list = PLACES.filter(p =>
    (fCat === "all" || p.type === fCat) &&
    (fSp === "all" || p.sp.includes(fSp))
  );

  if (sel && !list.some(p => p.id === sel)) {
    closeSheet();
  }

  list.forEach(p => {
    const b = document.createElement("button");

    b.className = "pin" + (p.ver ? "" : " unv");
    b.classList.toggle("sel", p.id === sel);

    b.style.left = p.x + "%";
    b.style.top = p.y + "%";
    b.style.borderColor = CAT[p.type].c;

    b.textContent = CAT[p.type].icon;

    b.setAttribute(
      "aria-label",
      p.name + ", " + t("l" + p.type)
    );

    b.onclick = e => {
      e.stopPropagation();
      select(p.id);
    };

    m.appendChild(b);
  });

  $("#count").hidden = list.length > 0;
  $("#count").textContent = t("none");
}

function select(id) {
  sel = id;
  renderPins();

  const p = PLACES.find(x => x.id === id);
  const c = CAT[p.type];
  const v = VETS.find(x => x.place === id);

  $("#sheet").innerHTML =
    `<button class="x" aria-label="×">×</button>` +
    `<h3>${p.name}</h3>` +
    `<div class="tags">` +
      `<span class="tag" style="--c:${c.c}">` +
        `${c.icon} ${t("l" + p.type)}` +
      `</span>` +
      `<span class="tag ${p.ver ? "ok" : "no"}">` +
        `${p.ver ? t("ver") : t("nover")}` +
      `</span>` +
    `</div>` +
    `<p class="spec">${p.s[ix()]}</p>` +
    `<p class="meta">` +
      `🏅 ${p.e[ix()]}<br>` +
      `🐾 ${p.sp.map(s => t(s)).join(", ")}<br>` +
      `🕒 ${p.h || t("h24")}` +
    `</p>` +
    `<div class="acts">` +
      `<a class="btn" target="_blank" rel="noopener"` +
        ` href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(p.name)}">` +
        `${t("gmaps")}` +
      `</a>` +
      (
        v
          ? `<button class="btn ghost" id="cv" ${v.on ? "" : "disabled"}>` +
              `${v.on ? t("chatHere") : t("off")}` +
            `</button>`
          : ""
      ) +
    `</div>`;

  $("#sheet").classList.add("open");
  $("#sheet .x").onclick = closeSheet;

  if (v && v.on) {
    $("#cv").onclick = () => openPay(v.id);
  }
}

function closeSheet() {
  sel = null;

  $("#sheet").classList.remove("open");

  document.querySelectorAll(".pin.sel").forEach(n => {
    n.classList.remove("sel");
  });
}

$("#map").onclick = e => {
  if (
    !e.target.closest(".pin") &&
    !e.target.closest("#sheet")
  ) {
    closeSheet();
  }
};


/* Consultation sidebar: list, pay, chat */

function setFull(f) {
  $("#side").classList.toggle("full", f);

  const b = $("#sfull");

  b.textContent = f ? "⤡" : "⤢";
  b.setAttribute("aria-label", t(f ? "mini" : "full"));
  b.title = t(f ? "mini" : "full");
}

function setSide(open) {
  $("#side").classList.toggle("open", open);

  $("#consultBtn").setAttribute(
    "aria-expanded",
    String(open)
  );

  if (!open) {
    setFull(false);
  }
}

function setView(v) {
  view = v;
  $("#side").dataset.v = v;

  $("#stitle").textContent =
    v === "pay"
      ? t("pay")
      : v === "chat"
        ? chatVet.name
        : t("stitle");

  $("#sver").hidden = v !== "chat";
  $("#sback").hidden = v === "list";
}

function renderVets() {
  $("#online").textContent = VETS.filter(v => v.on).length;

  $("#vlist").innerHTML = VETS.map(v => {
    const p = PLACES.find(x => x.id === v.place);

    return (
      `<div class="vcard">` +
        `<div class="avatar">${ini(v)}</div>` +
        `<div class="vinfo">` +
          `<b>${v.name}</b> ` +
          `<span class="tag ok">${t("ver")}</span>` +
          `<div class="sub">🏥 ${p.name}</div>` +
          `<div class="sub">🐾 ${v.sp.map(s => t(s)).join(", ")}</div>` +
          `<div class="sub">🏅 ${t("yrs", { n: v.yrs })}</div>` +
          `<div class="sub st ${v.on ? "on" : ""}">` +
            `● ${v.on ? t("on") : t("offl")}` +
          `</div>` +
        `</div>` +
        `<button class="btn" data-id="${v.id}" ${v.on ? "" : "disabled"}>` +
          `${v.on ? t("chat") : t("offl")}` +
        `</button>` +
      `</div>`
    );
  }).join("");

  $("#vlist").querySelectorAll("button[data-id]").forEach(b => {
    b.onclick = () => openPay(+b.dataset.id);
  });
}

function openPay(id) {
  chatVet = VETS.find(v => v.id === id);

  pkg = 15;
  method = "qris";

  renderPay();
  setView("pay");
  setSide(true);
}

function renderPay() {
  const v = chatVet;
  const p = PLACES.find(x => x.id === v.place);

  const chip = (k, val, label, cur) =>
    `<button class="chip" data-k="${k}" data-v="${val}" aria-pressed="${String(val == cur)}">` +
      `${label}` +
    `</button>`;

  $("#pay").innerHTML =
    `<div class="vcard">` +
      `<div class="avatar">${ini(v)}</div>` +
      `<div class="vinfo">` +
        `<b>${v.name}</b>` +
        `<div class="sub">🏥 ${p.name}</div>` +
      `</div>` +
    `</div>` +
    `<h3>${t("pkg")}</h3>` +
    `<div class="row">` +
      `${[15, 30].map(n =>
        chip(
          "pkg",
          n,
          `${t("min", { n })}<br><small>${fmt(PRICE[n])}</small>`,
          pkg
        )
      ).join("")}` +
    `</div>` +
    `<h3>${t("method")}</h3>` +
    `<div class="row">` +
      `${["qris", "ewallet", "bank"].map(k =>
        chip("method", k, t(k), method)
      ).join("")}` +
    `</div>` +
    `<div class="total">` +
      `<span>${t("total")}</span>` +
      `<b>${fmt(PRICE[pkg])}</b>` +
    `</div>` +
    `<button class="btn" id="payBtn">` +
      `${t("payBtn", { a: fmt(PRICE[pkg]) })}` +
    `</button>` +
    `<p class="note" style="padding:0">${t("simnote")}</p>`;

  $("#pay").querySelectorAll(".chip").forEach(b => {
    b.onclick = () => {
      if (b.dataset.k === "pkg") {
        pkg = +b.dataset.v;
      } else {
        method = b.dataset.v;
      }

      renderPay();
    };
  });

  $("#payBtn").onclick = e => {
    e.target.disabled = true;
    e.target.textContent = t("paying");

    setTimeout(startChat, 900);
  };
}

function chatHead() {
  $("#cwhere").textContent = t("where", {
    p: PLACES.find(x => x.id === chatVet.place).name
  });

  $("#cnote").textContent =
    t("paidnote", { n: pkg }) + " " + t("note");
}

function addMsg(who, text) {
  const d = document.createElement("div");

  d.className = "msg " + who;
  d.textContent = text;

  $("#msgs").appendChild(d);
  $("#msgs").scrollTop = 1e9;

  return d;
}

function startChat() {
  replies = 0;

  $("#msgs").innerHTML = "";

  chatHead();
  setView("chat");

  addMsg("vet", t("hello", { n: chatVet.name }));
}

function send() {
  const i = $("#cin");
  const x = i.value.trim();

  if (!x) return;

  i.value = "";

  addMsg("me", x);

  const w = addMsg("vet", "…");

  setTimeout(() => {
    w.textContent = t("r")[Math.min(replies++, 2)];
    $("#msgs").scrollTop = 1e9;
  }, 900);
}

function applyLang() {
  document.documentElement.lang = L;

  document.querySelectorAll("[data-t]").forEach(e => {
    e.textContent = t(e.dataset.t);
  });

  $("#cin").placeholder = t("ph");
  $("#lang").textContent = L === "en" ? "ID" : "EN";

  renderFilters();
  renderPins();
  renderVets();

  if (sel) {
    select(sel);
  }

  if (view === "pay") {
    renderPay();
  }

  if (view === "chat") {
    chatHead();
  }

  setView(view);
  setFull($("#side").classList.contains("full"));
}

$("#lang").onclick = () => {
  L = L === "en" ? "id" : "en";
  applyLang();
};

$("#consultBtn").onclick = () => {
  setSide(!$("#side").classList.contains("open"));
};

$("#sclose").onclick = () => setSide(false);

$("#sfull").onclick = () => {
  setFull(!$("#side").classList.contains("full"));
};

$("#sback").onclick = () => setView("list");

$("#cwhere").onclick = () => {
  fCat = "all";
  fSp = "all";

  renderFilters();
  setFull(false);

  if (!wide()) {
    setSide(false);
  }

  select(chatVet.place);
};

$("#csend").onclick = send;

$("#cin").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    send();
  }
});

applyLang();
