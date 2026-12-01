/* ================= STORE DETAILS (edit me) =================
   Database keys and GCash details live in config.js (shared with pay.html). */
const STORE = {
  name: "Arbab Kebab",
  phone: "+639700910888",
  phoneDisplay: "+63 970 091 0888",
  email: "arabiya.official@gmail.com",
  facebook: "https://www.facebook.com/ArbabKebabOfficial",
  branches: [{name: "Malolos", lat: 14.8433, lng: 120.8114}],   // real list lives in config.js
  payments: {   // payment choices per order type (no cash on delivery)
    Delivery: ["GCash"],
    "Pick-Up": ["Cash", "GCash"]
  },
  currency: "₱",
  supabaseUrl: "https://addfbbpqhxsinedvnnme.supabase.co",
  supabaseKey: "sb_publishable_vNys_OaZ_iVP1bfJj64Qhw_QQvyEaQp"
};
Object.assign(STORE, window.SITE_CONFIG || {});   // values from config.js win

/* ================= MENU =================
   The live menu is edited in the admin site (Menu tab) and loaded from Supabase.
   The list below is only the fallback if the database can't be reached.
   Each item: id, cat, name, desc, price, optional tag, optional img URL,
   optional options: [{label, choices:[{name, add}] }]  (add = extra peso cost)        */
const EXTRA_KABSA_RICE = {label:"Extra Kabsa Rice", choices:[{name:"No extra rice",add:0},{name:"Add Kabsa Rice",add:170}]};
/* categories can also be set in config.js (menuCategories) — the admin Menu tab uses the same list */
const MENU_CATS = STORE.menuCategories || [
  {id:"MealSets", name:"Meal Sets", sub:""},
  {id:"Potluck", name:"Potlucks", sub:""},
  {id:"Salads", name:"Salads", sub:""},
  {id:"Solo", name:"Solo Orders", sub:""},
  {id:"Fried", name:"Fried", sub:""},
  {id:"AddOns", name:"Add-Ons", sub:""},
  {id:"Wraps", name:"Wraps", sub:""},
  {id:"Drinks", name:"Drinks", sub:""},
  {id:"Sauces", name:"Sauces", sub:""}
];

//REMOVE SPICE LEVEL
const MENU = [
  //Meal Sets
  {id:"MS1", cat:"MealSets", name:"Shawaya Set 1", desc:"Whole chicken served with tomato chutney and garlic paste", price:375, tag:"Bestseller", options:[EXTRA_KABSA_RICE], img:"images/Shawaya_1.png"},
  {id:"MS2", cat:"MealSets", name:"Shawaya Set 2", desc:"Whole chicken with 2 cups of rice, served with tomato chutney and garlic paste", price:475, options:[EXTRA_KABSA_RICE], img:"images/Shawaya_2.png"},
  {id:"MS3", cat:"MealSets", name:"Shawaya Set 3", desc:"Whole chicken with 4 pcs Arabic bread and fries platter, served with tomato chutney and garlic paste", price:595, tag:"Must try", options:[EXTRA_KABSA_RICE], img:"images/Shawaya_3.png"},
  {id:"MS4", cat:"MealSets", name:"Shawaya Set 4", desc:"Whole chicken with 4 cups of rice and your choice of salad, served with tomato chutney and garlic paste.", price:695, options:[EXTRA_KABSA_RICE,{label:"Salad",choices:[{name:"Fattoush",add:0},{name:"Tabbouleh",add:0}]}], img:"images/Shawaya_4.png"},
  //Potluck
  {id:"PL1", cat:"Potluck", name:"Potluck", desc:"Good for 4-6 pax.", price:995, options:[EXTRA_KABSA_RICE], img:"images/Potluck.png"},
  {id:"PL2", cat:"Potluck", name:"Shawaya Potluck", desc:"	Good for 4–6 pax", price:1299, options:[{label:"Skewers",choices:[{name:"2 skewers",add:0},{name:"3 skewers",add:70}]},EXTRA_KABSA_RICE], img:"images/S_Potluck.png"},
  //Salads
  {id:"SLD1", cat:"Salads", name:"Fattoush", desc:"Fresh greens with bread crisps", price:179, img:"images/Fattoush.png"},
  {id:"SLD2", cat:"Salads", name:"Tabbouleh", desc:"Fresh parsley, tomato, onions and other greens with olive oil and lemon dressing", price:229, img:"images/Tabouleh.png"},
  //Solo Orders
  {id:"sloKC", cat:"Solo", name:"Kabsa Chicken", desc:"Charcoal-grilled quarter chicken, served with tomato chutney", price:260, img:"images/Kabsa_Chk.png"},
  {id:"sloKB", cat:"Solo", name:"Kabsa Beef", desc:"Tender beef chunks, served with tomato chutney", price:350,  img:"images/Kabsa_Bf.png"},
  {id:"sloCB", cat:"Solo", name:"Chicken Biryani", desc:"Served with yogurt salad (raita)", price:290, img:"images/Chk_Biryani.png"},
  {id:"sloGHC", cat:"Solo", name:"Grilled Half Chicken", desc:"Charcoal-grilled half chicken with Arabic bread and fries platter, served with garlic paste and BBQ sauce", price:375, tag:"Fan favorite",img:"images/GrilledChk_hf.png"},
  {id:"sloBKR", cat:"Solo", name:"Beef Kebab with Rice", desc:"Choose between 1 or 2 piece kebabs", price:195, options:[{label:"Kebab count",choices:[{name:"1 piece",add:0},{name:"2 pieces",add:95}]}], img:"images/Bf_Kebab.png"},
  {id:"sloCKR", cat:"Solo", name:"Chicken Kebab with Rice", desc:"Choose between 1 or 2 piece kebabs", price:170, options:[{label:"Kebab count",choices:[{name:"1 piece",add:0},{name:"2 pieces",add:70}]}], img:"images/Chk_Kebab.png"},
  //Fried
  {id:"ChkW", cat:"Fried", name:"Chicken Wings", desc:"Crispy chicken wings with fries, served with BBQ sauce · 6 pcs / 12 pcs", price:180, options:[{label:"Wings count",choices:[{name:"6 pcs",add:0},{name:"12 pcs",add:110}]}], img:"images/Chk_Wings.png"},
  {id:"Falafel", cat:"Fried", name:"Fried Falafel", desc:"6 pcs, served with tzatziki sauce", price:150, img:"images/Falafel.png"},
  {id:"FFries", cat:"Fried", name:"Fries Platter", desc:"Served with BBQ sauce", price:150, img:"images/Fries_Pltr.png"},
  //Wraps
  {id:"BKS", cat:"Wraps", name:"Beef Kebab Shawarma", desc:"", price:150, img:"images/Bf_Kbb_Shwrma.png"},
  {id:"CSma", cat:"Wraps", name:"Chicken Shawarma", desc:"", price:135, img:"images/Chk_Shwrma.png"},
  {id:"CKS", cat:"Wraps", name:"Chicken Kebab Shawarma", desc:"", price:130, img:"images/Chk_Kbb_Shwrma.png"},
  {id:"FLW", cat:"Wraps", name:"Falafel Wrap", desc:"", price:130, img:"images/Falafel_Shwrma.png"},
  //AddOns
  {id:"BTR_Chk", cat:"AddOns", name:"Buttered Chicken", desc:"", price:195, img:"images/BTTR_Chk.png"},
  {id:"CHN_Msla", cat:"AddOns", name:"Chana Masala", desc:"Served with 1 pc Arabic bread", price:150, img:"images/CHNA_MSLA.png"},
  {id:"Hms", cat:"AddOns", name:"Hummus", desc:"", price:150, img:"images/Hms.png"},
  {id:"Kbs_Rice", cat:"AddOns", name:"Kabsa Rice", desc:"", price:170, img:"images/Kabsa_Rice.png"},
  //Drinks
  {id:"SY", cat:"Drinks", name:"Sweetened Yogurt", desc:"", price:110, img:"images/SYogurt.png"},
  {id:"WM", cat:"Drinks", name:"Watermelon Juice", desc:"", price:90, img:"images/WM.png"},
  {id:"CL", cat:"Drinks", name:"Cucumber Lemon", desc:"", price:95, img:"images/CL.png"},
  {id:"Chai", cat:"Drinks", name:"Karak Chai", desc:"", price:75, img:"images/chai.png"},
  {id:"Ali", cat:"Drinks", name:"Ali Cafe", desc:"", price:50, img:"images/alicafe.png"},
 //Sauces
  {id:"S1", cat:"Sauces", name:"Pickles", desc:"", price:30, img:"images/pickles.png"},
  {id:"S2", cat:"Sauces", name:"BBQ Sauce", desc:"", price:30, img:"images/bbq.png"},
  {id:"S3", cat:"Sauces", name:"Raita", desc:"yogurt salad", price:30, img:"images/raita.png"},
  {id:"S4", cat:"Sauces", name:"Garlic Paste", desc:"", price:80, img:"images/gpaste.png"},
  {id:"S5", cat:"Sauces", name:"Tomato Chutney", desc:"", price:30, img:"images/chutney.png"},
 
 
];

/* ================= APP ================= */
const $ = s => document.querySelector(s);
const peso = n => STORE.currency + n.toLocaleString("en-PH");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};
/* ================= ACTIVITY (owner dashboard in the admin site) =================
   One "visit" per visitor per day, each delivery-map search (with the branch selected at the time), each
   search result picked (with the branch the order ended up with), and each Google map load and address lookup
   (Google's free allowance is per service). A random ID kept on this device tells repeat
   visits apart; nothing personal is sent. Errors are ignored so this can never get in the way of ordering. */
