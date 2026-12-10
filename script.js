const $=s=>document.querySelector(s);
const TX={
en:{sub:"Prototype with sample data",consult:"Consult a vet",all:"All",vets:"Vets",pharm:"Pharmacies",groom:"Grooming",allp:"All pets",cat:"Cats",dog:"Dogs",rabbit:"Rabbits",bird:"Birds",
lvet:"Vet",lpharmacy:"Pharmacy",lgrooming:"Grooming",ver:"✔ Verified",nover:"Not verified yet",gmaps:"Open in Google Maps",chatHere:"Chat with a vet here",off:"Vet is offline",none:"No matches for this filter",h24:"Open 24 hours",
stitle:"Consult a vet",lnote:"Every vet here is verified by VetLink. Pick one who is online to start.",on:"Online now",offl:"Offline",chat:"Chat",yrs:"{n}+ years of experience",
pay:"Payment",pkg:"Choose a session",min:"{n} minutes",method:"Payment method",qris:"QRIS",ewallet:"E-wallet",bank:"Bank transfer",total:"Total",payBtn:"Pay {a}",paying:"Processing…",paidnote:"Paid: {n}-minute session.",simnote:"Simulated payment. No real money is charged.",
where:"📍 {p}: see it on the map",note:"Prototype: replies are simulated and are not medical advice.",ph:"Describe your pet’s symptoms",send:"Send",hello:"Hello! I’m {n}. Tell me what is going on with your pet.",
r:["Thanks for the details. How long has this been going on, and is your pet still eating and drinking normally?","I see. Based on what you describe, I recommend an in-person check-up soon. Tap the clinic name above to see it on the map.","I’m here if you have more questions. If your pet has trouble breathing or gets worse, please go to a clinic right away."],
full:"Fullscreen",mini:"Mini chat",loc_wait:"Locating…",loc_live:"Live location on",loc_demo:"Demo location. Tap to use yours",away:"{d} from you"},
id:{sub:"Prototipe dengan data contoh",consult:"Konsultasi dokter",all:"Semua",vets:"Dokter hewan",pharm:"Apotek",groom:"Grooming",allp:"Semua hewan",cat:"Kucing",dog:"Anjing",rabbit:"Kelinci",bird:"Burung",
lvet:"Dokter hewan",lpharmacy:"Apotek",lgrooming:"Grooming",ver:"✔ Terverifikasi",nover:"Belum terverifikasi",gmaps:"Buka di Google Maps",chatHere:"Chat dengan dokter di sini",off:"Dokter sedang offline",none:"Tidak ada hasil untuk filter ini",h24:"Buka 24 jam",
stitle:"Konsultasi dokter",lnote:"Semua dokter di sini sudah diverifikasi VetLink. Pilih yang online untuk mulai.",on:"Online sekarang",offl:"Offline",chat:"Chat",yrs:"Pengalaman {n}+ tahun",
pay:"Pembayaran",pkg:"Pilih sesi",min:"{n} menit",method:"Metode pembayaran",qris:"QRIS",ewallet:"E-wallet",bank:"Transfer bank",total:"Total",payBtn:"Bayar {a}",paying:"Memproses…",paidnote:"Lunas: sesi {n} menit.",simnote:"Pembayaran simulasi. Tidak ada uang yang ditagih.",
where:"📍 {p}: lihat di peta",note:"Prototipe: balasan hanya simulasi, bukan nasihat medis.",ph:"Ceritakan gejala hewanmu",send:"Kirim",hello:"Halo! Saya {n}. Ceritakan apa yang terjadi pada hewan peliharaanmu.",
r:["Terima kasih infonya. Sudah berapa lama ini terjadi, dan apakah hewanmu masih mau makan dan minum seperti biasa?","Saya mengerti. Dari yang kamu ceritakan, saya sarankan pemeriksaan langsung dalam waktu dekat. Tap nama klinik di atas untuk melihatnya di peta.","Saya di sini kalau ada pertanyaan lagi. Jika hewanmu sulit bernapas atau memburuk, segera bawa ke klinik."],
full:"Layar penuh",mini:"Mini chat",loc_wait:"Mencari lokasi…",loc_live:"Lokasi langsung aktif",loc_demo:"Lokasi demo. Tap untuk pakai lokasimu",away:"{d} dari kamu"}
};
let L=(navigator.language||"en").toLowerCase().startsWith("id")?"id":"en";
const t=(k,v)=>{let s=TX[L][k]??TX.en[k];if(typeof s==="string")for(const x in v)s=s.replace("{"+x+"}",v[x]);return s};
const ix=()=>L==="id"?1:0;
const fmt=n=>"Rp "+n.toLocaleString(L==="id"?"id-ID":"en-US");
const CAT={vet:{icon:"🏥",c:"var(--vet)"},pharmacy:{icon:"💊",c:"var(--pharm)"},grooming:{icon:"✂️",c:"var(--groom)"}};
const PRICE={15:25000,30:45000};
const PLACES=[
{id:1,name:"Sehat Sentosa Animal Clinic",type:"vet",sp:["cat","dog"],s:["General practice and vaccination","Praktik umum dan vaksinasi"],e:["10+ years of experience","Pengalaman 10+ tahun"],ver:true,h:"08:00–20:00",dx:-0.9,dy:0.7},
{id:2,name:"PawCare Animal Hospital",type:"vet",sp:["cat","dog","rabbit"],s:["Surgery and emergency care","Bedah dan gawat darurat"],e:["15+ years of experience","Pengalaman 15+ tahun"],ver:true,h:"",dx:1.1,dy:1.8},
{id:3,name:"Avian Sehat Clinic",type:"vet",sp:["bird"],s:["Birds and exotic pets","Burung dan hewan eksotis"],e:["8+ years of experience","Pengalaman 8+ tahun"],ver:true,h:"09:00–17:00",dx:2.4,dy:0.4},
{id:4,name:"Apotek Hewan Mitra",type:"pharmacy",sp:["cat","dog","rabbit","bird"],s:["Pet medicine and supplements","Obat dan suplemen hewan"],e:["Licensed pharmacist on duty","Apoteker berlisensi bertugas"],ver:true,h:"08:00–21:00",dx:-1.8,dy:-0.4},
{id:5,name:"Vet Pharma Corner",type:"pharmacy",sp:["cat","dog"],s:["Prescriptions and vitamins","Resep dan vitamin"],e:["5+ years in operation","Beroperasi 5+ tahun"],ver:false,h:"10:00–19:00",dx:1.0,dy:0.6},
{id:6,name:"Fluffy Grooming Studio",type:"grooming",sp:["cat","dog","rabbit"],s:["Bathing, trimming, and nail care","Mandi, potong bulu, dan perawatan kuku"],e:["6+ years in operation","Beroperasi 6+ tahun"],ver:true,h:"09:00–18:00",dx:-0.4,dy:-1.5},
{id:7,name:"Happy Tails Salon",type:"grooming",sp:["dog"],s:["Breed-specific styling","Gaya sesuai ras"],e:["4+ years in operation","Beroperasi 4+ tahun"],ver:true,h:"10:00–19:00",dx:2.9,dy:1.2},
{id:8,name:"Kucing Kita Cat Clinic",type:"vet",sp:["cat"],s:["Cat specialist","Spesialis kucing"],e:["12+ years of experience","Pengalaman 12+ tahun"],ver:true,h:"10:00–20:00",dx:-2.6,dy:2.0}
];
const VETS=[
{id:1,name:"drh. Dimas Pratama",place:1,sp:["cat","dog"],yrs:10,on:true},
{id:2,name:"drh. Annisa Rahma",place:2,sp:["cat","dog","rabbit"],yrs:15,on:true},
{id:3,name:"drh. Kevin Wijaya",place:3,sp:["bird"],yrs:8,on:false},
{id:4,name:"drh. Sari Lestari",place:8,sp:["cat"],yrs:12,on:true}
];
let fCat="all",fSp="all",sel=null,chatVet=null,replies=0,view="list",pkg=15,method="qris";
const wide=()=>matchMedia("(min-width:860px)").matches;
const ini=v=>v.name.split(" ")[1][0];

