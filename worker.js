const VER = "v9";

const SEED = {
  pelo: { title: "😈 Pelo", lines: [
    "{t} tu pura ka pura ullu ka pattha hai 🦉",
    "Abe {t}, tere jaisa nalayak maine aaj tak nahi dekha 😤",
    "{t} saale bakchod, dimaag ghar chhod aaya kya?",
    "Oye {t}, tu kamina hai kamina! 😂",
    "Chal be {t}, harami kahin ka 😏",
    "{t} tu toh chomu number 1 hai 🏆",
    "{t} Kutta kamina",
    "akhand chutiya {t}",
    "{t} bhosdi",
    "{t} bhosdu",
    "{t} namoone saale",
    "{t}, kya re bhikhmange",
    "{t} lodu lalit",
    "{t} gawar kahi ka",
    "{t} chutiya number 1",
    "{t} gandu kahin ka",
    "{t} baklol",
    "{t} mere l@ude ka baal",
    "{t} chomu",
    "{t} chaman chutiya",
    "{t} machchar ki jhat",
    "{t} kya re jhatu",
    "{t} lawde ki shakal ka",
    "{t} bokachoda",
    "{t} gandmara",
    "{t} gandwa",
    "{t} randwa",
    "{t} randibaz",
    "{t} hawsi darinda",    
    
  ]},
  wah: { title: "🌟 Wah", lines: [
    "{t} tu toh heera hai heera! 💎",
    "{t} wah kya baat hai",
    "{t} aaj tu full form mein hai, aag laga di! 🔥",
    "{t} legend hai legend 😎",
    "wah mere sher {t}",
    "arey mauj kar di {t} bhai",
  ]},
  fry: { title: "🔥 roast", lines: [
  "{t} Mera aashirvad muh me lele 🍌",
    "Wallah habibi, {t} tum chutiya hoti ",
    "Kam hai pani matke me, {t} ki g#nd mar dunga ek jatke me",
    "Beta {t} mera lu#d teri soch se bada hai",
    "8 prakar ke chutiye hote hai, {t} tum saare ho",
    " {t} Tuje kabhi vo ishara hi nhi mila jo samajdar ke liye kafi hota hai 😂",
    " {t} Kya aapki g#nd me keeda hai?",
    "Abe saale {t} kam bola kar, jyada jiyega",
    " {t} Jab tu andkosh me tha tab me pure hosh me tha 😏",
    "{t} Kam bola kar choti lulli",
    "Hello mental hospital 📞 , iss {t} pagal ko leke jao yhase",
    "Wah {t} chal ab isi bat pe muh me lele",
    "Bolne do {t} chutiya hai",
    "Mene pehle hi kaha tha ye {t} gandu hai ",
    "Na gand na chuchi {t} ki batein unchi unchi",
    "Abe oye chalte-firte dimaag ke dushman! {t}",
    "abe iss {t} bakl@nd ko chup krao koi",
  "{t} Teri personality ka trailer dekh liya, movie skip kar raha hoon.",
" {t} Tu group ka woh update hai jo koi install nahi karna chahta",
"{t} Teri baat sunke silence ki value samajh aati hai.",
"{t} Tujhe dekh ke lagta hai common sense luxury item hai.",
"{t} Tere decisions dekh ke coin toss bhi resign kar de. ",
"{t} itna dramatic hai ki serial wale notes lete hain 📝 ",
"{t} Bhai tu toh human version of unexpected error hai 💀",
"Abe {t} cartoon ke rejected character!",
"{t} Tujhe dekh ke lagta hai Bhagwan bhi experiment karte hain",
"{t} Tujhe dekh ke lagta hai common sense uncommon ho gaya hai.",
    
  ]},
  pranam: { title: "🙏 Pranam", lines: [
    "Raam Raam {t} 🙏",
    "Namaste {t}!",
    "Pranam maharaj, charan kahan hain?",
 " {t} ko mera koti-koti pranam.",
" {t} Aapki kripa bani rahe bss.",
"{t}Maharaj, aapka intezaar tha.",
"Mere charanon mein apka pranam 😆.",
"Pai lagu {t} darling 😘",
  ]},
  shayari: { title: "💌 Shayari", lines: [
    "socha tha padhai se naam roshan karenge, Ab result dekhkar gharwale hi rishta khatam karenge.",
"Aaina bhi ab sawaal karne laga hai, itna udaas kyun rehne laga hai?",
"Mere sapno ki bhi kya kahaani hai, Har baar neend khulti hai aur aukaat saamne aati hai.",
"Mohabbat ka zamaana gaya, Ab toh OTP bhi waqt pe nahi aata.",
"Kismat se ladne ka iraada tha, Kismat ne bola pehle apni shakal dekh.",
"Hum bhi kabhi topper banne chale the, syllabus dekha aur sapne badal liye.",
  ]},
  solly: { title: "🥺 Solly", lines: [
    "{t}, maaf kar de yaar, galti ho gayi... agli baar bhi hogi 🙏😅",
    "Sorry {t} 🥺",
    
  ]},
  muthivation: { title: "🚀 Muthivation", lines: [
  
  "Meri baat maanle bhai humari safalta ki sidi kisi behen ke l#nd ne chura li hai",
"Stay strong bhai, isse bhi bura time aayega",
"Mehnat itni khamoshi se kro ki failure shor Macha de",
"Tension na le bhai aaj dukh hai to kya hua kal gend bhi fategi", 
    
    
  ]},
  aura: { title: "😎 Aura", lines: [
    "{t} ki entry pe +10000 aura 😎🗿",
    "Picture abhi baaki hai {t}! 🎬",
    "{t}, hero banne ke liye pehle zero banna padta hai 💪",
  ]},
  truth: { title: "👀 Truth", lines: [
    "{t}, sach bata: sabse zyada kisko stalk karta hai? 👀",
    "{t}, aakhri jhoot kab bola tha aur kisse?",
    "{t}, kaunsa message bhej kar pachtaya hai?",
  ]},
  dare: { title: "💥 Dare", lines: [
    "{t}, apni crush ko messamge kar",
    "{t}, last screenshot bhej",
    "{t}, apna sabse embarrassing nickname bata 😂",
  ]},
};
const DESC = {
  pelo: "gaali 😈",
  wah: "tareef 🌟",
  fry: "roast 🔥",
  pranam: "namaste🙏",
  shayari: "shayari 💌",
  solly: "maafi 🥺",
  muthivation: "motivation 🚀",
  aura: " aura++ 😎",
  truth: "truth 👀",
  dare: "dare💥",
};

// ---------- PREMIUM PLANS (yahan se price/limits badal sakte ho) ----------
const PLANS = {
  personal: { label: "Personal", icon: "👤", scope: "u", stars: 49, cmds: 5, lines: 100 },
  group: { label: "Group", icon: "👥", scope: "g", stars: 99, cmds: 15, lines: 100 },
  promax: { label: "Pro Max", icon: "👑", scope: "g", stars: 129, cmds: 50, lines: 500, unl: true },
};
const NOREFUND = "❌ <b>Non-refundable:</b> payment ke baad kisi bhi halat/circumstance mein refund nahi milega.";
// in categories ko naam/reply ke bina bhi chala sakte hain; baaki sab ko reply ya naam chahiye
const NOTARGET = new Set(["muthivation", "shayari"]);
const BATCH = 10; // broadcast: har minute itne users ko promo jaata hai
const SG_DAILY = 5; // ek user din mein max itni suggestions
const CUSTOM_CMDS = new Set(["cadd", "cdel", "crm", "clist", "cshow"]);
const BAD = /(https?:\/\/|www\.|t\.me|tg:\/\/|@)/i;

const RESERVED = new Set(["start","help","id","please","wapas","optout","optin","sambandh","meter","premium","myplan","phelp","suggest","cancel","nopromo","yespromo","paysupport","terms","panel","add","del","list","cats","newcat","rmcat","alias","title","export","set","sync","grant","revoke","refund","promo","promosend","promostat","promostop","reseed","cadd","cdel","crm","clist","cshow"]);
const OWNER_CMDS = new Set(["panel","add","del","list","cats","newcat","rmcat","alias","title","export","set","sync","grant","revoke","refund","promo","promosend","promostat","promostop","reseed"]);
const MENU = [
  ["start", "👋 Bot ke baare mein"],
  ["premium", "💎 Premium — apni custom commands"],
  ["myplan", "📋 Mera plan (private chat)"],
  ["suggest", "💡 Nayi line suggest karo (private)"],
  ["sambandh", "💘 Sambandh % 🌚"],
  ["meter", "📊 Aaj ka meter"],
  ["please", "bhai muje rehne de 🤧🙏🏻"],
  ["wapas", "✅ Wapas tag kar sakte ho"],
  ["help", "❓ Saari commands"],
];