const VISITOR = (() => {
  let v = store.get("ak_vid");
  if(!/^[a-z0-9]{8,32}$/.test(v || "")){
    const b = (window.crypto && crypto.getRandomValues) ? crypto.getRandomValues(new Uint8Array(16)) : Array.from({length: 16}, () => Math.random() * 256);
    v = Array.from(b, x => (x % 36).toString(36)).join("");
    store.set("ak_vid", v);
  }
  return v;
})();
function logEvent(kind, branch = "", detail = ""){
  if(!STORE.supabaseUrl || !STORE.supabaseKey) return;
  const headers = {"Content-Type": "application/json", apikey: STORE.supabaseKey};
  if(!STORE.supabaseKey.startsWith("sb_")) headers.Authorization = "Bearer " + STORE.supabaseKey;
  fetch(STORE.supabaseUrl.replace(/\/$/, "") + "/rest/v1/rpc/log_event", {method: "POST", headers, keepalive: true,
    body: JSON.stringify({p_kind: kind, p_visitor: VISITOR, p_branch: branch || null, p_detail: detail || null})}).catch(() => {});
}
(() => {   // today's visit, once per day on this device (the database also keeps only one per day)
  const today = new Date().toLocaleDateString("en-CA", {timeZone: "Asia/Manila"});
  if(store.get("ak_visit_day") === today) return;
  store.set("ak_visit_day", today);
  logEvent("visit");
})();

let cart = store.get("ak_cart") || [];   // [{key,id,name,opts,unit,qty}]

/* static bits */
$("#yr").textContent = new Date().getFullYear();
$("#callHero").href = "tel:" + STORE.phone;
$("#phoneLink").href = "tel:" + STORE.phone; $("#phoneLink").textContent = STORE.phoneDisplay;
$("#mailLink").href = "mailto:" + STORE.email; $("#mailLink").textContent = STORE.email;
$("#fbLink").href = STORE.facebook;
/* Branches are managed in the admin site (Branches tab, table branches) and loaded below; until they arrive the
   last copy saved on this phone is used, else the list in config.js. Each is {name, lat, lng, city, region, address}. */
const toBranches = list => (Array.isArray(list) ? list : []).map(b => typeof b === "string" ? {name: b} : b).filter(b => b && b.name);
const BRANCHES = toBranches(store.get("ak_branches"));
if(!BRANCHES.length) BRANCHES.push(...toBranches(STORE.branches));
if(!BRANCHES.length) BRANCHES.push({name: "Malolos", lat: 14.8433, lng: 120.8114});
/* keep this markup in step with branchItem() in tools/update-seo.mjs (it pre-renders the same list for search engines) */
const branchPlace = b => [b.city && b.city !== b.name ? b.city : "", b.region].filter(Boolean).join(", ");
function renderBranchLists(){   // footer list, checkout Branch field, gate dropdown, hero badge
  $("#branchList").innerHTML = BRANCHES.map(b => `<li>${esc(b.name)} branch`
      + (branchPlace(b) ? ` <span class="note" style="color:#c9bba6">· ${esc(branchPlace(b))}</span>` : "")
      + (b.address ? `<br><span class="note" style="color:#c9bba6">${esc(b.address)}</span>` : "")
      + (b.hours ? `<br><span class="note" style="color:#c9bba6">${esc(b.hours)}</span>` : "") + `</li>`).join("")
    + (BRANCHES.some(b => b.hours) ? "" : `<li class="note" style="color:#c9bba6">Message us for today's hours.</li>`);
  const keep = $("#branch").value;
  $("#branch").innerHTML = BRANCHES.map(b => `<option>${esc(b.name)}</option>`).join("");
  if(BRANCHES.some(b => b.name === keep)) $("#branch").value = keep;
  $("#gatePick").innerHTML = `<option value="">Select a branch…</option>`
    + BRANCHES.map(b => `<option value="${esc(b.name)}">${esc(b.name)}${b.city && b.city !== b.name ? ` · ${esc(b.city)}` : ""}</option>`).join("");
  $("#branchBadge").textContent = BRANCHES.length > 1 ? `${BRANCHES.length} branches` : BRANCHES[0].name;
}
renderBranchLists();
/* ================= BRANCH PICKER =================
   Customers choose a branch (the gate card over the locked menu) before ordering. Some branches can't supply some
   items (admin → Menu → Not available at): those are hidden from that branch's menu, and the cart and
   checkout follow the chosen branch. The gate and the checkout Branch field are the same setting. */
// The customer's own branch choice, saved only when they pick one (the checkout form's saved details
// can't be used: they include the Branch field's default, so an untouched default would count as chosen).
const CHOICE_KEY = "ak_branch_choice";
const savedChoice = BRANCHES.some(b => b.name === store.get(CHOICE_KEY)) ? store.get(CHOICE_KEY) : "";
let branchChosen = BRANCHES.length === 1 || !!savedChoice;
function markChosen(){ branchChosen = true; store.set(CHOICE_KEY, $("#branch").value); }
const currentBranch = () => $("#branch").value;
/* Opening hours per branch (admin → Branches tab, table branch_hours): the first and last delivery / pick-up time
   customers can choose, and the minimum preparation time. Branches without their own use config.js orderHours. */
const HOURS_DEFAULT = Object.assign({opens: "11:00", closes: "20:00", prepMinutes: 45}, STORE.orderHours || {});
let branchHours = store.get("ak_hours") || {};   // branch → {opens, closes, prep_minutes}, last copy cached
const hmToMins = t => { const m = /^(\d{1,2}):(\d{2})/.exec(String(t || "")); return m ? +m[1] * 60 + +m[2] : null; };
function hoursFor(branch){
  const r = branchHours[branch], d = HOURS_DEFAULT;
  const opens = hmToMins(r && r.opens) ?? hmToMins(d.opens) ?? 660;
  const closes = hmToMins(r && r.closes) ?? hmToMins(d.closes) ?? 1200;
  const prep = r && Number.isFinite(+r.prep_minutes) ? +r.prep_minutes : +d.prepMinutes || 0;
  return {opens, closes: Math.max(closes, opens), prep};
}
const soldAt = (m, branch = currentBranch()) => !branchChosen || !(m.unavailable_at || []).includes(branch);
const menuItemOf = l => MENU.find(m => m.id === l.id);
const notSoldHere = l => { const m = menuItemOf(l); return !!m && !soldAt(m); };
function showGate(open){   // open = lock the menu behind the gate card
  $("#menu").classList.toggle("locked", open);
  $("#menuGate").hidden = !open;
  $("#gatePick").value = "";
  // changing an existing choice: offer a way back to the current branch
  $("#gateKeep").hidden = !(open && branchChosen);
  $("#gateKeep").textContent = `Keep ordering from ${currentBranch()}`;
}
/* the chosen branch under the Menu title: name, address, Google Maps pin link, and a small map beside
   them (kept short so it takes little scroll space) */