/* Live location with dummy places: places sit at fixed offsets (km) around an anchor point */
const DEFAULT_LOC={lat:-6.1754,lng:106.8272};
const KM=111.32,K=11;
let anchor=null,pos=null,locState="wait",watchId=null;
function setAnchor(lat,lng){
  anchor={lat,lng};pos={lat,lng};
  PLACES.forEach(p=>{p.lat=lat+p.dy/KM;p.lng=lng+p.dx/(KM*Math.cos(lat*Math.PI/180))});
}
function dist(a,b){
  const r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lng-a.lng)*r;
  const h=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2;
  return 12742*Math.asin(Math.sqrt(h));
}
const fmtD=km=>km<1?Math.round(km*100)*10+" m":km.toLocaleString(L==="id"?"id-ID":"en-US",{minimumFractionDigits:1,maximumFractionDigits:1})+" km";
const away=p=>t("away",{d:fmtD(dist(pos,p))});
function placeYou(){
  const dx=(pos.lng-anchor.lng)*KM*Math.cos(anchor.lat*Math.PI/180),dy=(pos.lat-anchor.lat)*KM,c=v=>Math.min(96,Math.max(4,v));
  const y=$(".you");y.style.left=c(50+dx*K)+"%";y.style.top=c(50-dy*K)+"%";
}
function setLoc(s){
  locState=s;const b=$("#loc");
  b.textContent=({wait:"📡 "+t("loc_wait"),live:"🟢 "+t("loc_live"),demo:"📍 "+t("loc_demo")})[s];
  b.disabled=s==="wait";
}
/* Direction indicator (compass) */
let smooth=null,compassOn=false;
function setHeading(h){
  const c=$(".cone");
  if(h==null||isNaN(h)){c.hidden=true;return}
  smooth=smooth==null?h:(smooth+((h-smooth+540)%360-180)*0.25+360)%360;
  c.hidden=false;c.style.setProperty("--h",smooth+"deg");
}
function onOrient(e){
  let h=e.webkitCompassHeading;
  if(h==null&&(e.absolute||e.type==="deviceorientationabsolute")&&e.alpha!=null)h=360-e.alpha;
  if(h==null)return;
  compassOn=true;
  setHeading((h+(screen.orientation?.angle||0))%360);
}
async function startCompass(){
  const D=window.DeviceOrientationEvent;
  if(D&&typeof D.requestPermission==="function"){
    if(await D.requestPermission()!=="granted")return;
    addEventListener("deviceorientation",onOrient,true);
  }else{
    addEventListener("deviceorientationabsolute",onOrient,true);
    addEventListener("deviceorientation",onOrient,true);
  }
}
$("#compass").onclick=startCompass;