const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const pct = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 101; return h; };
const clean = (s) => s.trim().slice(0, 300);
const foot = (env) => (env.BOT_USERNAME ? `\n\n<i>via @${env.BOT_USERNAME}</i>` : "");
const mention = (u) => `<a href="tg://user?id=${u.id}">${esc(u.first_name || "Dost")}</a>`;
const fmtDate = (ms) => new Date(ms).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric" });
const price = (env, P) => (env.TEST_PRICE ? parseInt(env.TEST_PRICE) || P.stars : P.stars);
const lim = (P) => (P.unl ? "∞" : P.cmds);
const KB = (rows) => ({ inline_keyboard: rows });
const B = (text, data) => ({ text, callback_data: data });
const isOwner = (env, id) => !!env.OWNER_ID && String(id) === String(env.OWNER_ID);
// anonymous admin / channel ke naam se bheja gaya message
const anon = (m) => !!m.sender_chat || (m.from && m.from.id === 1087968824);
const tg = (env, method, body) =>
  fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
  });
const jget = (env, k) => env.KV.get(k, "json");
const jput = (env, k, v) => env.KV.put(k, JSON.stringify(v));
const setState = (env, uid, st) => env.KV.put("st:" + uid, JSON.stringify(st), { expirationTtl: 600 });
const getState = (env, uid) => jget(env, "st:" + uid);
const clearState = (env, uid) => env.KV.delete("st:" + uid);

// ---------- KV storage (cache 30s) ----------
const C = { cats: null, t: 0, banks: {} };
async function getCats(env) {
  if (C.cats && Date.now() - C.t < 30000) return C.cats;
  let c = await env.KV.get("cats", "json");
  if (!c) {
    c = { cats: {}, alias: {} };
    for (const [k, v] of Object.entries(SEED)) {
      c.cats[k] = { title: v.title };
      await env.KV.put("b:" + k, JSON.stringify(v.lines));
    }
    await env.KV.put("cats", JSON.stringify(c));
  }
  if (!c.alias) c.alias = {};
  C.cats = c; C.t = Date.now();
  return c;
}
async function saveCats(env, c) { await env.KV.put("cats", JSON.stringify(c)); C.cats = c; C.t = Date.now(); }
async function getLines(env, k, fresh) {
  const b = C.banks[k];
  if (!fresh && b && Date.now() - b.t < 30000) return b.l;
  const l = (await env.KV.get("b:" + k, "json")) || [];
  C.banks[k] = { l, t: Date.now() };
  return l;
}
async function saveLines(env, k, l) { await env.KV.put("b:" + k, JSON.stringify(l)); C.banks[k] = { l, t: Date.now() }; }

async function sync(env, c) {
  const d = (t) => (t.length < 3 ? t + " ✨" : t.slice(0, 200));
  const cmds = Object.keys(c.cats).map((k) => ({ command: k, description: d(c.cats[k].title || k) }));
  const menu = MENU.map(([command, description]) => ({ command, description }));
  return tg(env, "setMyCommands", { commands: [...cmds, ...menu].slice(0, 100) });
}

// ---------- line rendering (naam logic) ----------
const tidy = (s) => { s = s.replace(/ {2,}/g, " ").trim(); return s.charAt(0).toUpperCase() + s.slice(1); };
const renderLine = (line, t, viaReply) => {
  const body = esc(line).trim();
  if (!t) return tidy(body.replace(/\s*\{t\},?/g, ""));
  return body.includes("{t}") ? body.split("{t}").join(t) : viaReply ? body : `${t}, ${body}`;
};
const pickFor = (lines, t) => {
  if (!t) { const nt = lines.filter((l) => !l.includes("{t}")); if (nt.length >= 3) return pick(nt); }
  return pick(lines);
};

function target(m, args) {
  const r = m.reply_to_message;
  if (r && r.from && !r.from.is_bot && !r.forum_topic_created)
    return { id: r.from.id, key: String(r.from.id), html: mention(r.from), to: r.message_id, viaReply: true };
  const a = (args || "").split("\n")[0].trim().slice(0, 60);
  if (a) return { key: a.toLowerCase(), html: esc(a), to: m.message_id };
  return { key: String(m.from.id), html: null, to: m.message_id };
}

function parseDel(tail) {
  const idx = new Set();
  for (const tk of tail.split(/\s+/)) {
    const mm = tk.match(/^(\d+)(?:-(\d+))?$/);
    if (!mm) continue;
    const a = +mm[1], b = +(mm[2] || mm[1]);
    for (let i = a; i <= Math.min(b, a + 500); i++) idx.add(i);
  }
  return idx;
}

// ---------- premium ----------
async function getPrem(env, kind, id) {
  const r = await jget(env, `p:${kind}:${id}`);
  return r && r.exp > Date.now() ? r : null;
}
async function markPrem(env, uid, exp) {
  const cur = parseInt(await env.KV.get("pp:" + uid)) || 0;
  if (exp > cur) await env.KV.put("pp:" + uid, String(exp));
}
async function addOwnerGroup(env, uid, gid) {
  const ids = (await jget(env, `pg:${uid}`)) || [];
  if (!ids.map(String).includes(String(gid))) { ids.push(String(gid)); await jput(env, `pg:${uid}`, ids.slice(-20)); }
}
async function isAdmin(env, chatId, userId) {
  const r = await (await tg(env, "getChatMember", { chat_id: chatId, user_id: userId })).json();
  const st = r.result && r.result.status;
  return st === "creator" || st === "administrator";
}
const isOwnerOf = (rec, uid) => !!rec && String(rec.owner) === String(uid);
const plansFor = (kind, rec) => (rec ? (rec.plan === "group" ? ["promax"] : []) : kind === "u" ? ["personal"] : ["group", "promax"]);

async function invoice(env, kind, id, plan) {
  const P = PLANS[plan];
  const r = await (await tg(env, "createInvoiceLink", {
    title: `Baklol ${P.label}`.slice(0, 32),
    description: `Baklol Bot ${P.label} premium: apni custom commands. 30 din, auto-renew. Non-refundable.`,
    payload: `${kind}:${id}:${plan}`,
    currency: "XTR",
    prices: [{ label: `${P.label} (30 din)`, amount: price(env, P) }],
    subscription_period: 2592000,
  })).json();
  return r.ok ? r.result : null;
}

const planText = (env) =>
  Object.values(PLANS).map((P) =>
    `${P.icon} <b>${P.label} — ${price(env, P)}⭐/month</b>\n` +
    `${P.unl ? "Unlimited commands (fair use)" : P.cmds + " commands"} • ${P.lines} lines/command • ` +
    `${P.scope === "u" ? "sirf tu use kar payega (kisi bhi group mein)" : "group ke sab log use karenge"}`
  ).join("\n\n");

// premium commands ki poori explanation
const premGuide = () =>
  `<b>🛠 Custom commands kaise banaye</b>\n\n` +
  `1️⃣ <b>/cadd naam</b>\nNaya command banata hai ya usme lines jodta hai. Command ke naam ke neeche naye line mein jitni lines chahiye likho (ek line = ek reply). {t} ki jagah tagged bande ka naam aata hai.\n<code>/cadd bakwas\n{t} aaj bohot udta hai\n{t} chai pila de yaar</code>\n\n` +
  `2️⃣ <b>/clist</b>\nTere saare custom commands aur har ek mein kitni lines hain.\n\n` +
  `3️⃣ <b>/cshow naam</b>\nUs command ki saari lines number ke saath dikhata hai (/cshow naam 2 = agla page).\n\n` +
  `4️⃣ <b>/cdel naam 3 5-8</b>\nLine number 3 aur 5 se 8 tak hata deta hai (number /cshow se dekh).\n\n` +
  `5️⃣ <b>/crm naam</b>\nPoora command hata deta hai.\n\n` +
  `6️⃣ <b>/myplan</b>\nBot ke private chat mein apna plan, expiry aur commands ka use dekho.\n\n` +
  `7️⃣ <b>/premium</b>\nStatus dekho ya upgrade karo.\n\n` +
  `<b>▶️ Command chalana</b>\n/naam (kisi ke msg pe reply karke), /naam Rahul ya sirf /naam.\n\n` +
  `<b>📋 Rules</b>\n• Naam a-z, 0-9, _ (2-20 akshar), bot ke commands se alag\n• Links aur @username allowed nahi\n• Maa-behen/jaati/dharm/sexual/spam lines = premium band, refund nahi\n• Manage kahan karna hai: Personal = bot ke private chat mein, Group = us group mein`;

// payment/grant ke baad buyer ko jaane wali poori info
function planInfo(P, kind, exp) {
  return (
    `🎉 <b>${P.icon} ${P.label} Premium on!</b>\n` +
    `📅 ${fmtDate(exp)} tak • auto-renew • non-refundable\n\n` +
    `<b>✨ Tujhe kya mila</b>\n` +
    `• ${P.unl ? `Unlimited custom commands (fair use, max ${P.cmds})` : `${P.cmds} custom commands`}\n` +
    `• Har command mein ${P.lines} lines tak\n` +
    `• ${P.scope === "u" ? "Sirf tu inhe chala sakta hai (kisi bhi group mein)" : "Us group ke sab log inhe chala sakte hain"}\n` +
    `• Sponsored promo messages band\n` +
    (P.scope === "g" ? `• Tu Telegram admin/owner nahi bana, sirf bot ke custom commands control karta hai (lines sirf tu add kar sakta hai, group admins hata sakte hain)\n` : "") +
    `\n` + premGuide()
  );
}