const hasSpot = b => b && b.lat !== "" && b.lng !== "" && Number.isFinite(+b.lat) && Number.isFinite(+b.lng);
const mapsLink = b => hasSpot(b)
  ? `https://www.google.com/maps/search/?api=1&query=${+b.lat},${+b.lng}`
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([STORE.name || "Arbab Kebab", b.address || b.name, b.city, b.region].filter(Boolean).join(", "))}`;
function renderMenuFor(){
  const b = BRANCHES.find(x => x.name === currentBranch()) || {name: currentBranch()};
  const place = [b.city, b.region].filter(Boolean).join(", ");
  const addr = [b.address, place].filter(Boolean).join(", ") || "Message us for the exact address";
  $("#menuFor").innerHTML = `<div class="mf-row">
      <span class="mf-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg></span>
      <span class="mf-text">
        <span class="mf-line">Ordering from our <b>${esc(b.name)}</b> branch</span>
        <span class="mf-addr">${esc(addr)} · Open ${formatSlot(hoursFor(b.name).opens)} – ${formatSlot(hoursFor(b.name).closes)}</span>
        <span class="mf-links"><a href="${esc(mapsLink(b))}" target="_blank" rel="noopener">View on Google Maps</a></span>
      </span>
      <a class="mf-change" href="#menu" data-change-branch>Change</a>
    </div>
    ${hasSpot(b) ? `<div class="mf-map"><iframe title="Map of our ${esc(b.name)} branch" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
      src="https://maps.google.com/maps?q=${+b.lat},${+b.lng}&z=15&output=embed"></iframe>
      <svg class="mf-pin" viewBox="0 0 24 34" aria-hidden="true"><path d="M12 33S1 20.5 1 12a11 11 0 0 1 22 0c0 8.5-11 21-11 21Z" fill="#D93025" stroke="#8C1B12" stroke-width="1.2"/><circle cx="12" cy="12" r="4.2" fill="#8C1B12"/></svg></div>` : ""}`;
  $("#menuFor").classList.toggle("has-map", hasSpot(b));
}
function branchChanged(){   // redraw everything that depends on the branch
  showGate(!branchChosen);   // no branch yet: the menu stays locked behind the gate card
  $("#menuFor").hidden = !branchChosen;
  if(branchChosen) renderMenuFor();
  // header chip beside the cart
  $("#branchChip").hidden = !branchChosen;
  $("#branchChipName").textContent = currentBranch();
  $("#branchChip").setAttribute("aria-label", `Ordering from ${currentBranch()} branch, change branch`);
  renderMenu($("#q").value);
  watch();   // defined further down; branchChanged() first runs after it
  renderCart();
}
function chooseBranch(name, fromGate){
  if(!name) return;
  branchChosen = true;
  $("#branch").value = name;
  $("#branch").dispatchEvent(new Event("change"));   // saves it, unlocks and redraws the menu, moves the delivery map
  toast(`Ordering from our ${name} branch`);
  if(fromGate) $("#menu").scrollIntoView({behavior: "smooth", block: "start"});
}
$("#gatePick").addEventListener("change", e => chooseBranch(e.target.value, true));
function openBranchChange(){   // reopen the gate card so the customer can pick another branch (or keep this one)
  showGate(true);
  $("#menu").scrollIntoView({behavior: "smooth", block: "start"});
  $("#gatePick").focus({preventScroll: true});
}
$("#menuFor").addEventListener("click", e => {
  if(!e.target.closest("[data-change-branch]")) return;
  e.preventDefault();
  openBranchChange();
});
$("#branchChip").addEventListener("click", openBranchChange);
$("#gateKeep").addEventListener("click", () => showGate(false));

/* ================= SCROLL REVEALS =================
   Sections, headings and cards ease in as they scroll into view (styles under "motion" in css/main.css).
   Content is only ever hidden here, by JS, so search engines and no-JS visitors always see everything.
   Off when the visitor's device asks for reduced motion. */
const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window;
if(MOTION) document.documentElement.classList.add("js-motion");
const REVEAL_SEL = ".cat h3, .card, .menu-head h2, .about h2, .about > p, .faq details, .info .wrap > div";
const revealObs = MOTION ? new IntersectionObserver(entries => entries.forEach(en => {
  if(!en.isIntersecting) return;
  en.target.classList.add("in");
  revealObs.unobserve(en.target);
}), {rootMargin: "0px 0px -8% 0px", threshold: 0.12}) : null;
function revealIn(root, instant = false){
  if(!revealObs || instant) return;   // instant: e.g. search results while typing
  const vh = window.innerHeight;
  root.querySelectorAll(REVEAL_SEL).forEach(el => {
    if(el.classList.contains("reveal")) return;
    const r = el.getBoundingClientRect();
    if(r.top < vh && r.bottom > 0) return;   // already on screen — never hide what someone is looking at
    const i = Array.prototype.indexOf.call(el.parentElement.children, el);
    // cards: left column first, right column a beat later; lists/columns: a gentle cascade
    el.style.setProperty("--d", (el.matches(".card") ? (i % 2) * 90 : el.matches(".faq details, .info .wrap > div") ? Math.min(i, 5) * 70 : 0) + "ms");
    el.classList.add("reveal");
    revealObs.observe(el);
  });
}

/* render menu */
function renderMenu(q=""){
  q = q.trim().toLowerCase();
  const tabs = [], blocks = [];
  MENU_CATS.forEach(c => {
    const items = MENU.filter(m => m.cat===c.id && soldAt(m) && (!q || (m.name+" "+m.desc).toLowerCase().includes(q)));
    if(!items.length) return;
    tabs.push(`<button class="tab" data-cat="${c.id}">${esc(c.name)}</button>`);
    blocks.push(`<section class="cat" id="cat-${c.id}"><div class="cat-inner"><h3>${esc(c.name)}</h3>${c.sub?`<p class="sub">${esc(c.sub)}</p>`:""}<div class="grid">${items.map(card).join("")}</div></div></section>`);
  });
  $("#tabs").innerHTML = tabs.join("");
  $("#cats").innerHTML = blocks.length ? blocks.join("") : `<p class="empty">No dishes match “${esc(q)}”.</p>`;
  const first = $("#tabs .tab"); if(first) first.classList.add("on");
  revealIn($("#cats"), !!q);
}
/* local photos in images/ also ship as sharper, lighter .webp files — use those, falling back to the original */
const webpOf = u => /^images\/[^/?#]+\.png$/i.test(u) ? u.replace(/\.png$/i, ".webp") : u;
function thumbFail(img){
  const orig = img.dataset.orig;
  if(orig && !img.src.endsWith(orig)){ img.src = orig; return; }
  img.replaceWith(Object.assign(document.createElement("div"), {className:"ph", innerHTML:`<span>${esc(img.dataset.initials || "")}</span>`}));
}
function card(m){
  const initials = m.name.split(" ").slice(0,2).map(w=>w[0]).join("");
  return `<article class="card">
    <div class="thumb">${m.img?`<img src="${esc(webpOf(m.img))}" data-orig="${esc(m.img)}" data-initials="${esc(initials)}" alt="${esc(m.name)}" width="300" height="300" loading="lazy" decoding="async" onerror="if(window.thumbFail)thumbFail(this);else{this.onerror=null;this.src=this.dataset.orig}">`:`<div class="ph" aria-hidden="true"><span>${esc(initials)}</span></div>`}</div>
    <div class="body">${m.tag?`<span class="tag">${esc(m.tag)}</span>`:""}<div class="name">${esc(m.name)}</div><div class="desc">${esc(m.desc||"")}</div>
      <div class="row"><span class="price">${peso(m.price)}</span>
      <button class="add" data-add="${m.id}" aria-label="Add ${esc(m.name)}">Add</button></div></div>
  </article>`;
}
/* live menu from Supabase (admin → Menu tab); last good copy is cached so repeat visits show it straight away */
function useMenu(rows){
  if(!Array.isArray(rows) || !rows.length) return false;
  MENU.splice(0, MENU.length, ...rows.map(r => ({id:r.id, cat:r.cat, name:r.name, desc:r.description || "", price:Number(r.price) || 0,
    tag:r.tag || "", img:r.img || "", options:Array.isArray(r.options) ? r.options : [],
    unavailable_at:Array.isArray(r.unavailable_at) ? r.unavailable_at.filter(Boolean) : []})));
  // keep prices in a saved cart in step with the menu
  cart.forEach(l => {
    const m = MENU.find(x => x.id === l.id); if(!m) return;
    l.extras = l.extras || [];
    (m.options || []).forEach(o => {
      if(!isExtrasGroup(o)) return;
      o.choices.forEach(c => {
        if(isNoneChoice(c)) return;
        // carts saved by the earlier per-item version kept extras in opts ("Arabic Bread ×3"): move them over
        const old = extraCount(l.opts, c.name);
        if(old){ l.opts = l.opts.filter(s => s !== c.name && !s.startsWith(c.name + " ×")); addExtra(l.extras, c.name, c.add, old * l.qty); }
        const e = l.extras.find(x => x.name === c.name); if(e) e.add = +c.add;
      });
    });
    l.unit = m.price + (m.options || []).reduce((s,o) => s + (isExtrasGroup(o) ? 0
      : ((o.choices || []).find(c => l.opts.includes(c.name)) || {add:0}).add), 0);
  });
  return true;
}
useMenu(store.get("ak_menu"));
renderMenu();
revealIn(document);   // the rest of the page: menu title, About, FAQ, info columns
(async () => {
  if(!STORE.supabaseUrl || !STORE.supabaseKey) return;
  try{
    const headers = {apikey: STORE.supabaseKey};
    if(!STORE.supabaseKey.startsWith("sb_")) headers.Authorization = "Bearer " + STORE.supabaseKey;
    const menuUrl = cols => STORE.supabaseUrl.replace(/\/$/,"") + `/rest/v1/menu_items?select=${cols}&order=sort.asc,name.asc`;
    let r = await fetch(menuUrl("id,cat,name,description,price,tag,img,options,unavailable_at"), {headers});
    // databases that haven't run the latest setup.sql yet have no unavailable_at column
    if(r.status === 400) r = await fetch(menuUrl("id,cat,name,description,price,tag,img,options"), {headers});
    if(!r.ok) return;
    const rows = await r.json();
    if(!useMenu(rows)) return;
    store.set("ak_menu", rows);
    branchChanged(); save();
  }catch(e){}
})();
(async () => {   // branch list from the database (missing table on an older database → keep config.js)
  if(!STORE.supabaseUrl || !STORE.supabaseKey) return;
  try{
    const headers = {apikey: STORE.supabaseKey};
    if(!STORE.supabaseKey.startsWith("sb_")) headers.Authorization = "Bearer " + STORE.supabaseKey;
    const r = await fetch(STORE.supabaseUrl.replace(/\/$/,"") + "/rest/v1/branches?select=name,city,region,address,lat,lng&order=sort.asc,name.asc", {headers});
    if(!r.ok) return;
    const rows = toBranches((await r.json() || []).map(b => ({name: b.name, city: b.city || "", region: b.region || "", address: b.address || "",
      ...(b.lat !== null && b.lng !== null ? {lat: +b.lat, lng: +b.lng} : {})})));
    if(!rows.length) return;
    store.set("ak_branches", rows);
    BRANCHES.splice(0, BRANCHES.length, ...rows);
    renderBranchLists();
    // the branch this customer picked was removed: ask them to choose again
    if(branchChosen && BRANCHES.length > 1 && !BRANCHES.some(b => b.name === store.get(CHOICE_KEY))){
      branchChosen = false; store.set(CHOICE_KEY, "");
    }
    else if(!branchChosen && BRANCHES.some(b => b.name === store.get(CHOICE_KEY))){   // picked a branch that's new on this phone
      $("#branch").value = store.get(CHOICE_KEY); branchChosen = true;
    }
    if(BRANCHES.length === 1 && !branchChosen){ branchChosen = true; }
    branchChanged(); syncTimeSlots();
  }catch(e){}
})();
(async () => {   // opening hours per branch (missing table on an older database → defaults)
  if(!STORE.supabaseUrl || !STORE.supabaseKey) return;
  try{
    const headers = {apikey: STORE.supabaseKey};
    if(!STORE.supabaseKey.startsWith("sb_")) headers.Authorization = "Bearer " + STORE.supabaseKey;
    const r = await fetch(STORE.supabaseUrl.replace(/\/$/,"") + "/rest/v1/branch_hours?select=branch,opens,closes,prep_minutes", {headers});
    if(!r.ok) return;
    const rows = await r.json();
    branchHours = Object.fromEntries((Array.isArray(rows) ? rows : []).map(x => [x.branch, x]));
    store.set("ak_hours", branchHours);
    if(branchChosen) renderMenuFor();
    syncTimeSlots();
  }catch(e){}
})();
$("#q").addEventListener("input", e => renderMenu(e.target.value));
$("#searchToggle").addEventListener("click", () => {
  const search = $("#menuSearch"), input = $("#q"), toggle = $("#searchToggle");
  const opening = !search.classList.contains("open");
  search.classList.toggle("open", opening);
  toggle.setAttribute("aria-expanded", String(opening));
  toggle.setAttribute("aria-label", opening ? "Close menu search" : "Open menu search");
  input.tabIndex = opening ? 0 : -1;
  if(opening) input.focus();
  else if(input.value){
    input.value = "";
    renderMenu();
    watch();
  }
});
$("#q").addEventListener("keydown", e => {
  if(e.key === "Escape") $("#searchToggle").click();
});
$("#tabs").addEventListener("click", e => {
  const t = e.target.closest(".tab"); if(!t) return;
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on", x===t));
  const el = document.getElementById("cat-"+t.dataset.cat); if(el) el.scrollIntoView({behavior:"smooth"});
});
/* highlight tab on scroll */
const obs = new IntersectionObserver(es => es.forEach(en => {
  if(en.isIntersecting){ const id = en.target.id.replace("cat-",""); document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on", x.dataset.cat===id)); }
}), {rootMargin:"-140px 0px -60% 0px"});
const watch = () => { obs.disconnect(); document.querySelectorAll(".cat").forEach(s=>obs.observe(s)); };
watch(); $("#q").addEventListener("input", watch);

/* popups (item options, cart drawer): on open, keyboard focus moves inside and Tab stays inside;
   on close, focus goes back to the button that opened it. Popups can stack (editing a line from the cart). */
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
const focusStack = [];
const focusablesIn = el => [...el.querySelectorAll(FOCUSABLE)].filter(x => x.getClientRects().length);
function holdFocus(el, first){
  if(focusStack.some(f => f.el === el)) return;
  focusStack.push({el, back: document.activeElement});
  (first || focusablesIn(el)[0] || el).focus({preventScroll: true});
}
function releaseFocus(el){
  const i = focusStack.findIndex(f => f.el === el); if(i < 0) return;
  const {back} = focusStack.splice(i, 1)[0];
  const under = focusStack[focusStack.length - 1];
  if(back && document.contains(back) && back.getClientRects().length) back.focus({preventScroll: true});
  else if(under) (focusablesIn(under.el)[0] || under.el).focus({preventScroll: true});   // e.g. the cart line was redrawn
}
document.addEventListener("keydown", e => {
  const top = focusStack[focusStack.length - 1];
  if(e.key !== "Tab" || !top) return;
  const els = focusablesIn(top.el); if(!els.length){ e.preventDefault(); return; }
  const first = els[0], last = els[els.length - 1];
  if(!top.el.contains(document.activeElement)){ e.preventDefault(); first.focus(); }
  else if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
  else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
});

/* item options modal */
let cur = null, curQty = 1, editIndex = null;
function openItemModal(m, line=null, index=null){
  cur = m;
  curQty = line ? line.qty : 1;
  editIndex = index;
  $("#mTitle").textContent = m.name;
  $("#mMainName").textContent = m.name;
  $("#mDesc").textContent = m.desc || "";
  $("#mAction").textContent = line ? "Save changes" : "Add";
  // new item: the first paid extra starts at 1 (customer can lower it or tap "No Extra"); editing keeps the saved counts
  curExtras = (m.options || []).map(o => {
    if(!isExtrasGroup(o)) return null;
    if(line) return o.choices.map(c => isNoneChoice(c) ? 0 : ((line.extras || []).find(x => x.name === c.name) || {n:0}).n);
    const first = o.choices.findIndex(c => !isNoneChoice(c));
    return o.choices.map((c,j) => j === first ? 1 : 0);
  });
  $("#mOpts").innerHTML = (m.options || []).map((o,i)=>{
    // each paid extra is one pill: name + price + its own − n + counter; it turns black while n > 0
    if(curExtras[i]) return `<div class="opt-group"><p>${esc(o.label)}</p><div class="chips">${o.choices.map((c,j)=>isNoneChoice(c)
      ? `<button type="button" class="chip-btn" data-exnone="${i}">${esc(c.name)}</button>`
      : `<div class="extra-chip" data-exchip="${i}-${j}"><button type="button" class="extra-name" data-exinc="${i}-${j}">${esc(c.name)} +${peso(c.add)}</button><button type="button" class="extra-step" data-exdec="${i}-${j}" aria-label="Fewer ${esc(c.name)}">−</button><span id="ex-${i}-${j}">${curExtras[i][j]}</span><button type="button" class="extra-step" data-exinc="${i}-${j}" aria-label="More ${esc(c.name)}">+</button></div>`).join("")}</div></div>`;
    const selected = line ? o.choices.findIndex(c=>line.opts.includes(c.name)) : 0;
    const selectedIndex = selected >= 0 ? selected : 0;
    return `<div class="opt-group"><p>${esc(o.label)}</p><div class="chips">${o.choices.map((c,j)=>`<label class="chip"><input type="radio" name="o${i}" value="${j}" ${j===selectedIndex?"checked":""}><span>${esc(c.name)}${c.add?` +${peso(c.add)}`:""}</span></label>`).join("")}</div></div>`;
  }).join("");
  updM();
  $("#modal").classList.add("open");
  holdFocus($("#modal .sheet"), $("#modal input:checked") || undefined);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-add]"); if(!b) return;
  if(!branchChosen){
    toast("Choose your branch first");
    $("#menu").scrollIntoView({behavior: "smooth", block: "start"});
    $("#gatePick").focus({preventScroll: true});
    return;
  }
  const m = MENU.find(x=>x.id===b.dataset.add);
  if(!m.options || !m.options.length){ addToCart(m, [], 1); return; }
  openItemModal(m);
});
/* A group of paid add-ons (e.g. "Extra: Arabic Bread +₱15, No Extra") gets a counter per paid
   choice, so customers can add several without ordering more of the main item. A free "No …"
   choice ("No Extra", "No extra rice") shows as a button that sets every counter in the group to 0.
   Groups with any other free choice (e.g. "Kebab count: 1 piece / 2 pieces +₱95") stay pick-one chips.
   Extra counts are for the whole cart line, not per main item: 2 chicken + 3 bread = 3 bread.
   They live in line.extras [{name, add, n}] and go to the kitchen as their own order items. */
let curExtras = [];
function addExtra(list, name, add, n){
  if(!(n > 0)) return;
  const e = list.find(x => x.name === name);
  if(e) e.n += n; else list.push({name, add:+add, n});
}
function extrasTotal(l){ return (l.extras || []).reduce((s,e) => s + e.add * e.n, 0); }
function lineTotal(l){ return l.unit * l.qty + extrasTotal(l); }
// cart line → order items: the main item, then each extra as its own item
function orderItems(lines){
  return lines.flatMap(l => [{name: l.name, opts: l.opts || [], qty: l.qty, unit: l.unit},
    ...(l.extras || []).map(e => ({name: e.name, opts: ["Extra for " + l.name], qty: e.n, unit: e.add}))]);
}
function isNoneChoice(c){ return !(+c.add) && /^no\b/i.test(String(c.name || "").trim()); }
function isExtrasGroup(o){
  return Array.isArray(o.choices) && o.choices.some(c => (+c.add || 0) > 0)
    && o.choices.every(c => (+c.add || 0) > 0 || isNoneChoice(c));
}
function extraCount(opts, name){
  for(const s of opts || []){
    if(s === name) return 1;
    if(s.startsWith(name + " ×")){ const n = parseInt(s.slice(name.length + 2), 10); if(n > 0) return n; }
  }
  return 0;
}
function chosen(){
  return (cur.options || []).flatMap((o,i)=> curExtras[i] ? [] : [o.choices[+document.querySelector(`input[name=o${i}]:checked`).value]]);
}
function chosenExtras(){
  const list = [];
  (cur.options || []).forEach((o,i)=>{ if(curExtras[i]) o.choices.forEach((c,j)=>addExtra(list, c.name, c.add, curExtras[i][j])); });
  return list;
}
function updM(){
  const add = chosen().reduce((s,c)=>s+c.add,0);
  $("#mQty").textContent = curQty;
  $("#mPrice").textContent = peso((cur.price+add)*curQty + extrasTotal({extras: chosenExtras()}));
  document.querySelectorAll("#mOpts [data-exnone]").forEach(b => b.classList.toggle("on", curExtras[+b.dataset.exnone].every(n => !n)));
  document.querySelectorAll("#mOpts [data-exchip]").forEach(el => { const [i,j] = el.dataset.exchip.split("-").map(Number); el.classList.toggle("on", curExtras[i][j] > 0); });
}
$("#mOpts").addEventListener("change", updM);
$("#mOpts").addEventListener("click", e=>{
  const none = e.target.closest("[data-exnone]");
  if(none){
    const i = +none.dataset.exnone;
    curExtras[i] = curExtras[i].map(() => 0);
    curExtras[i].forEach((n,j) => { const s = $(`#ex-${i}-${j}`); if(s) s.textContent = 0; });
    updM(); return;
  }
  const b = e.target.closest("[data-exinc],[data-exdec]"); if(!b) return;
  const [i,j] = (b.dataset.exinc || b.dataset.exdec).split("-").map(Number);
  curExtras[i][j] = Math.max(0, Math.min(99, curExtras[i][j] + (b.dataset.exinc ? 1 : -1)));
  $(`#ex-${i}-${j}`).textContent = curExtras[i][j];
  updM();
});
$("#mMinus").onclick = ()=>{ if(curQty>1){curQty--; updM();} };
$("#mPlus").onclick = ()=>{ curQty++; updM(); };
function closeItemModal(){ $("#modal").classList.remove("open"); editIndex=null; releaseFocus($("#modal .sheet")); }
$("#mCancel").onclick = closeItemModal;
$("#modal").addEventListener("click", e=>{ if(e.target.id==="modal") closeItemModal(); });
$("#mAdd").onclick = ()=>{
  const opts = chosen(), extras = chosenExtras();
  if(editIndex===null) addToCart(cur, opts, curQty, extras);
  else {
    const index = editIndex, names = opts.map(o=>o.name);
    const unit = cur.price + opts.reduce((s,o)=>s+o.add,0);
    const key = cur.id + "|" + names.join("|");
    const existing = cart.findIndex((line,i)=>i!==index && line.key===key);
    if(existing>=0){
      const into = cart[existing]; into.qty += curQty; into.extras = into.extras || [];
      extras.forEach(e => addExtra(into.extras, e.name, e.add, e.n));
      cart.splice(index,1);
    }
    else cart[index] = {key,id:cur.id,name:cur.name,opts:names,unit,qty:curQty,extras};
    save(); toast(`Updated ${cur.name}`);
  }
  closeItemModal();
};