function startLoc(){
  if(!navigator.geolocation){setLoc("demo");return}
  if(watchId!==null)navigator.geolocation.clearWatch(watchId);
  setLoc("wait");let first=true;
  watchId=navigator.geolocation.watchPosition(c=>{
    const ll={lat:c.coords.latitude,lng:c.coords.longitude};
    if(first){setAnchor(ll.lat,ll.lng);first=false;setLoc("live");renderPins()}
    pos=ll;placeYou();renderVets();
    if(!compassOn&&c.coords.heading!=null&&!isNaN(c.coords.heading))setHeading(c.coords.heading);
    const d=$("#dist");if(d&&sel)d.textContent=away(PLACES.find(x=>x.id===sel));
  },()=>{
    if(!first)return;
    setAnchor(DEFAULT_LOC.lat,DEFAULT_LOC.lng);setLoc("demo");renderPins();renderVets();
  },{enableHighAccuracy:true,maximumAge:5000,timeout:15000});
}
setAnchor(DEFAULT_LOC.lat,DEFAULT_LOC.lng);

/* Maps */
function chipRow(el,opts,cur,pick){
  el.innerHTML="";
  opts.forEach(([k,l,c])=>{const b=document.createElement("button");b.className="chip"+(c?" cc":"");if(c)b.style.setProperty("--c",c);b.textContent=l;b.setAttribute("aria-pressed",String(k===cur));b.onclick=()=>pick(k);el.appendChild(b)});
}
function renderFilters(){
  chipRow($("#fcat"),[["all",t("all")],["vet","🏥 "+t("vets"),CAT.vet.c],["pharmacy","💊 "+t("pharm"),CAT.pharmacy.c],["grooming","✂️ "+t("groom"),CAT.grooming.c]],fCat,k=>{fCat=k;renderFilters();renderPins()});
  chipRow($("#fsp"),[["all",t("allp")],["cat","🐱 "+t("cat")],["dog","🐶 "+t("dog")],["rabbit","🐰 "+t("rabbit")],["bird","🐦 "+t("bird")]],fSp,k=>{fSp=k;renderFilters();renderPins()});
}
function renderPins(){
  const m=$("#map");
  m.querySelectorAll(".pin").forEach(n=>n.remove());
  const list=PLACES.filter(p=>(fCat==="all"||p.type===fCat)&&(fSp==="all"||p.sp.includes(fSp)));
  if(sel&&!list.some(p=>p.id===sel))closeSheet();
  list.forEach(p=>{
    const b=document.createElement("button");
    b.className="pin"+(p.ver?"":" unv")+(p.id===sel?" sel":"");
    b.style.left=(50+p.dx*K)+"%";b.style.top=(50-p.dy*K)+"%";b.style.borderColor=CAT[p.type].c;
    b.textContent=CAT[p.type].icon;
    b.setAttribute("aria-label",p.name+", "+t("l"+p.type));
    b.onclick=e=>{e.stopPropagation();select(p.id)};
    m.appendChild(b);
  });
  $("#count").hidden=list.length>0;$("#count").textContent=t("none");placeYou();
}
function select(id){
  sel=id;renderPins();
  const p=PLACES.find(x=>x.id===id),c=CAT[p.type],v=VETS.find(x=>x.place===id);
  $("#sheet").innerHTML=
    `<button class="x" aria-label="×">×</button><h3>${p.name}</h3>`+
    `<div class="tags"><span class="tag" style="--c:${c.c}">${c.icon} ${t("l"+p.type)}</span><span class="tag ${p.ver?"ok":"no"}">${p.ver?t("ver"):t("nover")}</span></div>`+
    `<p class="spec">${p.s[ix()]}</p>`+
    `<p class="meta">📍 <span id="dist">${away(p)}</span><br>🏅 ${p.e[ix()]}<br>🐾 ${p.sp.map(s=>t(s)).join(", ")}<br>🕒 ${p.h||t("h24")}</p>`+
    `<div class="acts"><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${p.lat.toFixed(5)},${p.lng.toFixed(5)}">${t("gmaps")}</a>`+
    (v?`<button class="btn ghost" id="cv" ${v.on?"":"disabled"}>${v.on?t("chatHere"):t("off")}</button>`:"")+`</div>`;
  $("#sheet").classList.add("open");
  $("#sheet .x").onclick=closeSheet;
  if(v&&v.on)$("#cv").onclick=()=>openPay(v.id);
}
function closeSheet(){
  sel=null;$("#sheet").classList.remove("open");
  document.querySelectorAll(".pin.sel").forEach(n=>n.classList.remove("sel"));
}
$("#map").onclick=e=>{if(!e.target.closest(".pin")&&!e.target.closest("#sheet"))closeSheet()};