async function welcome(env, kind, id, plan, exp, payer, who) {
  const P = PLANS[plan];
  const info = planInfo(P, kind, exp);
  const dm = await (await tg(env, "sendMessage", { chat_id: payer, parse_mode: "HTML", text: info })).json();
  if (kind === "g") {
    await tg(env, "sendMessage", {
      chat_id: id, parse_mode: "HTML",
      text: `🎉 <b>${P.icon} ${P.label} Premium</b> is group mein on ho gaya (${fmtDate(exp)} tak)!\n${who} ab is group ke custom commands control karega. Commands dekhne ke liye: /clist` +
        (dm.ok ? "\n(Poori details unke DM mein bhej di gayi hain.)" : ""),
    });
    if (!dm.ok) await tg(env, "sendMessage", { chat_id: id, parse_mode: "HTML", text: info });
  }
  return !!dm.ok;
}

async function precheck(q, env) {
  const [kind, id, plan] = String(q.invoice_payload || "").split(":");
  const P = PLANS[plan];
  let ok = q.currency === "XTR" && P && P.scope === kind && /^-?\d+$/.test(id || "");
  let msg = "Plan invalid hai, /premium se dobara try kar.";
  if (ok && kind === "u" && String(q.from.id) !== id) { ok = false; msg = "Ye personal plan kisi aur ke liye bana tha. Apne chat mein /premium bhej."; }
  if (ok && kind === "g") {
    const rec = await getPrem(env, "g", id);
    if (rec && !isOwnerOf(rec, q.from.id)) { ok = false; msg = "Is group mein premium pehle se kisi aur ke naam hai."; }
  }
  return tg(env, "answerPreCheckoutQuery", {
    pre_checkout_query_id: q.id, ok: !!ok, ...(ok ? {} : { error_message: msg }),
  });
}

async function paid(m, env) {
  const sp = m.successful_payment;
  const [kind, id, plan] = String(sp.invoice_payload || "").split(":");
  const P = PLANS[plan];
  if (!P || P.scope !== kind || !/^-?\d+$/.test(id || "")) return;
  const exp = sp.subscription_expiration_date ? sp.subscription_expiration_date * 1000 : Date.now() + 30 * 864e5;
  await jput(env, `p:${kind}:${id}`, { plan, exp, owner: m.from.id, cid: sp.telegram_payment_charge_id });
  await markPrem(env, m.from.id, exp);
  if (kind === "g") await addOwnerGroup(env, m.from.id, id);
  const renew = sp.is_recurring && !sp.is_first_recurring;

  if (renew) await tg(env, "sendMessage", { chat_id: m.from.id, parse_mode: "HTML", text: `🔄 ${P.label} renew ho gaya — ${fmtDate(exp)} tak.` });
  else await welcome(env, kind, id, plan, exp, m.from.id, mention(m.from));

  if (env.OWNER_ID)
    await tg(env, "sendMessage", {
      chat_id: env.OWNER_ID, parse_mode: "HTML",
      text: `💰 ${P.label} ${renew ? "renew" : "new"} • ${sp.total_amount}⭐ • user ${m.from.id}${m.from.username ? " @" + esc(m.from.username) : ""} • ${kind}:${id}\ncharge: <code>${esc(sp.telegram_payment_charge_id)}</code>`,
    });
}

async function regUser(env, id) {
  const k = "usr:" + id;
  if ((await env.KV.get(k)) === null) await env.KV.put(k, "1");
}

async function findCustom(env, m, cmd) {
  if (cmd.length > 20) return null;
  if (m.chat.type !== "private" && (await getPrem(env, "g", m.chat.id))) {
    const d = await jget(env, `c:g:${m.chat.id}`);
    if (d && d.cmds && has(d.cmds, cmd) && d.cmds[cmd].length) return d.cmds[cmd];
  }
  if (!anon(m) && (await getPrem(env, "u", m.from.id))) {
    const d = await jget(env, `c:u:${m.from.id}`);
    if (d && d.cmds && has(d.cmds, cmd) && d.cmds[cmd].length) return d.cmds[cmd];
  }
  return null;
}