/* cart */
function addToCart(m, opts, qty, extras=[]){
  const names = opts.map(o=>o.name), unit = m.price + opts.reduce((s,o)=>s+o.add,0);
  const key = m.id + "|" + names.join("|");
  const ex = cart.find(l=>l.key===key);
  if(ex){ ex.qty += qty; ex.extras = ex.extras || []; extras.forEach(e => addExtra(ex.extras, e.name, e.add, e.n)); }
  else cart.push({key, id:m.id, name:m.name, opts:names, unit, qty, extras});
  save(); toast(`Added ${m.name}`);
  const cb = $("#openCart"); cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump");
}
function save(){ store.set("ak_cart", cart); renderCart(); }
function subtotal(){ return cart.reduce((s,l)=>s+lineTotal(l),0); }
function renderCart(){
  const n = cart.reduce((s,l)=>s+l.qty,0);
  $("#count").textContent = n;
  $("#barCount").textContent = n + (n===1?" item":" items");
  $("#barTotal").textContent = peso(subtotal());
  $("#bar").classList.toggle("show", n>0 && !$("#drawer").classList.contains("open"));
  $("#lines").innerHTML = cart.length ? cart.map((l,i)=>{ const shown = [...l.opts, ...(l.extras || []).map(e => `+ ${e.n} ${e.name}`)]; return `<div class="line">
      <div class="line-main"><div class="ln">${esc(l.name)}</div>${shown.length?`<div class="lo">${esc(shown.join(" · "))}</div>`:""}${notSoldHere(l)?`<div class="line-warn">Not available at our ${esc(currentBranch())} branch, please remove it or choose another branch</div>`:""}
        <div class="line-actions"><button class="line-action" data-edit="${i}" aria-label="Edit ${esc(l.name)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m14 5 5 5"/><path d="M4 20h4l11-11a2.1 2.1 0 0 0-4-4L4 16v4Z"/></svg>Edit</button>
        <button class="line-delete" data-remove="${i}" aria-label="Remove ${esc(l.name)}" title="Remove item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/></svg></button></div>
      </div>
      <div class="line-pricing"><div class="lp">${peso(lineTotal(l))}</div><div class="lo">${peso(l.unit)} each${extrasTotal(l)?` + ${peso(extrasTotal(l))} extras`:""}</div>
        <div class="qty"><button data-dec="${i}" aria-label="Less">−</button><span>${l.qty}</span><button data-inc="${i}" aria-label="More">+</button></div>
      </div>
    </div>`; }).join("") : `<p class="empty">Your order is empty.<br>Add something masarap!</p>`;
  $("#totals").innerHTML = cart.length ? `<div><span>Subtotal</span><span>${peso(subtotal())}</span></div><div class="note"><span>Delivery fee</span><span>To be confirmed</span></div><div class="grand"><span>Estimated total</span><span>${peso(subtotal())}</span></div>` : "";
}
$("#lines").addEventListener("click", e=>{
  const edit=e.target.closest("[data-edit]"), remove=e.target.closest("[data-remove]");
  const d=e.target.closest("[data-dec]"), u=e.target.closest("[data-inc]");
  if(edit){
    const i=+edit.dataset.edit, line=cart[i], item=MENU.find(m=>m.id===line.id) || MENU.find(m=>m.name===line.name);
    if(!item){ toast("This menu item is no longer available to edit."); return; }
    openItemModal(item,line,i);
    return;
  }
  if(remove){ const i=+remove.dataset.remove, name=cart[i].name; cart.splice(i,1); save(); toast(`Removed ${name}`); return; }
  if(u){ cart[+u.dataset.inc].qty++; save(); }
  if(d){ const i=+d.dataset.dec; cart[i].qty--; if(cart[i].qty<=0) cart.splice(i,1); save(); }
});
// the closed drawer is inert so Tab can't wander into it while it sits off-screen
function openCart(){ setTimeout(()=>{ if(typeof initPinMap==="function") initPinMap(); }, 350); const d=$("#drawer"); d.inert=false; d.classList.add("open"); d.setAttribute("aria-hidden","false"); $("#scrim").classList.add("open"); $("#bar").classList.remove("show"); $("#err").textContent=""; holdFocus(d, $("#closeCart")); }
function closeCart(){ const d=$("#drawer"); if(!d.classList.contains("open")) return; d.classList.remove("open"); d.setAttribute("aria-hidden","true"); d.inert=true; $("#scrim").classList.remove("open"); releaseFocus(d); renderCart(); }
$("#openCart").onclick = openCart; $("#barBtn").onclick = openCart;
$("#closeCart").onclick = closeCart; $("#scrim").onclick = closeCart;
// Escape closes the popup on top first (the item popup can sit over the cart)
document.addEventListener("keydown", e=>{ if(e.key!=="Escape") return; if($("#modal").classList.contains("open")) closeItemModal(); else closeCart(); });