/* Consultation sidebar: list, pay, chat */
function setFull(f){
  $("#side").classList.toggle("full",f);
  const b=$("#sfull");b.textContent=f?"⤡":"⤢";b.setAttribute("aria-label",t(f?"mini":"full"));b.title=t(f?"mini":"full");
}
function setSide(open){
  $("#side").classList.toggle("open",open);
  $("#consultBtn").setAttribute("aria-expanded",String(open));
  if(!open)setFull(false);
}
function setView(v){
  view=v;$("#side").dataset.v=v;
  $("#stitle").textContent=v==="pay"?t("pay"):v==="chat"?chatVet.name:t("stitle");
  $("#sver").hidden=v!=="chat";$("#sback").hidden=v==="list";
}
function renderVets(){
  $("#online").textContent=VETS.filter(v=>v.on).length;
  $("#vlist").innerHTML=[...VETS].sort((a,b)=>dist(pos,PLACES.find(x=>x.id===a.place))-dist(pos,PLACES.find(x=>x.id===b.place))).map(v=>{
    const p=PLACES.find(x=>x.id===v.place);
    return `<div class="vcard"><div class="avatar">${ini(v)}</div><div class="vinfo"><b>${v.name}</b> <span class="tag ok">${t("ver")}</span>`+
    `<div class="sub">🏥 ${p.name}</div><div class="sub">📍 ${away(p)}</div><div class="sub">🐾 ${v.sp.map(s=>t(s)).join(", ")}</div><div class="sub">🏅 ${t("yrs",{n:v.yrs})}</div>`+
    `<div class="sub st ${v.on?"on":""}">● ${v.on?t("on"):t("offl")}</div></div>`+
    `<button class="btn" data-id="${v.id}" ${v.on?"":"disabled"}>${v.on?t("chat"):t("offl")}</button></div>`;
  }).join("");
  $("#vlist").querySelectorAll("button[data-id]").forEach(b=>b.onclick=()=>openPay(+b.dataset.id));
}
function openPay(id){chatVet=VETS.find(v=>v.id===id);pkg=15;method="qris";renderPay();setView("pay");setSide(true)}
function renderPay(){
  const v=chatVet,p=PLACES.find(x=>x.id===v.place);
  const chip=(k,val,label,cur)=>`<button class="chip" data-k="${k}" data-v="${val}" aria-pressed="${String(val==cur)}">${label}</button>`;
  $("#pay").innerHTML=
    `<div class="vcard"><div class="avatar">${ini(v)}</div><div class="vinfo"><b>${v.name}</b><div class="sub">🏥 ${p.name}</div></div></div>`+
    `<h3>${t("pkg")}</h3><div class="row">${[15,30].map(n=>chip("pkg",n,`${t("min",{n})}<br><small>${fmt(PRICE[n])}</small>`,pkg)).join("")}</div>`+
    `<h3>${t("method")}</h3><div class="row">${["qris","ewallet","bank"].map(k=>chip("method",k,t(k),method)).join("")}</div>`+
    `<div class="total"><span>${t("total")}</span><b>${fmt(PRICE[pkg])}</b></div>`+
    `<button class="btn" id="payBtn">${t("payBtn",{a:fmt(PRICE[pkg])})}</button><p class="note" style="padding:0">${t("simnote")}</p>`;
  $("#pay").querySelectorAll(".chip").forEach(b=>b.onclick=()=>{if(b.dataset.k==="pkg")pkg=+b.dataset.v;else method=b.dataset.v;renderPay()});
  $("#payBtn").onclick=e=>{e.target.disabled=true;e.target.textContent=t("paying");setTimeout(startChat,900)};
}
function chatHead(){
  $("#cwhere").textContent=t("where",{p:PLACES.find(x=>x.id===chatVet.place).name});
  $("#cnote").textContent=t("paidnote",{n:pkg})+" "+t("note");
}
function addMsg(who,text){
  const d=document.createElement("div");d.className="msg "+who;d.textContent=text;
  $("#msgs").appendChild(d);$("#msgs").scrollTop=1e9;return d;
}
function startChat(){
  replies=0;$("#msgs").innerHTML="";chatHead();setView("chat");
  addMsg("vet",t("hello",{n:chatVet.name}));
}
function send(){
  const i=$("#cin"),x=i.value.trim();
  if(!x)return;
  i.value="";addMsg("me",x);
  const w=addMsg("vet","…");
  setTimeout(()=>{w.textContent=t("r")[Math.min(replies++,2)];$("#msgs").scrollTop=1e9},900);
}
function applyLang(){
  document.documentElement.lang=L;
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  $("#cin").placeholder=t("ph");$("#lang").textContent=L==="en"?"ID":"EN";setLoc(locState);
  renderFilters();renderPins();renderVets();
  if(sel)select(sel);
  if(view==="pay")renderPay();
  if(view==="chat")chatHead();
  setView(view);setFull($("#side").classList.contains("full"));
}
$("#lang").onclick=()=>{L=L==="en"?"id":"en";applyLang()};
$("#consultBtn").onclick=()=>setSide(!$("#side").classList.contains("open"));
$("#sclose").onclick=()=>setSide(false);
$("#sfull").onclick=()=>setFull(!$("#side").classList.contains("full"));
$("#sback").onclick=()=>setView("list");
$("#cwhere").onclick=()=>{fCat="all";fSp="all";renderFilters();setFull(false);if(!wide())setSide(false);select(chatVet.place)};
$("#csend").onclick=send;
$("#cin").addEventListener("keydown",e=>{if(e.key==="Enter")send()});
applyLang();
$("#loc").onclick=startLoc;
startLoc();