async function custom(cmd, args, m, env, say) {
  const priv = m.chat.type === "private";
  const kind = priv ? "u" : "g", id = priv ? m.from.id : m.chat.id;
  const rec = await getPrem(env, kind, id);
  if (!rec) return say(priv ? "💎 Personal premium nahi hai. /premium dekh." : "💎 Is group mein premium nahi hai. /premium bhejke koi bhi member le sakta hai.");
  if (kind === "g") {
    let ctrl = isOwnerOf(rec, m.from.id);
    const adm = !ctrl && (anon(m) || (await isAdmin(env, m.chat.id, m.from.id)));
    if (!ctrl && rec.granted && adm) ctrl = true; // owner ne khud diya hua group: admins manage kar sakte hain
    if (!ctrl) {
      if (cmd === "cadd")
        return say(anon(m)
          ? "🕶️ Anonymous mode mein bot pehchaan nahi paata ki tu kaun hai. Admin settings mein 'Remain Anonymous' off karke dobara bhej."
          : "🔒 Lines sirf premium khareedne wala add kar sakta hai.");
      if (!adm) return say("🔒 Sirf premium khareedne wala ya group admin.");
    }
  }
  const P = PLANS[rec.plan];
  const key = `c:${kind}:${id}`;
  const data = (await jget(env, key)) || { cmds: {} };
  if (!data.cmds) data.cmds = {};
  const c = await getCats(env);

  const [first, ...rest] = args.split("\n");
  const parts = first.trim().split(/\s+/).filter(Boolean);
  const name = (parts[0] || "").toLowerCase().replace(/^\//, "");
  const tail = parts.slice(1).join(" ");
  const limit = P.unl ? `${P.cmds} (fair use)` : String(P.cmds);

  if (cmd === "clist") {
    const rows = Object.keys(data.cmds).map((k) => `/${k} — ${data.cmds[k].length} lines`);
    return say(`💎 <b>${P.label}</b> — ${fmtDate(rec.exp)} tak\nCommands: ${rows.length}/${limit}\n\n${rows.join("\n") || "Abhi koi nahi. /cadd naam se bana."}`);
  }

  if (cmd === "cadd") {
    if (!/^[a-z0-9_]{2,20}$/.test(name) || RESERVED.has(name) || has(c.cats, name) || has(c.alias, name))
      return say("Naam galat ya reserved hai (a-z, 0-9, _ ; 2-20 chars). Format:\n<code>/cadd naam\nline 1 {t}\nline 2 {t}</code>");
    const isNew = !has(data.cmds, name);
    if (isNew && Object.keys(data.cmds).length >= P.cmds)
      return say(`❌ Command limit full (${limit}). /crm se purani hatao${P.unl ? "" : " ya upgrade kar"}.`);
    const cur = data.cmds[name] || [];
    const have = new Set(cur);
    const add = [];
    let bad = 0;
    for (const l of [tail, ...rest].map(clean).filter(Boolean)) {
      if (BAD.test(l)) { bad++; continue; }
      if (!have.has(l) && cur.length + add.length < P.lines) { have.add(l); add.push(l); }
    }
    if (!add.length)
      return say(bad ? "❌ Links aur @username allowed nahi hain." : `Koi nayi line nahi mili (ya ${P.lines} lines ki limit full). Format:\n<code>/cadd naam\nline 1 {t}\nline 2 {t}</code>`);
    data.cmds[name] = [...cur, ...add];
    await jput(env, key, data);
    return say(`✅ /${name} mein ${add.length} line add. Total: ${data.cmds[name].length}/${P.lines}${bad ? `\n⚠️ ${bad} line link/@ ki wajah se skip hui` : ""}`);
  }

  if (!has(data.cmds, name)) return say("Ye command nahi mila. /clist dekh.");

  if (cmd === "crm") {
    delete data.cmds[name];
    await jput(env, key, data);
    return say(`✅ /${name} hata diya.`);
  }

  if (cmd === "cdel") {
    const lines = data.cmds[name];
    const idx = parseDel(tail);
    const kept = lines.filter((_, i) => !idx.has(i + 1));
    if (kept.length === lines.length) return say("Koi line match nahi hui. Example: /cdel naam 3 5-8");
    data.cmds[name] = kept;
    await jput(env, key, data);
    return say(`✅ ${lines.length - kept.length} line hatayi. Bacha: ${kept.length}`);
  }

  if (cmd === "cshow") {
    const lines = data.cmds[name];
    const page = Math.max(1, parseInt(tail) || 1), per = 20;
    const slice = lines.slice((page - 1) * per, page * per);
    if (!slice.length) return say("Is page par kuch nahi.");
    const body = slice.map((l, i) => `${(page - 1) * per + i + 1}. ${esc(l.slice(0, 120))}`).join("\n");
    return say(`<b>/${name}</b> — page ${page}/${Math.ceil(lines.length / per)}\n${body}`);
  }
}

// ---------- promo broadcast ----------
const promoBody = (d, chat) => ({
  chat_id: chat, parse_mode: "HTML", link_preview_options: { is_disabled: true },
  text: `📢 <i>Sponsored</i>\n\n${d.text}\n\n<i>Promo band karne ke liye /nopromo • Premium users ko promo nahi aate</i>`.slice(0, 4000),
  ...(d.btn ? { reply_markup: { inline_keyboard: [[{ text: d.btn.text, url: d.btn.url }]] } } : {}),
});

async function bcastStep(env) {
  const bc = await jget(env, "bc");
  if (!bc || bc.status !== "running") return;
  const L = await env.KV.list({ prefix: "usr:", limit: BATCH, ...(bc.cursor ? { cursor: bc.cursor } : {}) });
  for (const k of L.keys) {
    const uid = k.name.slice(4);
    if (k.metadata && k.metadata.np) { bc.skip++; continue; }
    const pp = parseInt(await env.KV.get("pp:" + uid)) || 0;
    if (pp > Date.now()) { bc.skip++; continue; }
    const j = await (await tg(env, "sendMessage", promoBody(bc, uid))).json();
    if (j.ok) bc.sent++;
    else { bc.fail++; if (j.error_code === 403) await env.KV.delete(k.name); }
  }
  bc.cursor = L.list_complete ? null : L.cursor;
  if (L.list_complete) { bc.status = "done"; bc.ended = Date.now(); }
  await jput(env, "bc", bc);
}

// ---------- owner commands ----------
async function admin(cmd, args, env, say) {
  const c = await getCats(env);
  const [first, ...rest] = args.split("\n");
  const parts = first.trim().split(/\s+/).filter(Boolean);
  const name = (parts[0] || "").toLowerCase();
  const tail = parts.slice(1).join(" ");
  const okName = (n) => /^[a-z0-9_]{2,32}$/.test(n) && !RESERVED.has(n);

  if (cmd === "reseed") {
    if (args.trim().toLowerCase() !== "yes")
      return say("⚠️ <b>/reseed yes</b> likhoge toh 10 default categories ki saari lines bank.js wali lines se REPLACE ho jaayengi (/add se ya suggestion se jodi hui lines bhi udengi). Tumhari banayi nayi categories, alias aur premium custom commands safe rahenge.\n\nPakka ho toh: <code>/reseed yes</code>");
    for (const [k, v] of Object.entries(SEED)) {
      c.cats[k] = { ...(c.cats[k] || {}), title: v.title };
      await saveLines(env, k, v.lines);
    }
    await saveCats(env, c);
    const r = await sync(env, c);
    return say(`✅ Reseed ho gaya (${Object.keys(SEED).length} categories).` + (r.ok ? " Menu bhi update." : " Menu update fail, /sync try kar."));
  }

  if (cmd === "sync") {
    const r = await sync(env, c);
    return say(r.ok ? "✅ Command menu update ho gaya." : "❌ Menu update fail: " + r.status);
  }

  if (cmd === "grant") {
    const [kind, id, plan, days, own] = parts;
    const P = PLANS[plan];
    if (!["u", "g"].includes(kind) || !/^-?\d+$/.test(id || "") || !P || P.scope !== kind)
      return say("Format:\n/grant u 12345 personal 30\n/grant g -100123 group 30 [owner_id]\nPlans: personal | group | promax");
    const d = Math.min(Math.max(parseInt(days) || 30, 1), 365);
    const exp = Date.now() + d * 864e5;
    const owner = kind === "u" ? id : own || env.OWNER_ID;
    await jput(env, `p:${kind}:${id}`, { plan, exp, owner, granted: true });
    await markPrem(env, owner, exp);
    if (kind === "g") await addOwnerGroup(env, owner, id);
    const dmOk = await welcome(env, kind, id, plan, exp, owner, `<a href="tg://user?id=${owner}">controller</a>`);
    return say(`✅ ${kind}:${id} ko ${P.label} mila, ${d} din (${fmtDate(exp)} tak).${dmOk ? "\n📨 Info DM mein bhej di." : "\n⚠️ Info DM nahi ja payi (us user ne bot ko /start nahi kiya)."}`);
  }

  if (cmd === "revoke") {
    const [kind, id] = parts;
    if (!["u", "g"].includes(kind) || !/^-?\d+$/.test(id || "")) return say("Format: /revoke u 12345 ya /revoke g -100123");
    await env.KV.delete(`p:${kind}:${id}`);
    if (kind === "u") await env.KV.delete("pp:" + id);
    return say("✅ Premium hata diya (commands data safe hai, wapas dene par chalu ho jayega).");
  }

  if (cmd === "refund") {
    const [uid, cid] = parts;
    if (!/^\d+$/.test(uid || "") || !cid) return say("Format: /refund <user_id> <charge_id>\n(charge_id payment alert mein milta hai)");
    const r = await (await tg(env, "refundStarPayment", { user_id: +uid, telegram_payment_charge_id: cid })).json();
    return say(r.ok ? "✅ Refund ho gaya. Premium hatana ho toh /revoke." : "❌ " + esc(r.description || "fail"));
  }

  if (cmd === "promo") {
    if (!args.trim()) return say("Format:\n/promo\nTera message (HTML chalega: &lt;b&gt;, &lt;a href&gt;)\nBTN: Button text | https://link\n\nPehle preview aayega, phir /promosend.");
    const text = [];
    let btn = null;
    for (const l of args.split("\n")) {
      const mm = l.match(/^btn:\s*(.+?)\s*\|\s*(https?:\/\/\S+)\s*$/i);
      if (mm) btn = { text: mm[1].slice(0, 40), url: mm[2] }; else text.push(l);
    }
    const t = text.join("\n").trim().slice(0, 3000);
    if (!t) return say("Message khaali hai.");
    const d = { text: t, btn };
    const r = await (await tg(env, "sendMessage", promoBody(d, env.OWNER_ID))).json();
    if (!r.ok) return say("❌ Preview fail (HTML galat?): " + esc(r.description || ""));
    await jput(env, "bd", d);
    return say("👆 Ye preview hai. Theek ho toh Send dabao (ya /promosend), warna dobara draft bhejo.");
  }

  if (cmd === "promosend") {
    const d = await jget(env, "bd");
    if (!d) return say("Pehle promo draft bana.");
    const cur = await jget(env, "bc");
    if (cur && cur.status === "running") return say("Ek broadcast chal raha hai. Status/Stop dekh.");
    await jput(env, "bc", { ...d, status: "running", cursor: null, sent: 0, fail: 0, skip: 0, started: Date.now() });
    return say(`🚀 Broadcast shuru. Har minute ~${BATCH} users ko jaata hai.`);
  }

  if (cmd === "promostat") {
    const bc = await jget(env, "bc");
    if (!bc) return say("Koi broadcast nahi hua abhi tak.");
    return say(`📢 Status: <b>${bc.status}</b>\nSent: ${bc.sent} • Skipped (premium/nopromo): ${bc.skip} • Failed: ${bc.fail}`);
  }

  if (cmd === "promostop") {
    const bc = await jget(env, "bc");
    if (!bc || bc.status !== "running") return say("Koi broadcast chal nahi raha.");
    bc.status = "stopped";
    await jput(env, "bc", bc);
    return say("⏹️ Broadcast roka.");
  }

  if (cmd === "cats") {
    const rows = [];
    for (const k of Object.keys(c.cats)) {
      const l = await getLines(env, k);
      const al = Object.keys(c.alias).filter((a) => c.alias[a] === k).map((a) => "/" + a).join(" ");
      rows.push(`/${k} — ${esc(c.cats[k].title)} — ${l.length} lines${al ? " — " + al : ""}`);
    }
    return say(rows.join("\n") || "Koi category nahi. /newcat se bana.");
  }

  if (cmd === "newcat") {
    if (!okName(name) || has(c.cats, name) || has(c.alias, name))
      return say("Naam galat ya pehle se hai. Format: naam Title (naam: a-z, 0-9, _)");
    c.cats[name] = { title: tail || name };
    await saveLines(env, name, []);
    await saveCats(env, c);
    await sync(env, c);
    return say(`✅ /${name} ban gaya. Ab uske andar lines add kar.`);
  }

  if (cmd === "alias") {
    const target = tail.toLowerCase();
    if (!okName(name) || has(c.cats, name)) return say("Alias galat hai ya category ke naam se takra raha hai.");
    if (!target) { delete c.alias[name]; await saveCats(env, c); return say("✅ Alias hata diya."); }
    if (!has(c.cats, target)) return say("Target category nahi mili.");
    c.alias[name] = target;
    await saveCats(env, c);
    return say(`✅ /${name} ab /${target} jaisa chalega.`);
  }

  if (!has(c.cats, name)) return say("Category nahi mili. /cats dekh.");
  const lines = await getLines(env, name, true);
  const inputLines = () => [tail, ...rest].map(clean).filter(Boolean);

  if (cmd === "add") {
    const have = new Set(lines);
    const add = [];
    for (const l of inputLines()) if (!have.has(l)) { have.add(l); add.push(l); }
    if (!add.length) return say("Koi nayi line nahi mili (ya sab pehle se hain).");
    const all = [...lines, ...add].slice(0, 3000);
    await saveLines(env, name, all);
    return say(`✅ ${add.length} line add. /${name} mein total: ${all.length}`);
  }

  if (cmd === "set") {
    const l = [...new Set(inputLines())].slice(0, 3000);
    if (!l.length) return say("Lines nahi mili. Format:\n/set pelo\nline 1\nline 2");
    await saveLines(env, name, l);
    return say(`✅ /${name} ka bank replace hua. Total: ${l.length}`);
  }

  if (cmd === "del") {
    const idx = parseDel(tail);
    const kept = lines.filter((_, i) => !idx.has(i + 1));
    if (kept.length === lines.length) return say("Koi line match nahi hui. Example: /del pelo 3 5-8");
    await saveLines(env, name, kept);
    return say(`✅ ${lines.length - kept.length} line hatayi. Bacha: ${kept.length}`);
  }

  if (cmd === "list") {
    const page = Math.max(1, parseInt(tail) || 1), per = 20;
    const slice = lines.slice((page - 1) * per, page * per);
    if (!slice.length) return say("Is page par kuch nahi.");
    const body = slice.map((l, i) => `${(page - 1) * per + i + 1}. ${esc(l.slice(0, 120))}`).join("\n");
    return say(`<b>/${name}</b> — page ${page}/${Math.ceil(lines.length / per)}\n${body}`);
  }

  if (cmd === "export") {
    if (!lines.length) return say("Bank khaali hai.");
    let out = "", n = 0;
    for (const l of lines) { if (out.length + l.length > 3300) break; out += l + "\n"; n++; }
    return say(`<b>/${name}</b> (${n}/${lines.length} lines)\n\n${esc(out)}`);
  }

  if (cmd === "title") {
    if (!tail) return say("Title khaali hai.");
    c.cats[name].title = tail.slice(0, 40);
    await saveCats(env, c);
    await sync(env, c);
    return say("✅ Title badal diya.");
  }

  if (cmd === "rmcat") {
    if (tail.toLowerCase() !== "haan") return say(`Pakka? Ye bhej: /rmcat ${name} haan`);
    delete c.cats[name];
    for (const a of Object.keys(c.alias)) if (c.alias[a] === name) delete c.alias[a];
    await env.KV.delete("b:" + name);
    delete C.banks[name];
    await saveCats(env, c);
    await sync(env, c);
    return say(`✅ /${name} delete ho gaya.`);
  }
}

// ---------- suggestions (/suggest) ----------
function sgCard(sid, rec) {
  return {
    text: `💡 <b>Nayi suggestion</b>\nFrom: ${esc(rec.name || "user")}${rec.un ? " @" + esc(rec.un) : ""} (<code>${rec.uid}</code>)\n\n${esc(rec.text)}`,
    rows: [[B("✏️ Edit", "sge:" + sid), B("➕ Add", "sga:" + sid)], [B("🗑 Reject", "sgx:" + sid)]],
  };
}

async function doSuggest(env, from, text, reply) {
  if (!env.OWNER_ID) return reply("⚠️ Abhi suggestions on nahi hain.");
  const day = new Date().toISOString().slice(0, 10);
  const nk = `sgn:${from.id}:${day}`;
  const n = parseInt(await env.KV.get(nk)) || 0;
  if (n >= SG_DAILY) return reply(`Aaj ki limit (${SG_DAILY} suggestions) poori ho gayi. Kal phir try kar 🙏`);
  const lines = String(text).split("\n").map(clean).filter(Boolean).slice(0, 5);
  if (!lines.length) return reply("Line khaali hai. Dobara bhej.");
  if (lines.some((l) => BAD.test(l))) return reply("❌ Links aur @username allowed nahi hain. Dobara bhej.");
  const sid = Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
  const rec = { text: lines.join("\n"), uid: from.id, name: from.first_name || "", un: from.username || "" };
  await env.KV.put("sg:" + sid, JSON.stringify(rec), { expirationTtl: 30 * 86400 });
  await env.KV.put(nk, String(n + 1), { expirationTtl: 86400 });
  const card = sgCard(sid, rec);
  const r = await (await tg(env, "sendMessage", { chat_id: env.OWNER_ID, parse_mode: "HTML", text: card.text, reply_markup: KB(card.rows) })).json();
  if (!r.ok) return reply("⚠️ Suggestion abhi pahunch nahi paayi, thodi der baad try kar.");
  return reply("✅ Suggestion bhej di! Owner approve karega toh bank mein add ho jayegi. Thanks 🙏");
}

// ---------- owner panel (buttons) ----------
const MAIN = {
  text: "🛠 <b>Admin Panel</b>\nSab kuch buttons se kar sakte ho. (Purane text commands bhi chalte hain.)",
  rows: [
    [B("📚 Categories", "pn:c"), B("➕ New category", "pn:nc")],
    [B("💎 Premium", "pn:pm"), B("📢 Promo", "pn:pr")],
    [B("🔄 Sync menu", "pn:sy")],
  ],
};

async function catsMenu(env) {
  const c = await getCats(env);
  const names = Object.keys(c.cats);
  const rows = [];
  for (let i = 0; i < names.length; i += 2)
    rows.push(names.slice(i, i + 2).map((k) => B(String(c.cats[k].title || k).slice(0, 20), "ct:" + k)));
  rows.push([B("⬅️ Back", "pn:m")]);
  return { text: `📚 <b>Categories</b> (${names.length})\nCategory chun:`, rows };
}

async function catMenu(env, k) {
  const c = await getCats(env);
  if (!has(c.cats, k)) return { text: "Category nahi mili.", rows: [[B("⬅️ Back", "pn:c")]] };
  const l = await getLines(env, k, true);
  const al = Object.keys(c.alias).filter((a) => c.alias[a] === k).map((a) => "/" + a).join(" ");
  return {
    text: `📚 <b>/${k}</b> — ${esc(c.cats[k].title)}\n${l.length} lines${al ? " • alias: " + al : ""}`,
    rows: [
      [B("➕ Add lines", "ad:" + k), B("📄 Lines / Delete", `bl:${k}:1`)],
      [B("📤 Export", "ex:" + k), B("✏️ Title", "ti:" + k)],
      [B("🔗 Alias", "al:" + k), B("🗑 Remove category", "rc:" + k)],
      [B("⬅️ Back", "pn:c")],
    ],
  };
}

async function linesView(env, k, page) {
  const lines = await getLines(env, k, true);
  if (!lines.length) return { text: `📄 <b>/${k}</b>: abhi koi line nahi.`, rows: [[B("⬅️ Back", "ct:" + k)]] };
  const per = 10, pages = Math.max(1, Math.ceil(lines.length / per));
  page = Math.min(Math.max(1, page), pages);
  const start = (page - 1) * per;
  const slice = lines.slice(start, start + per);
  const text = `📄 <b>/${k}</b> — page ${page}/${pages} (${lines.length} lines)\nNumber wala 🗑 dabao = wo line delete.\n\n` +
    slice.map((l, i) => `${start + i + 1}. ${esc(l.slice(0, 80))}`).join("\n");
  const nums = slice.map((_, i) => B(`🗑 ${start + i + 1}`, `bd:${k}:${start + i + 1}:${page}`));
  const rows = [];
  for (let i = 0; i < nums.length; i += 5) rows.push(nums.slice(i, i + 5));
  const nav = [];
  if (page > 1) nav.push(B("◀️", `bl:${k}:${page - 1}`));
  if (page < pages) nav.push(B("▶️", `bl:${k}:${page + 1}`));
  if (nav.length) rows.push(nav);
  rows.push([B("⬅️ Back", "ct:" + k)]);
  return { text, rows };
}

async function ownerCb(q, env) {
  const ans = (text, alert) => tg(env, "answerCallbackQuery", { callback_query_id: q.id, ...(text ? { text, show_alert: !!alert } : {}) });
  if (!isOwner(env, q.from.id)) return ans("🔒 Sirf owner.", true);
  if (!q.message) return ans();
  const [k, a, b] = String(q.data || "").split(":");
  const uid = q.from.id;
  const chat = q.message.chat.id, mid = q.message.message_id;
  const edit = (text, rows) => tg(env, "editMessageText", {
    chat_id: chat, message_id: mid, text: String(text).slice(0, 4000), parse_mode: "HTML",
    link_preview_options: { is_disabled: true }, reply_markup: KB(rows || []),
  });
  const sendNew = (text, rows) => tg(env, "sendMessage", {
    chat_id: chat, text: String(text).slice(0, 4000), parse_mode: "HTML", link_preview_options: { is_disabled: true },
    ...(rows ? { reply_markup: KB(rows) } : {}),
  });
  const run = async (cmd, args) => { const out = []; await admin(cmd, args, env, (t) => { out.push(t); }); return out.join("\n"); };
  await ans();
  await clearState(env, uid);

  switch (k) {
    // ----- suggestions -----
    case "sga": {
      const rec = await jget(env, "sg:" + a);
      if (!rec) return edit("⌛ Ye suggestion ab available nahi hai.");
      const c = await getCats(env);
      const names = Object.keys(c.cats);
      const rows = [];
      for (let i = 0; i < names.length; i += 2)
        rows.push(names.slice(i, i + 2).map((n) => B(String(c.cats[n].title || n).slice(0, 20), `sgc:${a}:${n}`)));
      rows.push([B("⬅️ Back", "sgb:" + a)]);
      return edit(sgCard(a, rec).text + "\n\n📚 <b>Kis category mein add karu?</b>", rows);
    }
    case "sgb": {
      const rec = await jget(env, "sg:" + a);
      if (!rec) return edit("⌛ Ye suggestion ab available nahi hai.");
      const card = sgCard(a, rec);
      return edit(card.text, card.rows);
    }
    case "sgc": {
      const rec = await jget(env, "sg:" + a);
      if (!rec) return edit("⌛ Ye suggestion ab available nahi hai.");
      const c = await getCats(env);
      if (!has(c.cats, b)) return edit("Category nahi mili.", [[B("⬅️ Back", "sgb:" + a)]]);
      const lines = await getLines(env, b, true);
      const have = new Set(lines);
      const add = [];
      for (const l of rec.text.split("\n").map(clean).filter(Boolean)) if (!have.has(l)) { have.add(l); add.push(l); }
      if (add.length) await saveLines(env, b, [...lines, ...add].slice(0, 3000));
      await env.KV.delete("sg:" + a);
      if (add.length && rec.uid)
        await tg(env, "sendMessage", { chat_id: rec.uid, parse_mode: "HTML", text: `🎉 Teri suggestion <b>/${b}</b> mein add ho gayi! Thanks 🙏` });
      return edit(`✅ ${add.length ? add.length + " line add ho gayi" : "Ye line pehle se thi"} → <b>/${b}</b> (total ${lines.length + add.length})\n\n${esc(rec.text)}`, [[B("🛠 Panel", "pn:m")]]);
    }
    case "sge": {
      const rec = await jget(env, "sg:" + a);
      if (!rec) return edit("⌛ Ye suggestion ab available nahi hai.");
      await setState(env, uid, { a: "sgedit", sid: a });
      return sendNew(`✏️ <b>Edit</b>\nNeeche wali line copy karke edit kar, phir mujhe bhej:\n\n<code>${esc(rec.text)}</code>\n\nCancel: /cancel`);
    }
    case "sgx": {
      const rec = await jget(env, "sg:" + a);
      await env.KV.delete("sg:" + a);
      return edit("🗑 Reject kar di." + (rec ? "\n\n" + esc(rec.text) : ""));
    }

    // ----- panel navigation -----
    case "pn": {
      if (a === "m") return edit(MAIN.text, MAIN.rows);
      if (a === "c") { const v = await catsMenu(env); return edit(v.text, v.rows); }
      if (a === "nc") {
        await setState(env, uid, { a: "nc" });
        return edit("➕ <b>Nayi category</b>\nEk message bhej: <code>naam Title</code>\nExample: <code>jugaad 🛠 Jugaad</code>\n(naam: a-z, 0-9, _)", [[B("❌ Cancel", "pn:m")]]);
      }
      if (a === "sy") return edit(await run("sync", ""), [[B("⬅️ Back", "pn:m")]]);
      if (a === "pm")
        return edit("💎 <b>Premium</b>\nKya karna hai?", [
          [B("🎁 Personal do", "gp:personal"), B("🎁 Group do", "gp:group")],
          [B("🎁 Pro Max do", "gp:promax"), B("🚫 Revoke", "rv:x")],
          [B("💸 Refund", "rf:x")],
          [B("⬅️ Back", "pn:m")],
        ]);
      if (a === "pr")
        return edit("📢 <b>Promo</b>\nPehle draft banao (preview aayega), phir Send.", [
          [B("📝 New draft", "pd:x"), B("🚀 Send draft", "ps:x")],
          [B("📊 Status", "pt:x"), B("⏹ Stop", "px:x")],
          [B("⬅️ Back", "pn:m")],
        ]);
      return;
    }

    // ----- category -----
    case "ct": { const v = await catMenu(env, a); return edit(v.text, v.rows); }
    case "ad":
      await setState(env, uid, { a: "ad", c: a });
      return edit(`➕ <b>/${a}</b> mein lines bhej.\nEk line = ek reply. {t} = naam ki jagah. Ek hi message mein kai lines bhej sakte ho.`, [[B("❌ Cancel", "ct:" + a)]]);
    case "ti":
      await setState(env, uid, { a: "ti", c: a });
      return edit(`✏️ <b>/${a}</b> ka naya title bhej (emoji ke saath).\nExample: <code>😈 Pelo</code>`, [[B("❌ Cancel", "ct:" + a)]]);
    case "al":
      await setState(env, uid, { a: "al", c: a });
      return edit(`🔗 <b>/${a}</b> ka alias bhej (ek shabd, a-z/0-9/_).\nExample: <code>gussa</code> → /gussa bhi /${a} jaisa chalega.`, [[B("❌ Cancel", "ct:" + a)]]);
    case "rc":
      return edit(`🗑 <b>/${a}</b> poori delete karni hai? Saari lines jaayengi.`, [[B("✅ Haan, delete", "rcy:" + a), B("⬅️ Nahi", "ct:" + a)]]);
    case "rcy": return edit(await run("rmcat", `${a} haan`), [[B("📚 Categories", "pn:c")]]);
    case "ex": return sendNew(await run("export", a), [[B("⬅️ Back", "ct:" + a)]]);
    case "bl": { const v = await linesView(env, a, parseInt(b) || 1); return edit(v.text, v.rows); }
    case "bd": {
      const n = parseInt(b), page = parseInt(String(q.data).split(":")[3]) || 1;
      const lines = await getLines(env, a, true);
      if (n >= 1 && n <= lines.length) { lines.splice(n - 1, 1); await saveLines(env, a, lines); }
      const v = await linesView(env, a, page);
      return edit(v.text, v.rows);
    }

    // ----- premium -----
    case "gp": {
      const P = PLANS[a];
      if (!P) return;
      await setState(env, uid, { a: "gr", plan: a });
      return edit(`🎁 <b>${P.label}</b> do\n` + (P.scope === "u"
        ? "Ek message bhej: <code>USER_ID din</code>\nExample: <code>123456789 30</code>"
        : "Ek message bhej: <code>GROUP_CHAT_ID din</code>\nExample: <code>-1001234567890 30</code>\n(Chat ID ke liye group mein /id bhej)"), [[B("❌ Cancel", "pn:pm")]]);
    }
    case "rv":
      await setState(env, uid, { a: "rv" });
      return edit("🚫 Revoke: <code>u USER_ID</code> ya <code>g GROUP_CHAT_ID</code> bhej.", [[B("❌ Cancel", "pn:pm")]]);
    case "rf":
      await setState(env, uid, { a: "rf" });
      return edit("💸 Refund: <code>USER_ID CHARGE_ID</code> bhej (charge id payment alert mein milta hai).", [[B("❌ Cancel", "pn:pm")]]);

    // ----- promo -----
    case "pd":
      await setState(env, uid, { a: "pd" });
      return edit("📝 Promo message bhej (HTML chalega).\nAakhri line mein button: <code>BTN: Text | https://link</code>", [[B("❌ Cancel", "pn:pr")]]);
    case "ps": return edit(await run("promosend", ""), [[B("📢 Promo menu", "pn:pr")]]);
    case "pt": return edit(await run("promostat", ""), [[B("📢 Promo menu", "pn:pr")]]);
    case "px": return edit(await run("promostop", ""), [[B("📢 Promo menu", "pn:pr")]]);
  }
}

async function callback(q, env) {
  const d = String(q.data || "");
  if (!d.startsWith("ack:")) return ownerCb(q, env);
  const ans = (text, alert) => tg(env, "answerCallbackQuery", { callback_query_id: q.id, ...(text ? { text, show_alert: !!alert } : {}) });
  const mm = d.match(/^ack:(u|g):(-?\d+)$/);
  if (!mm || !q.message) return ans();
  const [, kind, id] = mm;
  if (kind === "u" && String(q.from.id) !== id) return ans("Ye button tere liye nahi hai.", true);
  const rec = await getPrem(env, kind, id);
  if (kind === "g" && rec && !isOwnerOf(rec, q.from.id)) return ans("Is group ka premium kisi aur ke naam hai.", true);
  const rows = [];
  for (const p of plansFor(kind, rec)) {
    const link = await invoice(env, kind, id, p);
    if (link) rows.push([{ text: `${PLANS[p].icon} ${PLANS[p].label} — ${price(env, PLANS[p])}⭐/month`, url: link }]);
  }
  await ans();
  return tg(env, "editMessageText", {
    chat_id: q.message.chat.id, message_id: q.message.message_id, parse_mode: "HTML",
    text: rows.length ? `💳 <b>Payment</b>\n${NOREFUND}\n\nPlan chun:` : "❌ Payment link nahi ban paya, thodi der baad /premium dobara bhej.",
    ...(rows.length ? { reply_markup: { inline_keyboard: rows } } : {}),
  });
}

// private chat mein plain text (command nahi) — pending state ke hisaab se
async function textInput(m, env) {
  const st = await getState(env, m.from.id);
  if (!st) return;
  const send = (text, rows) => tg(env, "sendMessage", {
    chat_id: m.chat.id, text: String(text).slice(0, 4000), parse_mode: "HTML", link_preview_options: { is_disabled: true },
    ...(rows ? { reply_markup: KB(rows) } : {}),
  });

  if (st.a === "suggest") {
    await clearState(env, m.from.id);
    return doSuggest(env, m.from, m.text, (t) => send(t));
  }
  if (!isOwner(env, m.from.id)) return;
  await clearState(env, m.from.id);

  const t = m.text.trim();
  const out = [];
  const say = (x) => { out.push(x); };
  const back = [[B("🛠 Panel", "pn:m")]];
  const catBack = (c) => [[B(`⬅️ /${c}`, "ct:" + c), B("🛠 Panel", "pn:m")]];

  switch (st.a) {
    case "sgedit": {
      const rec = await jget(env, "sg:" + st.sid);
      if (!rec) return send("⌛ Ye suggestion ab available nahi hai.");
      const txt = m.text.split("\n").map(clean).filter(Boolean).slice(0, 10).join("\n");
      if (!txt) return send("Text khaali hai. Dobara Edit dabao.");
      rec.text = txt;
      await env.KV.put("sg:" + st.sid, JSON.stringify(rec), { expirationTtl: 30 * 86400 });
      const card = sgCard(st.sid, rec);
      return send("✏️ Edit ho gaya:\n\n" + card.text, card.rows);
    }
    case "ad": await admin("add", `${st.c}\n${m.text}`, env, say); return send(out.join("\n"), catBack(st.c));
    case "ti": await admin("title", `${st.c} ${t.split("\n")[0]}`, env, say); return send(out.join("\n"), catBack(st.c));
    case "al": await admin("alias", `${t.split(/\s+/)[0].toLowerCase()} ${st.c}`, env, say); return send(out.join("\n"), catBack(st.c));
    case "nc": await admin("newcat", t.split("\n")[0], env, say); return send(out.join("\n"), back);
    case "gr": {
      const P = PLANS[st.plan];
      const [id, days] = t.split(/\s+/);
      await admin("grant", `${P.scope} ${id} ${st.plan} ${days || 30}`, env, say);
      return send(out.join("\n"), back);
    }
    case "rv": await admin("revoke", t, env, say); return send(out.join("\n"), back);
    case "rf": await admin("refund", t, env, say); return send(out.join("\n"), back);
    case "pd":
      await admin("promo", m.text.trim(), env, say);
      return send(out.join("\n"), [[B("🚀 Send now", "ps:x"), B("📢 Promo menu", "pn:pr")]]);
  }
}

// ---------- main handler ----------
async function handle(u, env) {
  if (u.inline_query) return inline(u.inline_query, env);
  if (u.pre_checkout_query) return precheck(u.pre_checkout_query, env);
  if (u.callback_query) return callback(u.callback_query, env);
  const m = u.message;
  if (m && m.from && m.successful_payment) return paid(m, env);
  if (!m || !m.text || !m.from) return;
  const x = m.text.match(/^\/(\w+)(?:@(\w+))?(?:\s+([\s\S]*))?$/);
  if (!x) return m.chat.type === "private" ? textInput(m, env) : undefined;
  if (x[2] && env.BOT_USERNAME && x[2].toLowerCase() !== env.BOT_USERNAME.toLowerCase()) return;
  let cmd = x[1].toLowerCase();
  const args = (x[3] || "").trim();

  const send = (text, to, nofoot, markup) =>
    tg(env, "sendMessage", {
      chat_id: m.chat.id, text: text.slice(0, 4000) + (nofoot ? "" : foot(env)), parse_mode: "HTML",
      link_preview_options: { is_disabled: true },
      ...(to !== null ? { reply_parameters: { message_id: to || m.message_id, allow_sending_without_reply: true } } : {}),
      ...(m.is_topic_message ? { message_thread_id: m.message_thread_id } : {}),
      ...(markup ? { reply_markup: markup } : {}),
    });

  if (m.chat.type === "private") await regUser(env, m.from.id);

  if (cmd === "id") return send(`Tera ID: <code>${m.from.id}</code>\nChat ID: <code>${m.chat.id}</code>\nBuild: ${VER}`, null, true);

  if (cmd === "cancel") { await clearState(env, m.from.id); return send("✅ Cancel kar diya.", null, true); }

  if (cmd === "suggest") {
    if (m.chat.type !== "private") return send(`💡 Suggestion bot ke private chat mein bhejte hain: https://t.me/${env.BOT_USERNAME || "bot"}`, undefined, true);
    if (args) return doSuggest(env, m.from, args, (t) => send(t, null, true));
    await setState(env, m.from.id, { a: "suggest" });
    return send(
      "💡 <b>Nayi line suggest karo</b>\nAb apni line bhej (ek message mein max 5 lines, ek line = ek suggestion).\n{t} likhega toh wahan tagged bande ka naam aayega.\nExample: <code>{t} tu toh chalta phirta meme hai 😂</code>\n\nRules: gaali-galoch (maa-behen/jaati/dharm/sexual) nahi, links aur @username nahi. Owner approve karega toh bank mein add hogi.\nCancel: /cancel",
      null, true
    );
  }

  if (cmd === "phelp") return send(premGuide(), undefined, true);

  if (OWNER_CMDS.has(cmd)) {
    if (!isOwner(env, m.from.id)) {
      if (m.chat.type !== "private") return;
      return send(
        (env.OWNER_ID ? "🔒 Ye commands sirf owner ke liye hain." : "⚠️ OWNER_ID secret set nahi hai.") +
          `\nTera ID: <code>${m.from.id}</code>\nOWNER_ID secret mein yahi number daal ke Deploy kar.`,
        null, true
      );
    }
    if (m.chat.type !== "private") return send("Ye commands sirf private chat mein chalte hain.", null, true);
    if (cmd === "panel") return send(MAIN.text, null, true, KB(MAIN.rows));
    return admin(cmd, args, env, (t) => send(t, null, true));
  }

  if (CUSTOM_CMDS.has(cmd)) return custom(cmd, args, m, env, (t) => send(t, undefined, true));

  const c = await getCats(env);
  if (has(c.alias, cmd)) cmd = c.alias[cmd];

  if (cmd === "paysupport" || cmd === "terms") {
    return send(
      `💎 <b>Payment / Support</b>\n${NOREFUND}\n\n🔄 Auto-renew hai. Band karna ho toh Telegram ki Stars subscriptions list se cancel kar sakte ho (current period ka refund phir bhi nahi).\n\nPayment hua par premium on nahi hua, ya koi technical dikkat? Yahan likho: ${esc(env.SUPPORT_CONTACT || "bot owner")}`,
      undefined, true
    );
  }

  if (cmd === "nopromo" || cmd === "yespromo") {
    const off = cmd === "nopromo";
    await env.KV.put("usr:" + m.from.id, "1", off ? { metadata: { np: 1 } } : {});
    return send(off ? "✅ Ab tujhe sponsored promo messages nahi aayenge." : "✅ Promo messages wapas on.", undefined, true);
  }

  if (cmd === "myplan") {
    if (m.chat.type !== "private") return send("🔒 Plan details private chat mein dikhte hain. Bot ko DM mein /myplan bhej.", undefined, true);
    const out = [];
    const pu = await getPrem(env, "u", m.from.id);
    if (pu) {
      const P = PLANS[pu.plan];
      const d = await jget(env, `c:u:${m.from.id}`);
      const n = d && d.cmds ? Object.keys(d.cmds).length : 0;
      out.push(`👤 <b>Personal: ${P.label}</b>\n${fmtDate(pu.exp)} tak • commands ${n}/${lim(P)} • ${P.lines} lines/command`);
    } else out.push("👤 <b>Personal:</b> koi plan nahi");
    const gids = (await jget(env, `pg:${m.from.id}`)) || [];
    const grows = [];
    for (const gid of gids.slice(-10)) {
      const rec = await getPrem(env, "g", gid);
      if (!rec || !isOwnerOf(rec, m.from.id)) continue;
      const P = PLANS[rec.plan];
      const info = await (await tg(env, "getChat", { chat_id: gid })).json();
      const title = info.ok ? esc(info.result.title || gid) : String(gid);
      const d = await jget(env, `c:g:${gid}`);
      const n = d && d.cmds ? Object.keys(d.cmds).length : 0;
      grows.push(`• ${title} — ${P.icon} ${P.label}, ${fmtDate(rec.exp)} tak, commands ${n}/${lim(P)}`);
    }
    out.push(grows.length ? `👥 <b>Groups (tu controller):</b>\n${grows.join("\n")}` : "👥 <b>Groups:</b> koi active group plan nahi");
    const us = await env.KV.getWithMetadata("usr:" + m.from.id);
    const np = us && us.metadata && us.metadata.np;
    out.push(`📢 Promo messages: ${pu || grows.length ? "band (premium ki wajah se)" : np ? "band (/yespromo se on)" : "on (/nopromo se band)"}`);
    out.push("💎 Kharidne/upgrade: /premium  •  Commands ki explanation: /phelp");
    return send(out.join("\n\n"), undefined, true);
  }

  if (cmd === "premium") {
    const priv = m.chat.type === "private";
    const kind = priv ? "u" : "g", id = priv ? m.from.id : m.chat.id;
    const rec = await getPrem(env, kind, id);
    const mine = !rec || isOwnerOf(rec, m.from.id);
    const plans = mine ? plansFor(kind, rec) : [];
    let txt;
    if (rec) {
      const P = PLANS[rec.plan];
      txt = `✅ <b>Active: ${P.label}</b> — ${fmtDate(rec.exp)} tak (auto-renew)\n` +
        (kind === "g" ? `Controller: <a href="tg://user?id=${rec.owner}">premium owner</a>\n` : "") +
        (mine ? "Manage: /cadd /clist /cshow /cdel /crm\nExplanation: /phelp • Details: /myplan (private mein)" : "Is group mein premium pehle se chalu hai. /clist se custom commands dekh sakte ho.");
      if (plans.length) txt += `\n\n⬆️ Pro Max upgrade: ${price(env, PLANS.promax)}⭐/month. Upgrade ke baad purana Group subscription Telegram ki Stars subscriptions list se cancel kar dena, warna dono kat-te rahenge.\n${NOREFUND}`;
    } else {
      txt = `💎 <b>Baklol Premium</b>\nApni custom commands banao, jo tere hi lines se chalengi.\n\n${planText(env)}\n\n🚫 Premium users ko sponsored promo messages nahi aate.\n` +
        (priv ? "👥 Group plan ke liye us group mein /premium bhej (koi bhi member le sakta hai).\n" : "👤 Personal plan ke liye bot ko private mein /premium bhej.\n") +
        (kind === "g" ? "ℹ️ Group plan lene wala Telegram admin/owner nahi banta, sirf bot ke custom commands control karta hai.\n" : "") +
        "⚠️ Maa-behen/jaati/dharm/sexual ya spam wali lines mili toh premium bina refund ke band.\n\n" +
        `${NOREFUND}\n🔄 Auto-renew hai, Telegram ki Stars subscriptions list se kabhi bhi cancel kar sakte ho.`;
    }
    const kb = plans.length ? { inline_keyboard: [[{ text: "✅ Samajh gaya: non-refundable hai — aage badho", callback_data: `ack:${kind}:${id}` }]] } : undefined;
    return send(txt, undefined, true, kb);
  }

  if (cmd === "start") {
    const rows = Object.keys(c.cats)
      .map((k) => `/${k} — ${DESC[k] || esc(c.cats[k].title)}`)
      .join("\n");
    const bn = env.BOT_USERNAME || "bot";
    const text =
      `👋 <b>Namaste! Main Baklol Bot hoon</b> 😎\n` +
      `Group ki bakchodi ka official thekedar. Kisi ko tag karo, main ek mast line maar dunga.\n\n` +
      `<b>🎭 Commands</b>\n${rows}\n\n` +
      `<b>🎲 Extra</b>\n` +
      `/meter — aaj ka pagalpan, aalas, ishq, akal meter\n` +
      `/sambandh — do naam ka ship % 💘\n` +
      `/suggest — nayi line suggest karo (private mein) 💡\n` +
      `/premium — apni custom commands banao 💎\n` +
      `/myplan — mera plan (private mein)\n\n` +
      `<b>📌 Use kaise kare</b>\n` +
      `1️⃣ Kisi ke message pe reply karke: <code>/fry</code>\n` +
      `2️⃣ Ya naam likh ke: <code>/fry Rahul</code>\n` +
      `3️⃣ Kisi bhi chat mein: <code>@${bn} Rahul</code>\n` +
      `⚠️ Bina reply/naam ke sirf /muthivation aur /shayari chalte hain.\n\n` +
      `🙏 Bot se tag nahi hona? /please (ya /optout) — wapas on: /wapas\n` +
      `❓ Chhoti list: /help`;
    return send(text, null, true, {
      inline_keyboard: [[{ text: "➕ Group mein add karo", url: `https://t.me/${bn}?startgroup=true` }]],
    });
  }

  if (cmd === "help") {
    const list = Object.keys(c.cats).map((k) => "/" + k).join(" ");
    return send(`👋 <b>Baklol Bot</b>\nKisi ke message par reply karke ya naam likh ke command de:\n${list}\n\n/meter naam  •  /sambandh naam1 naam2  •  /suggest 💡  •  /premium 💎  •  /myplan\nBina add kiye kisi bhi chat mein: <code>@${env.BOT_USERNAME || "bot"} naam</code>\n\nBot apne upar nahi chahiye? /please  (wapas: /wapas)`);
  }

  if (cmd === "please" || cmd === "optout" || cmd === "wapas" || cmd === "optin") {
    const off = cmd === "please" || cmd === "optout";
    if (off) await env.KV.put("o" + m.from.id, "1"); else await env.KV.delete("o" + m.from.id);
    return send(off ? "✅ Theek hai bhai, ab koi tujhe bot se tag nahi kar payega 🤧🙏🏻" : "✅ Wapas on kar diya.");
  }

  if (cmd === "sambandh") {
    const r = m.reply_to_message;
    const p = args.split(/\s+/).filter(Boolean);
    let a, b;
    if (p.length >= 2) { a = p[0]; b = p[1]; }
    else if (r && r.from && !r.from.is_bot) { a = m.from.first_name || "Tu"; b = r.from.first_name || "Dost"; }
    else return send("Aise likh: /sambandh Rahul Priya 💘 (ya kisi ke message par reply kar)");
    a = a.slice(0, 30); b = b.slice(0, 30);
    const n = pct([a, b].map((s) => s.toLowerCase()).sort().join("+"));
    return send(`💘 ${esc(a)} ❤️ ${esc(b)}\nSambandh: <b>${n}%</b> ${n > 75 ? "— shaadi pakki! 💍" : n > 40 ? "— thoda scope hai 😏" : "— rehne de bhai 😅"}`);
  }

  if (cmd === "meter") {
    const t = target(m, args);
    const k = t.key + new Date().toISOString().slice(0, 10);
    return send(`📊 ${t.html ? t.html + " ka aaj ka" : "Aaj ka"} meter:\n🤪 Pagalpan: <b>${pct(k + "a")}%</b>\n😴 Aalas: <b>${pct(k + "b")}%</b>\n❤️ Ishq: <b>${pct(k + "c")}%</b>\n🧠 Akal: <b>${pct(k + "d")}%</b>`, t.to);
  }

  const run = async (lines) => {
    const t = target(m, args);
    if (t.id && (await env.KV.get("o" + t.id))) return send("🙏 Is bande ne bot se door rehne ko kaha hai.");
    if (!lines.length) return send("Is category mein abhi koi line nahi hai.");
    return send(renderLine(pickFor(lines, t.html), t.html, t.viaReply), t.to);
  };

  if (has(c.cats, cmd)) {
    if (!NOTARGET.has(cmd) && !target(m, args).html)
      return send(`👆 Kisi ke message par <b>reply</b> kar ya naam/tag likh: <code>/${cmd} Rahul</code>`);
    return run(await getLines(env, cmd));
  }

  const cl = await findCustom(env, m, cmd);
  if (cl) return run(cl);
}

async function inline(q, env) {
  const c = await getCats(env);
  const raw = (q.query || "").trim().slice(0, 60);
  const name = raw ? esc(raw) : null;
  const results = [];
  for (const k of Object.keys(c.cats).slice(0, 20)) {
    const l = await getLines(env, k);
    if (!l.length) continue;
    if (!name && !NOTARGET.has(k)) continue;
    const text = renderLine(pickFor(l, name), name, false);
    results.push({
      type: "article", id: k, title: c.cats[k].title || k,
      description: text.replace(/<[^>]+>/g, "").slice(0, 80),
      input_message_content: { message_text: text + foot(env), parse_mode: "HTML" },
    });
  }
  return tg(env, "answerInlineQuery", { inline_query_id: q.id, results, cache_time: 0, is_personal: true });
}

export default {
  async fetch(req, env, ctx) {
    if (req.method !== "POST") return new Response("ok");
    if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.SECRET) return new Response("no", { status: 403 });
    const u = await req.json();
    ctx.waitUntil(handle(u, env).catch((e) => console.error("handle error", e && e.stack ? e.stack : e)));
    return new Response("ok");
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(bcastStep(env).catch((e) => console.error("bcast error", e && e.stack ? e.stack : e)));
  },
};