/* form: remember details, toggle address */
const saved = store.get("ak_details") || {};
["nm","ph","ad"].forEach(id=>{ if(saved[id]) $("#"+id).value = saved[id]; });
if(savedChoice) $("#branch").value = savedChoice;   // the branch this customer chose last time
branchChanged();
/* ================= DELIVERY PIN MAP =================
   Google Maps when googleMapsKey is set in config.js; otherwise (or if Google fails
   to load) the free Leaflet + OpenStreetMap / Esri satellite map. Both share the
   same pin, search and address helpers through a small adapter:
     setView(lat,lng,zoom) · getCenter() · setMarker(lat,lng) · resize()
     reverse(lat,lng) -> address text · search(query, center) -> [{title, sub, lat?, lng?, resolve?}] */
// where the delivery map starts: the chosen branch (from config.js), else the first branch with a location
function mapHome(){
  const has = b => b && isFinite(b.lat) && isFinite(b.lng) && b.lat !== "" && b.lng !== "";
  const sel = $("#branch") && BRANCHES.find(b => b.name === $("#branch").value);
  const b = has(sel) ? sel : BRANCHES.find(has);
  return b ? {lat: +b.lat, lng: +b.lng, zoom: 14} : {lat: 14.8433, lng: 120.8114, zoom: 14};
}
// "?gmkey=KEY" in the address tries a key on this visit only (for testing before editing config.js)
const GMAPS_KEY = String(new URLSearchParams(location.search).get("gmkey") || STORE.googleMapsKey || "").trim();
let pinMap = null, mapProvider = GMAPS_KEY ? "google" : "osm", mapStarting = null;
let pin = saved.pin && isFinite(saved.pin.lat) && isFinite(saved.pin.lng) ? saved.pin : null;
/* Leaflet (the free map) is fetched only when it is needed: no Google key, or Google failed.
   Most visits never open the cart, so it no longer slows down the first page load. */
let leafletFailed = false, leafletLoading = null;
function loadLeaflet(){
  if(window.L) return Promise.resolve(true);
  if(leafletLoading) return leafletLoading;
  const base = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/";
  const css = document.createElement("link");
  css.rel = "stylesheet"; css.href = base + "leaflet.min.css"; css.crossOrigin = "anonymous";
  document.head.appendChild(css);
  leafletLoading = new Promise(resolve => {
    const js = document.createElement("script");
    js.src = base + "leaflet.min.js"; js.crossOrigin = "anonymous";
    js.onload = () => resolve(!!window.L);
    js.onerror = () => { leafletFailed = true; leafletLoading = null; resolve(false); };
    document.head.appendChild(js);
  });
  return leafletLoading;
}
const mapAvailable = () => !!(GMAPS_KEY || window.L || !leafletFailed);
function rememberDetails(){ store.set("ak_details",{nm:$("#nm").value, ph:$("#ph").value, ad:$("#ad").value, br:$("#branch").value, pin}); }
function setPinStatus(text, ok){ const el = $("#pinStatus"); el.textContent = text; el.className = "note" + (ok ? " ok" : ""); }
const cleanAddress = t => String(t || "").split(", ")
  .map(x => x.replace(/^\d{4}\s+/, "")).filter(x => x && !/^\d{4}$/.test(x) && x !== "Philippines").join(", ");
function getMapView(){ try{ return localStorage.getItem("ak_map_view") === "Street map" ? "Street map" : "Satellite"; }catch(e){ return "Satellite"; } }
function saveMapView(v){ try{ localStorage.setItem("ak_map_view", v); }catch(e){} }

/* nearest branch to a point (straight-line distance), using the branch locations in config.js */
function kmBetween(a, b){
  const R = 6371, rad = x => x * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function nearestBranch(p){
  let best = null;
  BRANCHES.forEach(b => {
    if(!isFinite(b.lat) || !isFinite(b.lng) || b.lat === "" || b.lng === "") return;
    const km = kmBetween(p, {lat: +b.lat, lng: +b.lng});
    if(!best || km < best.km) best = {name: b.name, km};
  });
  return best;
}
let branchNote = "";
let keepBranch = false;   // the customer chose to keep their branch even though another one is nearer
function pickNearestBranch(p){   // set the Branch dropdown to the closest branch (without moving the map)
  const best = nearestBranch(p);
  if(!best) return (branchNote = "");
  const km = best.km < 10 ? best.km.toFixed(1) : Math.round(best.km);
  if($("#branch").value !== best.name && !keepBranch){
    const prev = $("#branch").value, prevTime = $("#tm").value, prevHours = hoursFor(prev);
    $("#branch").value = best.name; markChosen(); rememberDetails(); branchChanged(); syncTimeSlots();
    branchSwitchNotice(prev, best.name, km, prevTime, prevHours);
  }
  return (branchNote = ` Nearest branch: ${best.name} (${km} km).`);
}
/* tell the customer what changed when their pin moved the order to another branch:
   items that branch can't supply, and different delivery times (or a chosen time that's no longer available) */
function branchSwitchNotice(prev, now, km, prevTime, prevHours){
  const h = hoursFor(now), lines = [];
  const missing = [...new Set(cart.filter(notSoldHere).map(l => l.name))];
  if(missing.length) lines.push(`<p class="bn-warn">Not available at ${esc(now)}: ${missing.map(esc).join(", ")}. Remove ${missing.length > 1 ? "them" : "it"} from your order, or keep ${esc(prev)}.</p>`);
  if(prevTime && !$("#tm").value) lines.push(`<p class="bn-warn">Your chosen time (${esc(prevTime)}) isn't available at ${esc(now)}. Please choose another time.</p>`);
  if(h.opens !== prevHours.opens || h.closes !== prevHours.closes || h.prep !== prevHours.prep)
    lines.push(`<p>Delivery times at ${esc(now)}: ${formatSlot(h.opens)} – ${formatSlot(h.closes)}${h.prep ? `, about ${h.prep} min to prepare` : ""}.</p>`);
  const box = $("#branchNotice");
  box.innerHTML = `<b>📍 Your order moved to our ${esc(now)} branch</b> — it's the nearest to your pin (${km} km), so it can deliver to you.`
    + lines.join("") + (prev ? `<button type="button" id="keepBranchBtn">Keep ${esc(prev)} instead</button>` : "");
  box.hidden = false;
  box.dataset.prev = prev;
  toast(`Moved to our ${now} branch (nearest to you)` + (missing.length ? ` · ${missing.length} item${missing.length > 1 ? "s" : ""} not available` : ""));
}
$("#branchNotice").addEventListener("click", e => {
  if(!e.target.closest("#keepBranchBtn")) return;
  keepBranch = true;   // don't switch again when the pin is moved
  $("#branch").value = $("#branchNotice").dataset.prev;
  $("#branch").dispatchEvent(new Event("change"));
});

function setPin(lat, lng, fromUser){
  pin = {lat: +lat.toFixed(6), lng: +lng.toFixed(6)};
  if(pinMap) pinMap.setMarker(pin.lat, pin.lng);
  $("#pinMap").classList.remove("need");
  if(fromUser) pickNearestBranch(pin);
  setPinStatus("✓ Location pinned." + (fromUser ? branchNote : "") + " Drag the pin if it isn't exactly right.", true);
  rememberDetails();
  if(fromUser) suggestAddress(pin);
}
let geoTimer;
function suggestAddress(p){   // fill the address box only if the customer hasn't typed one
  clearTimeout(geoTimer);
  if($("#ad").value.trim() || !pinMap) return;
  geoTimer = setTimeout(async () => {
    try{
      const text = await pinMap.reverse(p.lat, p.lng);
      if(text && !$("#ad").value.trim()){ $("#ad").value = cleanAddress(text) + ", "; rememberDetails(); }
    }catch(e){ /* address suggestion is optional */ }
  }, 700);
}

/* ---- free map: Leaflet + OpenStreetMap streets / Esri satellite ---- */
function osmAdapter(){
  const m = L.map("pinMap", {scrollWheelZoom: false, tap: true})
    .setView(pin ? [pin.lat, pin.lng] : [mapHome().lat, mapHome().lng], pin ? 17 : mapHome().zoom);
  const esri = "https://server.arcgisonline.com/ArcGIS/rest/services/";
  const streets = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'});
  const satellite = L.layerGroup([   // recent aerial photos, with road and place names on top
    L.tileLayer(esri + "World_Imagery/MapServer/tile/{z}/{y}/{x}", {maxZoom: 19,
      attribution: 'Imagery &copy; <a href="https://www.esri.com/" target="_blank" rel="noopener">Esri</a>, Maxar, Earthstar Geographics'}),
    L.tileLayer(esri + "Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}", {maxZoom: 19}),
    L.tileLayer(esri + "Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {maxZoom: 19})
  ]);
  const layers = {"Satellite": satellite, "Street map": streets};
  layers[getMapView()].addTo(m);
  L.control.layers(layers, null, {position: "topright", collapsed: false}).addTo(m);
  m.on("baselayerchange", e => saveMapView(e.name));
  m.on("click", e => setPin(e.latlng.lat, e.latlng.lng, true));
  let marker = null;
  return {
    provider: "osm",
    setView: (lat, lng, z) => m.setView([lat, lng], z),
    getCenter: () => m.getCenter(),
    setMarker: (lat, lng) => {
      if(!marker){
        marker = L.marker([lat, lng], {draggable: true, autoPan: true, title: "Delivery location"}).addTo(m);
        marker.on("dragend", () => { const p = marker.getLatLng(); setPin(p.lat, p.lng, true); });
      } else marker.setLatLng([lat, lng]);
    },
    resize: () => m.invalidateSize(),
    reverse: async (lat, lng) => {
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat=${lat}&lon=${lng}`, {headers: {"Accept-Language": "en"}});
      const j = await r.json(); return j && j.display_name;
    },
    search: async (q, c) => {
      const box = [c.lng - 0.35, c.lat + 0.35, c.lng + 0.35, c.lat - 0.35].map(n => n.toFixed(4)).join(",");
      const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=ph&limit=6&addressdetails=0&viewbox=${box}&q=${encodeURIComponent(q)}`, {headers: {"Accept-Language": "en"}});
      return (await r.json()).map(x => {
        const parts = cleanAddress(x.display_name).split(", ");
        return {title: parts[0], sub: parts.slice(1).join(", "), lat: +x.lat, lng: +x.lon};
      });
    }
  };
}

/* ---- Google Maps (key in config.js) ---- */
let gmapsLoading = null;
function loadGoogleMaps(){
  if(gmapsLoading) return gmapsLoading;
  gmapsLoading = new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("Google Maps timed out")), 10000);
    window.__akGmapsReady = () => { clearTimeout(t); resolve(window.google.maps); };
    window.gm_authFailure = () => useFreeMap("Google Maps key was rejected");   // bad / restricted key
    const sc = document.createElement("script");
    sc.src = "https://maps.googleapis.com/maps/api/js?key=" + encodeURIComponent(GMAPS_KEY)
      + "&v=weekly&loading=async&region=PH&language=en&callback=__akGmapsReady";
    sc.async = true;
    sc.onerror = () => { clearTimeout(t); reject(new Error("Google Maps failed to load")); };
    document.head.appendChild(sc);
  });
  return gmapsLoading;
}
async function googleAdapter(){
  const g = await loadGoogleMaps();
  const [{Map}, {Marker}, {Geocoder}, places] = await Promise.all([
    g.importLibrary("maps"), g.importLibrary("marker"), g.importLibrary("geocoding"), g.importLibrary("places")]);
  const home = mapHome(), start = pin || home;
  const m = new Map($("#pinMap"), {
    center: {lat: start.lat, lng: start.lng}, zoom: pin ? 17 : home.zoom,
    mapTypeId: getMapView() === "Street map" ? "roadmap" : "hybrid",
    mapTypeControl: true,
    mapTypeControlOptions: {style: g.MapTypeControlStyle.HORIZONTAL_BAR, position: g.ControlPosition.TOP_RIGHT, mapTypeIds: ["hybrid", "roadmap"]},
    streetViewControl: false, fullscreenControl: false, rotateControl: false,
    gestureHandling: "cooperative", clickableIcons: false
  });
  m.addListener("maptypeid_changed", () => saveMapView(m.getMapTypeId() === "roadmap" ? "Street map" : "Satellite"));
  m.addListener("click", e => setPin(e.latLng.lat(), e.latLng.lng(), true));
  // If Google never draws the map (rejected key, usage limit reached, network), use the free map.
  // Google only draws once the map is on screen, so the 8-second countdown starts when it scrolls into view.
  let drawn = false;
  g.event.addListenerOnce(m, "tilesloaded", () => { drawn = true; });
  const watch = new IntersectionObserver(entries => {
    if(!entries.some(e => e.isIntersecting)) return;
    watch.disconnect();
    setTimeout(() => { if(!drawn && pinMap && pinMap.provider === "google") useFreeMap("Google map did not load"); }, 5000);   // 5 s, then the free map
  });
  watch.observe($("#pinMap"));
  const geocoder = new Geocoder();
  let marker = null;
  return {
    provider: "google",
    setView: (lat, lng, z) => { m.setCenter({lat, lng}); m.setZoom(z); },
    getCenter: () => { const c = m.getCenter(); return {lat: c.lat(), lng: c.lng()}; },
    setMarker: (lat, lng) => {
      if(!marker){
        marker = new Marker({map: m, position: {lat, lng}, draggable: true, title: "Delivery location"});
        marker.addListener("dragend", e => setPin(e.latLng.lat(), e.latLng.lng(), true));
      } else marker.setPosition({lat, lng});
    },
    resize: () => {},
    reverse: async (lat, lng) => {
      logEvent("geocode", "", "google");   // one Google Geocoding request (owner dashboard)
      const {results} = await geocoder.geocode({location: {lat, lng}});
      const best = (results || []).find(r => !(r.types || []).includes("plus_code"));
      return best && best.formatted_address;
    },
    search: async (q, c) => {   // one Autocomplete request per search; location fetched only for the chosen place
      const sessionToken = new places.AutocompleteSessionToken();
      const {suggestions} = await places.AutocompleteSuggestion.fetchAutocompleteSuggestions({
        input: q, sessionToken, includedRegionCodes: ["ph"], language: "en",
        locationBias: {center: c, radius: 30000}
      });
      return (suggestions || []).filter(x => x.placePrediction).slice(0, 6).map(x => {
        const pp = x.placePrediction;
        return {
          title: (pp.mainText && pp.mainText.text) || pp.text.text,
          sub: cleanAddress((pp.secondaryText && pp.secondaryText.text) || ""),
          resolve: async () => {
            const place = pp.toPlace();
            await place.fetchFields({fields: ["location"]});
            return {lat: place.location.lat(), lng: place.location.lng()};
          }
        };
      });
    }
  };
}
function useFreeMap(reason){   // switch to the free map for this visit
  if(mapProvider === "osm") return;
  console.warn("Using the free map:", reason);
  mapProvider = "osm";
  if(pinMap && pinMap.provider === "google"){
    const el = $("#pinMap"), fresh = el.cloneNode(false); el.replaceWith(fresh);   // clear Google's map
    pinMap = null;
    initPinMap();
  }
}

async function initPinMap(){
  if(!mapAvailable() || $("#pinWrap").style.display === "none" || !$("#drawer").classList.contains("open")) return pinMap;
  if(pinMap){ pinMap.resize(); return pinMap; }
  if(mapStarting) return mapStarting;
  mapStarting = (async () => {
    if(mapProvider === "google"){
      try{ pinMap = await googleAdapter(); logEvent("map_load", "", "google"); }   // one Google map load (owner dashboard)
      catch(e){ useFreeMap(e.message); }
    }
    if(!pinMap && await loadLeaflet()) pinMap = osmAdapter();
    if(!pinMap && !mapAvailable()) $("#pinWrap").style.display = "none";   // no map could load: the address box still works
    if(pinMap && pin) pinMap.setMarker(pin.lat, pin.lng);
    return pinMap;
  })();
  try{ return await mapStarting; } finally { mapStarting = null; }
}

/* location search (Philippines only, nearer the map's centre first) */
let searchSeq = 0;
function hideResults(){ $("#pinResults").hidden = true; }
async function searchPlace(){
  const q = $("#pinSearch").value.trim(), list = $("#pinResults"), btn = $("#pinSearchBtn");
  if(q.length < 3){ list.innerHTML = `<li class="empty">Type at least 3 characters.</li>`; list.hidden = false; return; }
  const seq = ++searchSeq;
  btn.disabled = true; btn.textContent = "Searching…";
  try{
    const m = await initPinMap();
    if(!m) throw new Error("map unavailable");
    const rows = await m.search(q, m.getCenter());
    logEvent("map_search", branchChosen ? currentBranch() : "", m.provider === "google" ? "google" : "osm");   // google = counts toward the monthly limit
    if(seq !== searchSeq) return;
    list.innerHTML = rows.length ? rows.map((x, i) =>
      `<li><button type="button" data-i="${i}"><b>${esc(x.title)}</b>${esc(x.sub)}</button></li>`).join("")
      + (m.provider === "google" ? `<li class="powered">powered by Google</li>` : "")
      : `<li class="empty">No matches. Try a nearby landmark or barangay, or tap the map.</li>`;
    list.hidden = false;
    list.querySelectorAll("button").forEach(b => b.onclick = async () => {
      const x = rows[+b.dataset.i];
      hideResults();
      $("#pinSearch").value = x.title;
      try{
        const pos = x.resolve ? await x.resolve() : {lat: x.lat, lng: x.lng};
        m.setView(pos.lat, pos.lng, 18);
        setPin(pos.lat, pos.lng, true);
        logEvent("map_pick", currentBranch(), m.provider === "google" ? "google" : "osm");   // the branch after the pin (nearest)
        setPinStatus("✓ Pin placed near your search." + branchNote + " Drag it to your exact gate or door.", true);
      }catch(e){ setPinStatus("We couldn't open that place — try another result or tap the map."); }
    });
  }catch(e){
    if(seq === searchSeq){ list.innerHTML = `<li class="empty">Search isn't available right now — tap the map instead.</li>`; list.hidden = false; }
  }finally{
    if(seq === searchSeq){ btn.disabled = false; btn.textContent = "Search"; }
  }
}
$("#pinSearchBtn").onclick = searchPlace;
$("#branch").addEventListener("change", () => {   // show the area around the chosen branch
  $("#branchNotice").hidden = true;   // the customer picked the branch themselves
  markChosen();
  rememberDetails();
  branchChanged();
  syncTimeSlots();   // times follow the branch's opening hours
  const n = cart.filter(notSoldHere).length;
  if(n) toast(`${n === 1 ? "1 item" : n + " items"} in your order ${n === 1 ? "isn't" : "aren't"} available at ${currentBranch()}`);
  if(pinMap && !pin){ const h = mapHome(); pinMap.setView(h.lat, h.lng, h.zoom); }   // once pinned, keep the map on the pin
});
$("#pinSearch").addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); searchPlace(); } else if(e.key === "Escape"){ e.stopPropagation(); hideResults(); } });
$("#pinSearch").addEventListener("input", () => { if(!$("#pinSearch").value.trim()) hideResults(); });
document.addEventListener("click", e => { if(!e.target.closest(".pin-search")) hideResults(); });
$("#locateMe").onclick = () => {
  if(!navigator.geolocation){ setPinStatus("Your browser can't share location — tap the map instead."); return; }
  const btn = $("#locateMe"); btn.disabled = true; btn.textContent = "Finding you…";
  navigator.geolocation.getCurrentPosition(async pos => {
    btn.disabled = false; btn.textContent = "📍 Use my current location";
    const m = await initPinMap(); if(!m) return;
    setPin(pos.coords.latitude, pos.coords.longitude, true);
    m.setView(pin.lat, pin.lng, 18);
  }, () => {
    btn.disabled = false; btn.textContent = "📍 Use my current location";
    setPinStatus("We couldn't get your location. Allow location access, or tap the map to drop a pin.");
  }, {enableHighAccuracy: true, timeout: 15000, maximumAge: 60000});
};
function syncMode(){
  const mode = $("input[name=mode]:checked").value;
  const payment = $("#pay").value;
  $("#addrWrap").style.display = mode==="Delivery" ? "" : "none";
  $("#pinWrap").style.display = mode==="Delivery" && mapAvailable() ? "" : "none";
  if(mode==="Delivery") setTimeout(initPinMap, 0);
  $("#pay").innerHTML = STORE.payments[mode].map(p => `<option>${esc(p)}</option>`).join("");
  if(STORE.payments[mode].includes(payment)) $("#pay").value = payment;
}
/* short, payment-specific instructions under the form */
function syncOrderNote(){
  const delivery = $("input[name=mode]:checked").value === "Delivery";
  $("#orderNote").innerHTML = delivery
    ? `<span class="ic" aria-hidden="true">🛵</span><span><b class="delivery-fee-note">Delivery fee is arranged separately.</b></span>`
    : "";
  const btn = $("#placeOrder");
  const gcash = /gcash/i.test($("#pay").value);
  if(!btn.disabled) btn.textContent = gcash ? "Proceed to Payment (GCash)" : "See Order Summary";
}
document.querySelectorAll("input[name=mode]").forEach(r=>r.addEventListener("change", ()=>{ syncMode(); syncOrderNote(); }));
$("#pay").addEventListener("change", syncOrderNote);
syncMode(); syncOrderNote();
/* delivery / pick-up times: every 30 minutes within the chosen branch's opening hours (hoursFor), as minutes after
   midnight; today, times sooner than the branch's preparation time are disabled */
const SLOT_STEP = 30;
function orderSlots(h){
  const first = Math.ceil(h.opens / SLOT_STEP) * SLOT_STEP, out = [];
  for(let m = first; m <= h.closes; m += SLOT_STEP) out.push(m);
  return out;
}
function localDateString(date){
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
}
function formatSlot(mins){
  const hour = Math.floor(mins / 60), displayHour = hour % 12 || 12;
  return `${displayHour}:${String(mins % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}
$("#orderDate").value = localDateString(new Date());
function syncTimeSlots(){
  const select = $("#tm");
  const previous = select.value;
  const now = new Date();
  const today = localDateString(now);
  const dateInput = $("#orderDate");
  dateInput.min = today;
  if(!dateInput.value || dateInput.value < today) dateInput.value = today;
  const isToday = dateInput.value === today;
  const h = hoursFor(currentBranch()), slots = orderSlots(h);
  // today: the soonest time is now + preparation time (and never a time that has passed)
  const soonest = isToday ? now.getHours() * 60 + now.getMinutes() + Math.max(h.prep, 1) : -1;
  select.innerHTML = `<option value="">Choose a time</option>` + slots.map(mins => {
    const label = formatSlot(mins);
    const disabled = isToday && mins < soonest;
    return `<option value="${label}"${disabled ? " disabled" : ""}>${label}</option>`;
  }).join("");
  if(previous && !Array.from(select.options).find(option => option.value === previous)?.disabled){
    select.value = previous;
  }
  const available = !isToday || slots.some(mins => mins >= soonest);
  const where = branchChosen ? ` at our ${currentBranch()} branch` : "";
  $("#timeAvailability").textContent = available
    ? `Choose a time (every 30 minutes) between ${formatSlot(h.opens)} and ${formatSlot(h.closes)}${where}.${isToday && h.prep ? ` We need about ${h.prep} minutes to prepare your order, so earlier times today are unavailable.` : ""}`
    : "No time slots remain today. Choose a future date to see its available times.";
}
syncTimeSlots();
window.setInterval(syncTimeSlots, 60 * 1000);
$("#orderDate").addEventListener("change", syncTimeSlots);
$("#form").addEventListener("input", rememberDetails);

/* order reference — one per cart, so resending the same cart doesn't duplicate it */
function newRef(){
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", b = new Uint8Array(6);
  (window.crypto||{}).getRandomValues ? crypto.getRandomValues(b) : b.forEach((_,i)=>b[i]=Math.random()*256|0);
  return "AK-" + Array.from(b, x=>A[x % A.length]).join("");
}
let orderRef = store.get("ak_ref") || newRef(); store.set("ak_ref", orderRef);

function validateOrder(){
  const err = $("#err"); err.textContent = "";
  if(!cart.length){ err.textContent = "Add at least one item first."; return false; }
  if(!branchChosen){ err.textContent = "Please choose your branch first."; return false; }
  const away = cart.filter(notSoldHere).map(l => l.name);
  if(away.length){ err.textContent = `${[...new Set(away)].join(", ")} ${away.length > 1 ? "aren't" : "isn't"} available at our ${currentBranch()} branch. Remove ${away.length > 1 ? "them" : "it"} or choose another branch.`; return false; }
  syncTimeSlots();
  if(!$("#orderDate").value || $("#orderDate").value < localDateString(new Date())){ err.textContent = "Please choose today or a future date."; return false; }
  if(!$("#tm").value){ err.textContent = $("#timeAvailability").textContent.startsWith("No time slots") ? $("#timeAvailability").textContent : "Please choose an available preferred time."; return false; }
  const mode = $("input[name=mode]:checked").value;
  const name = $("#nm").value.trim(), phone = $("#ph").value.trim(), addr = $("#ad").value.trim();
  if(!name || !phone){ err.textContent = "Please add your name and mobile number."; return false; }
  if(!/^[0-9+() -]{7,20}$/.test(phone)){ err.textContent = "Please check your mobile number (numbers only)."; return false; }
  if(mode==="Delivery" && !addr){ err.textContent = "Please add your delivery address."; return false; }
  if(mode==="Delivery" && mapAvailable() && !pin){
    err.textContent = "Please pin your delivery location on the map.";
    $("#pinMap").classList.add("need"); $("#pinWrap").scrollIntoView({behavior:"smooth", block:"center"}); return false;
  }
  return true;
}
/* Create an order before sending GCash customers to the payment page. */
async function saveOrder(channel){
  if(!STORE.supabaseUrl || !STORE.supabaseKey) return {error:"Online ordering is not available right now. Please try again later."};
  const mode = $("input[name=mode]:checked").value;
  const payload = { ref: orderRef, mode, branch: $("#branch").value,
    name: $("#nm").value.trim(), phone: $("#ph").value.trim(),
    address: mode==="Delivery" ? $("#ad").value.trim() : "",
    lat: mode==="Delivery" && pin ? pin.lat : null, lng: mode==="Delivery" && pin ? pin.lng : null,
    order_date: $("#orderDate").value,
    time: $("#tm").value.trim() || "ASAP", payment: $("#pay").value, notes: $("#nt").value.trim(),
    channel, items: orderItems(cart) };
  const headers = {"Content-Type":"application/json", apikey: STORE.supabaseKey};
  if(!STORE.supabaseKey.startsWith("sb_")) headers.Authorization = "Bearer " + STORE.supabaseKey; // legacy anon JWT
  try{
    const r = await fetch(STORE.supabaseUrl.replace(/\/$/,"") + "/rest/v1/rpc/place_order",
      {method:"POST", headers, body: JSON.stringify({p: payload}), keepalive: true});
    const j = await r.json().catch(()=>({}));
    return r.ok && j && j.ok ? j : {error: (j && j.message) || "We couldn't save your order. Please try again."};
  }catch(e){ return {error: "We couldn't reach the ordering system. Check your connection and try again."}; }
}

async function placeOrder(){
  if(!validateOrder()) return;
  const button = $("#placeOrder"), err = $("#err");
  const payment = $("#pay").value;
  button.disabled = true;
  button.textContent = "Placing order…";
  err.textContent = "";
  try{
    const res = await saveOrder("website");
    if(res.error) throw new Error(res.error);
    const placedRef = orderRef;
    const placedItems = orderItems(cart), placedSubtotal = subtotal();
    cart = []; store.set("ak_cart", cart); renderCart();
    orderRef = newRef(); store.set("ak_ref", orderRef);
    const placedMode = $("input[name=mode]:checked").value;
    const chatData = {ref: placedRef, orderNo: res.order_no, mode: placedMode, branch: $("#branch").value,
      date: $("#orderDate").value, time: $("#tm").value, name: $("#nm").value.trim(), phone: $("#ph").value.trim(),
      address: placedMode === "Delivery" ? $("#ad").value.trim() : "", notes: $("#nt").value.trim(),
      pin: placedMode === "Delivery" && pin ? {lat: pin.lat, lng: pin.lng} : null,
      items: placedItems, subtotal: placedSubtotal, payment};
    if(/gcash/i.test(payment)){
      // keep the order details on this phone so the payment page can show the same order message
      store.set("ak_order_" + placedRef, chatData);
      window.location.href = `pay.html?ref=${encodeURIComponent(placedRef)}`;
      return;
    }
    setupChat(chatData);
    $("#doneRef").textContent = res.order_no ? "#" + res.order_no : placedRef;
    $("#doneHow").textContent = `Cash will be collected on ${placedMode === "Delivery" ? "delivery" : "pickup"}.`;
    document.querySelector(".d-body").hidden = true;
    $("#dFoot").hidden = true;
    $("#done").hidden = false;
  }catch(e){
    err.textContent = e.message || "We couldn't place your order. Please try again.";
  }finally{
    button.disabled = false;
    syncOrderNote();
  }
}
/* Messenger / Instagram buttons on the "Order placed" screen */
function chatMessage(d){
  const when = d.date ? new Date(d.date + "T00:00").toLocaleDateString("en-PH", {weekday:"short", month:"short", day:"numeric"}) : "";
  const delivery = d.mode === "Delivery";
  return [
    `Hi Arbab Kebab! 👋 I just placed an order.`,
    ``,
    `🧾 Order ${d.ref}${d.orderNo ? ` (#${d.orderNo})` : ""}`,
    `${delivery ? "🛵 Delivery" : `🏪 Pick-Up at ${d.branch || BRANCHES[0].name} branch`}${when ? ` · ${when}` : ""}${d.time ? ` · ${d.time}` : ""}`,
    ``,
    `👤 ${d.name}${d.phone ? ` · ${d.phone}` : ""}`,
    ...(delivery && d.address ? [`🏠 ${d.address}`] : []),
    ...(delivery && d.pin ? [`📍 Pinned location: https://www.google.com/maps/search/?api=1&query=${d.pin.lat},${d.pin.lng}`] : []),
    ``,
    `📦 Items:`,
    ...(d.items || []).map(i => `• ${i.qty}x ${i.name}${i.opts && i.opts.length ? ` (${i.opts.join(", ")})` : ""} — ${peso(i.qty * i.unit)}`),
    ``,
    `🍽️ Food total: ${peso(d.subtotal || 0)}`,
    ...(delivery ? [`🛵 Delivery fee: to be confirmed`] : []),
    `💵 Payment: ${d.payment}`,
    ...(d.notes ? [``, `📝 Note: ${d.notes}`] : [])
  ].join("\n");
}
function setupChat(d){
  const text = chatMessage(d);
  $("#chatMsg").textContent = text;
  const btn = $("#chatCopy");
  btn.textContent = "📋 Copy order summary"; btn.classList.remove("done");
  btn.onclick = async () => {
    try{ await navigator.clipboard.writeText(text); }
    catch(e){   // older browsers: select the text so the customer can copy it
      const r = document.createRange(); r.selectNodeContents($("#chatMsg"));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      try{ document.execCommand("copy"); }catch(err){}
    }
    btn.textContent = "✓ Copied! Now tap Send and paste"; btn.classList.add("done");
  };
  const copy = async () => { try{ await navigator.clipboard.writeText(text); }catch(e){} };
  const m = $("#chatMessenger"), ig = $("#chatInstagram");
  m.href = STORE.messenger || "https://m.me/ArbabKebabOfficial";
  m.onclick = copy;
  const handle = (STORE.instagram || "").replace(/^@/, "").trim();
  ig.hidden = !handle;
  if(handle){ ig.href = "https://ig.me/m/" + encodeURIComponent(handle); ig.onclick = copy; }
}
function resetDone(){
  orderRef = newRef(); store.set("ak_ref", orderRef);
  document.querySelector(".d-body").hidden = false; $("#dFoot").hidden = false; $("#done").hidden = true;
}
$("#placeOrder").onclick = placeOrder;
$("#doneNew").onclick = ()=>{ resetDone(); closeCart(); };
/* If they come back and add items after placing an order, start a fresh order. */
const _add = addToCart; addToCart = function(...a){ if(!$("#done").hidden) resetDone(); return _add.apply(this, a); };

let tt; function toast(t){ const el=$("#toast"); el.textContent=t; el.classList.add("show"); clearTimeout(tt); tt=setTimeout(()=>el.classList.remove("show"),1800); }
renderCart();
