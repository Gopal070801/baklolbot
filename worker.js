const VER = "v13.1";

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
const CUSTOM_CMDS = new Set(["cadd", "cdel", "crm", "clist", "cshow"]);
const BAD = /(https?:\/\/|www\.|t\.me|tg:\/\/|@)/i;

const RESERVED = new Set(["start","help","id","please","wapas","optout","optin","sambandh","meter","premium","myplan","phelp","suggest","cancel","nopromo","yespromo","paysupport","terms","panel","add","del","list","cats","newcat","rmcat","alias","title","export","set","sync","grant","revoke","refund","promo","promosend","promostat","promostop","reseed","find","loadextra","users","groups","stats","user","syncusers","cadd","cdel","crm","clist","cshow"]);
const OWNER_CMDS = new Set(["panel","add","del","list","cats","newcat","rmcat","alias","title","export","set","sync","grant","revoke","refund","promo","promosend","promostat","promostop","reseed","find","loadextra","users","groups","stats","user","syncusers"]);
const MENU = [
  ["start", "👋 Bot ke baare mein"],
  ["premium", "💎 Premium — apni custom commands"],
  ["myplan", "📋 Mera plan (private chat)"],
  ["suggest", "💡 Nayi line suggest karo"],
  ["sambandh", "💘 Sambandh % 🌚"],
  ["meter", "📊 Aaj ka meter"],
  ["please", "bhai muje rehne de 🤧🙏🏻"],
  ["wapas", "✅ Wapas tag kar sakte ho"],
  ["help", "❓ Saari commands"],
];

const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pick = (a) => a[Math.floor(Math.random() * a.length)];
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
  if (!bc || bc.status !== "running") return false;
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
  return true;
}

// ---------- owner commands ----------
async function admin(cmd, args, env, say) {
  const c = await getCats(env);
  const [first, ...rest] = args.split("\n");
  const parts = first.trim().split(/\s+/).filter(Boolean);
  const name = (parts[0] || "").toLowerCase();
  const tail = parts.slice(1).join(" ");
  const okName = (n) => /^[a-z0-9_]{2,32}$/.test(n) && !RESERVED.has(n);

  if (cmd === "find") return scoutCmd(env, args, say);

  if (cmd === "loadextra") {
    const res = [];
    for (const [k, arr] of Object.entries(EXTRA)) {
      if (!has(c.cats, k)) { res.push(`/${k}: category nahi mili`); continue; }
      let lines = await getLines(env, k, true);
      const before = lines.length;
      lines = lines.filter((l) => !/— (Kabir|Rahim)\s*$/.test(l)); // dohe hata do
      const dropped = before - lines.length;
      const have = new Set(lines.map(normK));
      const add = [];
      for (const l of arr) { const n = normK(l); if (!have.has(n)) { have.add(n); add.push(l); } }
      if (add.length || dropped) await saveLines(env, k, [...lines, ...add].slice(0, 3000));
      res.push(`/${k}: ${add.length} nayi lines add${dropped ? ", " + dropped + " Kabir/Rahim dohe hata diye" : ""} (total ${lines.length + add.length})`);
    }
    return say("✅ <b>Extra lines</b>\n" + res.join("\n"));
  }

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

// ---------- better random: hash + seeded rng (meter/sambandh) ----------
function hash32(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
  return h >>> 0;
}
function rng(seed) {
  let a = hash32(String(seed));
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const istDay = () => new Date(Date.now() + 19800000).toISOString().slice(0, 10);
const bar = (n) => { const f = Math.round(n / 10); return "█".repeat(f) + "░".repeat(10 - f); };
const pickR = (r, a) => a[Math.floor(r() * a.length)];

// ---------- /meter ----------
const METERS = [
  ["🤪", "Pagalpan"], ["😴", "Aalas"], ["❤️", "Ishq"],
  ["🧠", "Akal"], ["😎", "Aura"], ["🗣", "Bakchodi"],
];
const METER_TOP = [
  ["Aaj full pagal mode on hai 🤪", "Dimaag ghar pe, body bahar. Sambhal ke!", "Aaj iska kuch nahi ho sakta, pagalpan peak pe hai"],
  ["Aaj bistar hi iska ghar hai 😴", "Aalas ka CEO, aaj kaam nahi hoga", "Uthne ka plan kal pe shift 🛌"],
  ["Dil udta hua, aaj kisi pe fida hai ❤️", "Aaj pyaar ki hawa chal rahi hai 💘", "Ishq ka mausam, crush alert 🚨"],
  ["Aaj dimaag chal raha hai, hairat hai! 🧠", "Akal ka tuition le sakta hai aaj", "Aaj kaam ki baatein karega, notice karo 😳"],
  ["Aaj entry pe +10000 aura 🗿", "Aura overflow ho raha hai 😎", "Aaj tera din, baaki sab extra 🎬"],
  ["Aaj group ka mic yahi hai, bakchodi unlimited 🗣", "Bolne se pehle sochta nahi, aaj bhi nahi", "Aaj ban nahi hua toh kismat 😂"],
];
const METER_LOW = ["Sab kuch average, boring din 😐", "Aaj kuch khaas nahi, bas existing hai", "Meter bhi confuse hai iska 🤷"];

function meterText(key, htmlName) {
  const r = rng(`meter|${key}|${istDay()}`);
  const vals = METERS.map(() => Math.floor(r() * 101));
  const top = vals.indexOf(Math.max(...vals));
  const flat = Math.max(...vals) - Math.min(...vals) < 25;
  const verdict = flat ? pickR(r, METER_LOW) : pickR(r, METER_TOP[top]);
  const rows = METERS.map(([e, n], i) => `${e} ${n}: ${bar(vals[i])} <b>${vals[i]}%</b>`).join("\n");
  return `📊 <b>${htmlName ? htmlName + " ka aaj ka meter" : "Aaj ka meter"}</b>\n\n${rows}\n\n💬 <i>${verdict}</i>`;
}

// ---------- /sambandh ----------
const LOVE_TIER = [
  [15, ["Dushmani ke chances zyada hain 💀", "Ek dusre ko dekh ke dono ka mood kharab 😬", "Rehne de bhai, bhagwan bhi haath jod le"]],
  [35, ["Thoda mushkil hai, par dost ban sakte ho 🤝", "Chemistry ka paper dono ne fail kiya 📉", "Dosti theek, pyaar mein rehne do"]],
  [55, ["Thoda scope hai 😏 koshish karo", "Half-half case, baaki kismat pe 🎲", "Ek chai date se baat ban sakti hai ☕"]],
  [75, ["Yaar yeh toh sach mein kuch ban raha hai 👀", "Jodi jam rahi hai, bas confess kar do 💌", "Chemistry strong hai, ab bas himmat chahiye 💪"]],
  [90, ["Made for each other 💞 shaadi ka card chhapwa lo", "Aise jodi toh filmon mein hoti hai 🎬", "Pakka pakka sambandh, family ko bata do 💍"]],
  [101, ["Rab ne bana di jodi! 🥹💘", "Destiny ne khud match kiya hai ✨", "Perfect match, ab toh ek ghar bhi le lo 🏠"]],
];
function pairParse(args, m) {
  const r = m.reply_to_message;
  const me = (m.from.first_name || "Tu").slice(0, 30);
  const s = args.trim();
  let p = s.split(/\s*(?:&|\+|\||\/|❤️|💘)\s*|\s+(?:x|aur|and|with)\s+/i).map((x) => x.trim()).filter(Boolean);
  if (p.length < 2) p = s.split(/\s+/).filter(Boolean);
  const rn = r && r.from && !r.from.is_bot ? (r.from.first_name || "Dost") : null;
  if (p.length >= 2) return [p[0].slice(0, 30), p[1].slice(0, 30)];
  if (p.length === 1) return [rn ? rn.slice(0, 30) : me, p[0].slice(0, 30)];
  if (rn) return [me, rn.slice(0, 30)];
  return null;
}
function sambandhText(a, b) {
  const same = a.toLowerCase() === b.toLowerCase();
  if (same) return `💘 <b>${esc(a)} ❤️ ${esc(b)}</b>\n\n${bar(100)} <b>100%</b>\n<i>Khud se pyaar? Narcissist alert 🪞😂</i>`;
  const r = rng("love|" + [a, b].map((s) => s.toLowerCase()).sort().join("+"));
  const love = Math.floor(r() * 101);
  const chem = Math.max(0, Math.min(100, love + Math.floor(r() * 41) - 20));
  const fight = Math.floor(r() * 101);
  const wed = Math.max(0, Math.min(100, love + Math.floor(r() * 51) - 25));
  const tier = LOVE_TIER.find(([lim]) => love < lim)[1];
  return `💘 <b>${esc(a)} ❤️ ${esc(b)}</b>\n\n${bar(love)} <b>${love}%</b>\n\n💞 Chemistry: <b>${chem}%</b>\n⚔️ Jhagda: <b>${fight}%</b>\n💍 Shaadi ke chances: <b>${wed}%</b>\n\n💬 <i>${pickR(r, tier)}</i>`;
}

// ---------- SCOUT: internet se human-made lines chun ke owner ko suggestion cards ----------
// AI sirf ID chunta hai (rank). Text kabhi AI nahi likhta, source se jaisa mila waisa hi card pe aata hai.
const SCOUT_MAX = 5; // ek /find mein 5 original + 5 AI-written, har ek alag message mein
const SCOUT_SLOTS = 6; // original ke liye itne sources fetch hote hain (buffer ke saath)
// Sirf Hindi (Devanagari), Hinglish aur English. Translation / dusri scripts allowed nahi.
const TABOO = /\b(kill|murder|rape|nazi|hitler|jew|jews|muslim|islam|hindu|christian|church|caste|dalit|sex|sexual|porn|nude|naked|suicide|terror)\b|(मस्जिद|मंदिर|मुल्ला|मुसलमान|हिन्दू|हिंदू|काफिर|जाति|धर्म|पाखंड)/i;
const wq = (p, h, o) => ({ k: "wq", p, h: h || "en", ...(o || {}) });
const mw = (p, who) => ({ k: "mw", p, who: who || "", base: "https://bharatdiscovery.org/w/api.php", view: "https://bharatdiscovery.org/india/", fmt: "doha" });
const film = (p) => wq(p, "en", { fmt: "film" });
const hw = (p) => wq(p, "hi", { who: p });
// Original (human-made) sources: Indian-relevant. Truth/dare/wah etc. ke liye AI-written lines use hoti hain.
const SCOUT = {
  muthivation: { w: 4, src: [
    wq("Swami Vivekananda"), wq("A. P. J. Abdul Kalam"), wq("Subhas Chandra Bose"), wq("Bhagat Singh"), wq("Rabindranath Tagore"),
    wq("Chanakya"), wq("Sardar Vallabhbhai Patel"), wq("Ratan Tata"), wq("Sachin Tendulkar"), wq("Virat Kohli"), wq("M. S. Dhoni"),
    wq("Procrastination"), wq("Pessimism"), wq("Laziness"), hw("चाणक्य"),
  ] },
  shayari: { w: 3, src: [
    hw("मिर्ज़ा ग़ालिब"), hw("गुलज़ार"), hw("राहत इंदौरी"), hw("जॉन एलिया"), hw("बशीर बद्र"), hw("निदा फ़ाज़ली"), hw("अहमद फ़राज़"),
    hw("साहिर लुधियानवी"), hw("दुष्यंत कुमार"), hw("हरिवंश राय बच्चन"),
  ] },
  aura: { w: 3, src: [
    film("Sholay"), film("Deewaar"), film("Gangs of Wasseypur"), film("3 Idiots"), film("Dilwale Dulhania Le Jayenge"), film("Om Shanti Om"),
    film("Zindagi Na Milegi Dobara"), film("Dabangg"), film("Singham"), film("Don"), film("Baazigar"), film("Kuch Kuch Hota Hai"),
    film("Munna Bhai M.B.B.S."), film("Hera Pheri"), film("Rang De Basanti"), film("Chak De! India"), film("Dangal"), film("Jab We Met"),
    film("Mughal-e-Azam"), wq("Amitabh Bachchan"), wq("Shah Rukh Khan"), wq("Rajinikanth"),
  ] },
};
// /loadextra se bank mein jodi jaati hain (famous + unique motivation). Pehle se jo hain unhe nahi chhedta.
const EXTRA = {
  muthivation: [
    "Utho, jaago aur tab tak mat ruko jab tak manzil na mil jaye 🔥 — Swami Vivekananda",
    "Arise, awake and stop not till the goal is reached. 🔥 — Swami Vivekananda",
    "You cannot believe in God until you believe in yourself. — Swami Vivekananda",
    "Sapne woh nahi jo neend mein aate hain, sapne woh hain jo neend uda dete hain 🌙 — Dr. APJ Abdul Kalam",
    "Suraj ki tarah chamakna hai toh pehle suraj ki tarah jalna padega ☀️ — Dr. APJ Abdul Kalam",
    "Tum mujhe khoon do, main tumhe aazadi dunga 🇮🇳 — Netaji Subhas Chandra Bose",
    "Bahron ko sunane ke liye dhamake ki zaroorat hoti hai 💥 — Bhagat Singh",
    "Haar kar jeetne wale ko baazigar kehte hain 🎯 — Baazigar",
    "Kaabil bano, kamyabi jhak maar ke peeche aayegi 🎓 — 3 Idiots",
    "Agar kisi cheez ko dil se chaaho, toh poori kaynaat use tumse milane ki koshish mein lag jaati hai ✨ — Om Shanti Om",
    "Jo log aaj tujhe 'tu kar nahi payega' bolte hain na, unke screenshots rakh le — jeet ke baad bhejne mein maza aayega 😏",
    "Raat ke 3 baje tu padh raha hai aur duniya reel dekh rahi hai, fark yahin se shuru hota hai 🌙📚",
    "Gira toh kya hua, mitti jhaad aur chal; jisne try hi nahi kiya wo gira nahi, bas ruka hua hai 🚶",
    "Result aane se pehle tension, result ke baad naya tension — beta yahi zindagi hai, chal padhai kar 😌",
    "Kal se pakka padhunga — is line ne ab tak 200 kal barbaad kiye hain, aaj ka din bacha le 📖",
    "Sapne bade rakh, alarm usse bhi bada; snooze se aaj tak koi officer nahi bana ⏰",
    "Tu kamzor nahi hai bhai, bas 'ek aur reel' ne tera poora tournament kha liya 📱",
    "Failure sirf ek baar teacher banta hai, baar baar aaye toh dost; dosti nibha mat, aage badh 🤝",
    "Kisi ki success dekh ke jalna band kar, uske 5 saal ke struggle ki reel nahi banti 🎞️",
    "Zindagi easy mode pe nahi aati, hum hi tutorial skip kar dete hain 🎮",
    "Jis din lage ab bas, usi din ek page aur padh le — wahi page paper mein aayega 😂📚",
    "Chai thandi ho jaye toh dobara garam ho jaati hai, tu bhi ho sakta hai; microwave ka wait mat kar, aag khud bhar ☕🔥",
    "Rishtedar poochte rahenge 'kab ho raha hai?' — tu bas aisa ban ki wahi sawal teri success party ka invitation ban jaye 🎉",
    "Dukh sabko hai, bas kuch log uspe gaana bana lete hain aur kuch business 🎶💼",
    "Aaj thak gaya hai? Theek hai, 5 minute baith. Par 5 minute 5 ghante na ban jaye, yahi poora game hai ⏳",
    "Dark truth: koi nahi aayega bachane. Good news: tu khud ek Avenger hai, bas trailer abhi release nahi hua 🦸",
    "Failure ho gaya? Mubarak ho, ab tu un logon mein hai jinhone try kiya, baaki sab comment section mein hain 🥳",
    "Mehnat kar, warna ek din 'kaash' hi tera sabse pakka dost ban jayega 🥲",
    "Dusron se compare mat kar, unka Instagram tera behind-the-scenes nahi hai 🎬",
    "Sharma ji ka beta bhi kabhi fail hua hoga, bas uska result WhatsApp pe viral nahi hua 😅",
    "Paisa sab kuch nahi hota, par jab EMI ka message aata hai na, tab saari philosophy bhool jaati hai 💸😂",
    "Aaj ka dard kal ki kahani hai; bas dhyan rakhna kahani mein tu hero ho, side character nahi 🎬",
    "Dil toota hai toh kya hua, ab focus career pe — kam se kam wo ghosting nahi karega 📈💔",
    "Jo padhai se bhaag raha hai wahi kal 'kaash padh leta' wali story daalega; tu sahi side pe reh 📚",
    "Kamyabi ka koi lift nahi hota bhai, seedhiyan hi hain — aur lift kharab hai ye bhi pata hai 🪜",
  ],
};
const scUA = (env) => `BaklolBot/1.0 (Telegram fun bot; https://t.me/${env.BOT_USERNAME || "baklolbot"})`;
const normK = (s) => String(s).toLowerCase().replace(/\{t\}/g, "").replace(/[^a-z0-9\u0900-\u097f]+/g, "");
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function wqClean(s) {
  return s
    .replace(/<ref[\s\S]*?<\/ref>/gi, "")
    .replace(/<br\s*\/?>/gi, " / ")
    .replace(/<[^>]+>/g, "")
    .replace(/\{\{[^}]*\}\}/g, "")
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1")
    .replace(/\[https?:[^\s\]]+\s*([^\]]*)\]/g, "$1")
    .replace(/'{2,}/g, "")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/\s+/g, " ").trim();
}
function scOk(t) {
  return t.length >= 25 && t.length <= 240 && !BAD.test(t) && !TABOO.test(t) && !/[{}\[\]<>|=]/.test(t) &&
    /[a-zA-Z\u0900-\u097f]/.test(t) &&
    !/[^\x00-\x7f\u0900-\u097f\u2018-\u201f\u2013\u2014\u2026\u00a0\u20b9\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(t) && // sirf English/Hinglish/Hindi
    !/^(see also|external links|sources|wikipedia|wikisource|commons|isbn|translation|p\.|pp\.)/i.test(t);
}
const isDev = (s) => (s.match(/[\u0900-\u097f]/g) || []).length > s.length / 3;
function windowText(wt) {
  if (wt.length <= 60000) return wt;
  const st = Math.floor(Math.random() * (wt.length - 60000));
  return wt.slice(st, st + 60000);
}
function wqParse(wt, fmt) {
  const lines = windowText(wt).split("\n");
  const out = [];
  for (let i = 1; i < lines.length; i++) {
    const l = lines[i];
    if (l.charCodeAt(0) !== 42 || l.charCodeAt(1) === 42) continue;
    if (l.includes("http") || l.includes("{{")) continue;
    let text = wqClean(l.slice(1));
    const n = lines[i + 1];
    const sub = n && n.charCodeAt(0) === 42 && n.charCodeAt(1) === 42 && n.charCodeAt(2) !== 42 ? wqClean(n.slice(2)) : "";
    let by = /^translation/i.test(sub) ? "" : sub.slice(0, 90);
    if (fmt === "film") {
      if (/^translation/i.test(sub)) by = ""; // upar wali line original Hinglish hai
      else if (sub && isDev(sub)) { text = sub; by = ""; } // neeche wali Devanagari original hai
      else continue; // sirf English translation wali line, skip
    }
    if (!scOk(text)) continue;
    out.push({ text, by });
  }
  return out;
}
// plain dohe pages (har doha ka ant ॥ ya ।। se)
function dohaParse(wt) {
  const out = [];
  let buf = [];
  for (const raw of windowText(wt).split("\n")) {
    const l = wqClean(raw);
    if (!l || /^[=*#:;{|!]/.test(l) || l.includes("=") || !/[\u0900-\u097f]/.test(l)) { buf = []; continue; }
    buf.push(l);
    if (/(॥|।।)[\s\d०-९॥।]*$/.test(l)) {
      const text = buf.join(" / ").replace(/[\s\d०-९॥।]+$/, "").trim() + " ॥";
      buf = [];
      if (scOk(text)) out.push({ text, by: "" });
    } else if (buf.length > 3) buf = [];
  }
  return out;
}

async function fetchSlot(env, s) {
  const src = s.src, h = { "user-agent": scUA(env) };
  if (src.k === "tod") {
    const u = `https://api.truthordarebot.xyz/v1/${src.type}?rating=pg&rating=pg13`;
    const rs = await Promise.all(Array.from({ length: 5 }, () => fetch(u, { headers: h }).then((r) => (r.ok ? r.json() : null)).catch(() => null)));
    const seen = new Set(), c = [];
    for (const j of rs) {
      const q = j && j.question ? String(j.question).trim() : "";
      if (q && !seen.has(q) && scOk(q.length < 25 ? q + "     " : q)) { seen.add(q); c.push({ cat: s.cat, text: q, by: "", src: "truthordarebot.xyz", url: "https://truthordarebot.xyz" }); }
    }
    return { c, log: `${s.cat}: truthordare ${c.length}` };
  }
  const host = src.h || "en";
  const base = src.k === "mw" ? src.base : `https://${host}.wikiquote.org/w/api.php`;
  const label = src.k === "mw" ? new URL(base).host : `${host}.wikiquote`;
  const name = src.p.replace(/_/g, " ");
  const r = await fetch(`${base}?action=parse&format=json&formatversion=2&prop=wikitext&redirects=1&page=${encodeURIComponent(src.p)}`, { headers: h });
  if (!r.ok) return { c: [], log: `${s.cat}: ${name} HTTP ${r.status}` };
  const j = await r.json();
  const wt = j.parse && j.parse.wikitext;
  if (!wt) return { c: [], log: `${s.cat}: ${name} page nahi mila` };
  const url = src.k === "mw" ? src.view + encodeURIComponent(src.p) : `https://${host}.wikiquote.org/wiki/${encodeURIComponent(src.p.replace(/ /g, "_"))}`;
  const items = src.fmt === "doha" ? dohaParse(wt) : wqParse(wt, src.fmt);
  const c = shuffle(items).slice(0, 25).map((x) => ({ cat: s.cat, text: x.text, by: x.by || src.who || "", src: `${label}: ${name}`, url }));
  return { c, log: `${s.cat}: ${name} ${c.length}` };
}

async function gemini(env, prompt, opt) {
  if (!env.GEMINI_API_KEY) return { ok: false, why: "GEMINI_API_KEY set nahi" };
  const model = env.MODEL_NAME || "gemini-3.5-flash-lite";
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: opt && opt.temp != null ? opt.temp : 0.2, responseMimeType: "application/json" } }),
    });
    if (!r.ok) return { ok: false, why: `HTTP ${r.status} (model: ${model})` };
    const j = await r.json();
    const parts = (j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || [];
    const text = parts.map((p) => p.text || "").join("").replace(/```json|```/g, "").trim();
    return { ok: true, text, model };
  } catch (e) { return { ok: false, why: String(e && e.message || e) }; }
}

// bank ki asli lines (gaali wali chhod ke) — AI ko style samjhane ke liye
const RUDE = /(l#nd|l@ude|g#nd|chut|bhos|lund|laude|lauda|gand|randi|randwa|bokachoda|jhat|jhatu|chodu|lulli|lalit|\bmc\b|\bbc\b)/i;
async function bankSamples(env, cat, n) {
  const l = (await getLines(env, cat)).filter((x) => !RUDE.test(x) && x.length < 200);
  return shuffle([...l]).slice(0, n);
}
const NEEDS_T = new Set(["wah", "aura", "truth", "dare", "pranam", "solly", "pelo", "fry"]);
const MOODS = {
  shayari: ["funny (relatable desi struggle, rhyming couplet)", "dark humour (hopeless but funny)", "love (sweet, filmi)", "breakup (dard-e-dil with a witty twist)", "motivating (josh, rhyming couplet)", "yaari/dosti", "attitude/swag"],
  muthivation: ["classic josh (sincere, punchy)", "funny demotivation (sarcastic)", "dark reality check", "student/exam struggle", "paisa/career hustle"],
  aura: ["filmi swag / aura points for the tagged person"],
  wah: ["tareef with funny exaggeration for the tagged person"],
  truth: ["spicy but harmless truth question for desi friends"],
  dare: ["doable dare using phone/Telegram/WhatsApp, no danger"],
  pranam: ["funny respectful 'pranam' for the tagged person"],
  solly: ["cute funny sorry for the tagged person"],
};
function aiSlots(only, n) {
  const slots = [];
  let cats;
  if (only) cats = Array(n).fill(only);
  else {
    cats = ["shayari", "muthivation", "shayari"];
    const pool = [["aura", 2], ["truth", 2], ["dare", 2], ["wah", 2], ["muthivation", 1], ["shayari", 1]]
      .map(([k, w]) => ({ k, key: Math.pow(Math.random(), 1 / w) })).sort((a, b) => b.key - a.key);
    cats.push(pool[0].k, pool[1].k, pool[2].k);
  }
  // mood alag-alag rakhne ke liye ek hi category ke moods pehle shuffle
  const moodList = {};
  for (const c of new Set(cats)) moodList[c] = shuffle([...MOODS[c]]);
  const idx = {};
  for (const cat of cats) { idx[cat] = (idx[cat] || 0); slots.push({ cat, mood: moodList[cat][idx[cat] % moodList[cat].length] }); idx[cat]++; }
  return slots;
}
const LANG_BAD = /[^\x00-\x7f\u0900-\u097f\u2018-\u201f\u2013\u2014\u2026\u00a0\u20b9\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u;
function aiOk(t, cat) {
  if (t.length < 12 || t.length > 230 || BAD.test(t) || TABOO.test(t) || RUDE.test(t) || LANG_BAD.test(t) || /[<>|]/.test(t)) return false;
  const hasT = t.includes("{t}");
  if (NEEDS_T.has(cat) ? false : hasT) return false;
  return true;
}

async function llmRank(env, cands, max, ex) {
  const list = cands.map((c, i) => `[${i}] (${c.cat}) ${c.text.slice(0, 220)}`).join("\n");
  const prompt =
    `You are a CURATOR, not a writer. Below are numbered lines written by humans, collected from the web.\n` +
    `Pick the best ones for "Baklol Bot", a Hinglish Telegram fun bot for INDIAN college-age friend groups.\n` +
    `Our bank's vibe (real examples):\n${ex}\n\n` +
    `Prefer: Indian relevance (Indian figures, desi context, Bollywood), famous-but-not-overused or surprising, short, punchy, quotable, works said to a friend, makes sense without context.\n` +
    `For "muthivation" both sincere josh and funny/dark demotivation work. For "shayari" prefer a MIX of moods: funny, dark, love, breakup, josh. "aura" = filmi swag/dialogue.\n` +
    `Reject: foreign/Western context, long speeches, needs context, preachy, boring, religious/caste/political/sexual/violent.\n` +
    `NEVER write, edit, translate or merge any text. Output ONLY ids.\n` +
    `Return JSON exactly like {"picks":[{"id":3,"score":9}]} with at most ${max * 3} picks, best first, score 1-10.\n\n${list}`;
  const g = await gemini(env, prompt);
  if (!g.ok) return { err: g.why };
  try {
    const j = JSON.parse(g.text);
    const picks = (j.picks || []).filter((p) => Number.isInteger(p.id) && p.id >= 0 && p.id < cands.length).map((p) => ({ id: p.id, score: +p.score || 0 }));
    return { picks, model: g.model };
  } catch { return { err: "AI ka JSON samajh nahi aaya" }; }
}

async function scoutStart(env, st, mode, only, flags) {
  const c = await getCats(env);
  const f = flags || { orig: true, ai: true };
  let plan = [];
  if (f.orig) {
    if (only) {
      if (SCOUT[only]) {
        const srcs = shuffle([...SCOUT[only].src]);
        for (let i = 0; i < 3; i++) plan.push({ cat: only, src: srcs[i % srcs.length] });
      }
    } else {
      const keys = Object.keys(SCOUT).filter((k) => has(c.cats, k));
      const tot = keys.reduce((s, k) => s + SCOUT[k].w, 0);
      for (let i = 0; i < SCOUT_SLOTS && keys.length; i++) {
        let r = Math.random() * tot, k = keys[0];
        for (const x of keys) { r -= SCOUT[x].w; if (r <= 0) { k = x; break; } }
        plan.push({ cat: k, src: pickR(Math.random, SCOUT[k].src) });
      }
    }
  }
  const stage = plan.length ? "fetch" : f.ai ? "ai" : "";
  if (!stage) return false;
  st.run = { t0: Date.now(), mode, only: only || "", ai: !!f.ai, stage, i: 0, plan, cands: [], log: [], err: 0, sent: 0, usedAI: false };
  await jput(env, "sc", st);
  return true;
}

const newSid = () => Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36) + Math.floor(Math.random() * 36).toString(36);
async function sendCard(env, rec) {
  const sid = newSid();
  await env.KV.put("sg:" + sid, JSON.stringify(rec), { expirationTtl: 30 * 86400 });
  const card = sgCard(sid, rec);
  await tg(env, "sendMessage", { chat_id: env.OWNER_ID, parse_mode: "HTML", text: card.text, reply_markup: KB(card.rows), disable_notification: true, link_preview_options: { is_disabled: true } });
}
const ownerMsg = (env, text) => tg(env, "sendMessage", { chat_id: env.OWNER_ID, parse_mode: "HTML", disable_notification: true, text });

// 5 "original" (internet/sources se) lines — AI sirf chunta hai
async function scoutOrig(env, run) {
  const seen = new Set((await jget(env, "scs")) || []);
  const bank = {}, dup = new Set(), cands = [];
  for (const c of run.cands) {
    const h = hash32(normK(c.text));
    if (seen.has(h) || dup.has(h)) continue;
    if (!(c.cat in bank)) bank[c.cat] = new Set((await getLines(env, c.cat)).map((l) => hash32(normK(l))));
    if (bank[c.cat].has(h)) continue;
    dup.add(h); c.h = h; cands.push(c);
  }
  const max = SCOUT_MAX;
  const perCat = run.only ? max : 2;
  const chosen = [];
  let ai = false, why = "";
  if (cands.length) {
    let ex = "";
    for (const k of [...new Set(cands.map((c) => c.cat))]) ex += `[${k}]\n` + (await bankSamples(env, k, 6)).map((x) => "- " + x).join("\n") + "\n";
    const rk = await llmRank(env, cands.slice(0, 160), max, ex);
    if (rk.picks && rk.picks.length) {
      ai = true;
      const sorted = rk.picks.sort((a, b) => b.score - a.score);
      const take = (cap, minScore) => {
        for (const p of sorted) {
          if (chosen.length >= max) return;
          const c = cands[p.id];
          if (!c || p.score < minScore || chosen.includes(c) || chosen.filter((x) => x.cat === c.cat).length >= cap) continue;
          chosen.push(c);
        }
      };
      if (run.only) take(max, 1); else { take(1, 5); take(2, 5); take(2, 1); take(3, 1); take(max, 1); }
    } else why = rk.err || "AI ne kuch nahi chuna";
    if (!ai) {
      const cnt = {};
      for (const c of shuffle([...cands])) {
        if ((cnt[c.cat] || 0) >= (run.only ? max : 2) || c.text.length > 170) continue;
        cnt[c.cat] = (cnt[c.cat] || 0) + 1; chosen.push(c);
        if (chosen.length >= max) break;
      }
    }
  }
  const logTxt = run.log.join("\n");
  await ownerMsg(env, chosen.length
    ? `📚 <b>Original lines:</b> ${chosen.length} picks (${cands.length} mili)\n${ai ? "🤖 AI ne sirf chuna, text original hai." : "🎲 Random pick (AI: " + esc(why || "off") + ")"}\n\n<code>${esc(logTxt)}</code>`
    : `📚 <b>Original lines:</b> kuch nahi mila 😕\n\n<code>${esc(logTxt)}</code>\n\n/find test se sources check kar.`);
  for (const c of chosen) {
    await sendCard(env, { text: c.text, uid: 0, name: "Scout", scout: 1, cat: c.cat, by: c.by, src: c.src, url: c.url, ai });
    seen.add(c.h);
  }
  run.sent += chosen.length;
  await jput(env, "scs", [...seen].slice(-2500));
}

// 5 AI-written lines — bank ki asli lines dekh ke, usi style mein
async function scoutAI(env, run) {
  const c = await getCats(env);
  const slots = aiSlots(run.only, 6).filter((s) => has(c.cats, s.cat)); // 6 maange, jo reject ho unki jagah 5 poore ho jayein
  if (!slots.length) { await ownerMsg(env, "✨ AI lines: is category ka bank nahi mila."); return; }
  let ex = "";
  for (const k of [...new Set(slots.map((s) => s.cat))]) ex += `\n[${k}] real lines from our bank:\n` + (await bankSamples(env, k, 10)).map((x) => "- " + x).join("\n") + "\n";
  const spec = slots.map((s, i) => `${i + 1}) category=${s.cat}; mood=${s.mood}; ${NEEDS_T.has(s.cat) ? "include {t} exactly once (placeholder for the tagged person's name, like in the examples)" : "do NOT use {t}"}`).join("\n");
  const prompt =
    `You write lines for "Baklol Bot", a Telegram fun bot used in Indian college-age friend groups. Language: Roman Hinglish (Hindi in English letters), exactly how a desi friend texts.\n` +
    `Study the REAL lines below and match their voice, rhythm, slang, humour level and emoji habits. Do NOT copy or lightly rephrase them; invent fresh ideas.\n${ex}\n` +
    `Write ONE new line for each spec:\n${spec}\n\n` +
    `Quality rules:\n` +
    `- Must sound human and specific, like a witty friend, NOT like an AI quote generator. No "journey of life" / "never give up" cliches, no moral lecture, no "Remember:" openers.\n` +
    `- Use everyday desi details when they fit (chai, tuition, result, OTP, gharwale, rishtedar, hostel/mess, reels, crush, EMI, cricket, Bollywood, board exams, sharma ji ka beta) but give every line a DIFFERENT angle.\n` +
    `- Shayari = 2 short rhyming lines joined with ", " with the punch/twist in line 2. Funny, dark, love and breakup moods are all welcome.\n` +
    `- Vary length and structure. Max 2 emoji. Max 180 characters. No hashtags, links or @.\n` +
    `- Strictly avoid: religion, caste, politics, real people, sexual content, gaali/slurs, self-harm.\n` +
    `Return ONLY JSON: {"lines":[{"i":1,"text":"..."}]}`;
  const g = await gemini(env, prompt, { temp: 1 });
  if (!g.ok) { await ownerMsg(env, `✨ <b>AI lines</b> nahi ban payi: ${esc(g.why)}`); return; }
  let arr = [];
  try { arr = (JSON.parse(g.text).lines || []); } catch { await ownerMsg(env, "✨ AI ka JSON samajh nahi aaya, dobara /find ai try kar."); return; }
  const seen = new Set((await jget(env, "scs")) || []);
  const bank = {};
  let n = 0;
  const mk = [];
  for (const it of arr) {
    const s = slots[(+it.i || 0) - 1];
    if (!s || !it.text) continue;
    let t = String(it.text).replace(/\s+/g, " ").trim();
    if (NEEDS_T.has(s.cat) && !t.includes("{t}")) t = "{t}, " + t;
    if (!aiOk(t, s.cat)) continue;
    const h = hash32(normK(t));
    if (!(s.cat in bank)) bank[s.cat] = new Set((await getLines(env, s.cat)).map((l) => hash32(normK(l))));
    if (seen.has(h) || bank[s.cat].has(h)) continue;
    mk.push({ s, t, h });
  }
  mk.splice(5);
  await ownerMsg(env, `✨ <b>AI-written lines:</b> ${mk.length} (tumhari bank ki style pe, Edit karke polish kar sakte ho)`);
  for (const x of mk) {
    await sendCard(env, { text: x.t, uid: 0, name: "AI", scout: 1, gen: 1, cat: x.s.cat, mood: x.s.mood.split(" (")[0], by: "", src: "", url: "", ai: true });
    seen.add(x.h); n++;
  }
  run.sent += n; run.usedAI = true;
  await jput(env, "scs", [...seen].slice(-2500));
}

async function scoutDone(env, st, run) {
  st.run = null;
  st.last = { t: Date.now(), n: run.sent };
  if (run.mode === "auto") st.next = Date.now() + (run.sent ? 22 : 6) * 3600e3;
  await jput(env, "sc", st);
}

async function scoutSlotWithRetry(env, s) {
  const bad = (e) => ({ c: [], log: `${s.cat}: error ${String(e && e.message || e).slice(0, 60)}` });
  let r = await fetchSlot(env, s).catch(bad);
  const tried = [s.src];
  for (let k = 0; k < 2 && r.c.length < 3; k++) {
    const alts = SCOUT[s.cat].src.filter((x) => !tried.includes(x));
    if (!alts.length) break;
    const alt = pickR(Math.random, alts); tried.push(alt);
    const r2 = await fetchSlot(env, { cat: s.cat, src: alt }).catch(bad);
    r = { c: [...r.c, ...r2.c], log: r.log + " → " + r2.log };
  }
  return r;
}

async function scoutStep(env) {
  if (!env.OWNER_ID) return;
  const st = (await jget(env, "sc")) || {};
  if (hasDB(env) && st.dbc !== istDay()) { // roz ek baar: 120 din se purane events hata do
    st.dbc = istDay();
    await jput(env, "sc", st);
    try { await dbInit(env); await env.DB.prepare("DELETE FROM events WHERE day < ?").bind(dayAgo(120)).run(); } catch {}
  }
  if (!st.run) {
    if (st.off || (st.next && Date.now() < st.next)) return;
    await scoutStart(env, st, "auto", null, { orig: true, ai: true });
    return;
  }
  const run = st.run;
  if (Date.now() - run.t0 > 2 * 3600e3) { st.run = null; st.next = Date.now() + 6 * 3600e3; await jput(env, "sc", st); return; }
  try {
    if (run.stage === "fetch") {
      if (run.i < run.plan.length) {
        const batch = run.plan.slice(run.i, run.i + 2);
        const res = await Promise.all(batch.map((s) => scoutSlotWithRetry(env, s)));
        for (const r of res) { run.cands.push(...r.c); run.log.push(r.log); }
        run.i += batch.length;
        await jput(env, "sc", st);
        return;
      }
      run.stage = "orig";
    }
    if (run.stage === "orig") {
      await scoutOrig(env, run);
      if (run.ai) { run.stage = "ai"; run.cands = []; await jput(env, "sc", st); return; }
      return scoutDone(env, st, run);
    }
    if (run.stage === "ai") {
      await scoutAI(env, run);
      return scoutDone(env, st, run);
    }
    st.run = null; await jput(env, "sc", st);
  } catch (e) {
    run.err = (run.err || 0) + 1;
    if (run.err >= 3) {
      st.run = null; st.next = Date.now() + 6 * 3600e3;
      await tg(env, "sendMessage", { chat_id: env.OWNER_ID, text: "⚠️ Scout fail ho gaya: " + String(e && e.message || e).slice(0, 200) });
    }
    await jput(env, "sc", st);
  }
}

async function scoutCmd(env, args, say) {
  const a = args.trim().toLowerCase();
  const st = (await jget(env, "sc")) || {};
  if (a === "on" || a === "off") { st.off = a === "off"; await jput(env, "sc", st); return say(a === "off" ? "⏸ Auto scout band. (/find se manual chala sakte ho)" : "▶️ Auto scout on (roz ek baar)."); }
  if (a === "status") {
    const seen = ((await jget(env, "scs")) || []).length;
    return say(`🔎 <b>Scout status</b>\nAuto: ${st.off ? "OFF" : "ON"}\nRun: ${st.run ? `chal raha (${st.run.stage})` : "idle"}\nAgla auto run: ${st.next ? fmtDate(st.next) + " " + new Date(st.next).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }) : "jaldi"}\nPichla: ${st.last ? `${st.last.n} cards` : "—"}\nDekhi hui lines: ${seen}\nGemini key: ${env.GEMINI_API_KEY ? "✅" : "❌ (bina key ke AI lines nahi banengi)"} • Model: ${esc(env.MODEL_NAME || "gemini-3.5-flash-lite")}`);
  }
  if (a === "test") {
    const out = [];
    const t = [
      { cat: "test", src: wq("Swami Vivekananda") }, { cat: "test", src: hw("मिर्ज़ा ग़ालिब") }, { cat: "test", src: hw("गुलज़ार") },
      { cat: "test", src: wq("Sachin Tendulkar") }, { cat: "test", src: film("Sholay") },
    ];
    for (const s of t) { try { const r = await fetchSlot(env, s); out.push((r.c.length ? "✅ " : "❌ ") + r.log.replace("test: ", "")); } catch (e) { out.push("❌ " + String(e && e.message || e).slice(0, 60)); } }
    const g = await gemini(env, 'Reply with JSON {"ok":true}');
    out.push(g.ok ? `✅ Gemini (${esc(g.model)}) chal raha` : `❌ Gemini: ${esc(g.why)}`);
    return say("🔎 <b>Scout test</b>\n" + out.join("\n"));
  }
  if (st.run) return say(`⏳ Ek scout run chal raha hai (${st.run.stage}). Cards aane do.`);
  let only = null, flags = { orig: true, ai: true }, label = "5 original + 5 AI-written";
  if (a === "ai") { flags = { orig: false, ai: true }; label = "5 AI-written"; }
  else if (a === "orig") { flags = { orig: true, ai: false }; label = "5 original"; }
  else if (a) {
    if (has(MOODS, a)) { only = a; label = `/${a} ke 5 AI-written` + (has(SCOUT, a) ? " + 5 original" : ""); if (!has(SCOUT, a)) flags = { orig: false, ai: true }; }
    else return say(`Aise likh:\n/find — 5 original + 5 AI-written\n/find ai — sirf AI-written\n/find orig — sirf original\n/find shayari — ek category pe\n/find test • /find status • /find on|off\n\nCategories: ${Object.keys(MOODS).join(", ")}`);
  }
  const ok = await scoutStart(env, st, "manual", only, flags);
  return say(ok ? `🔎 Scout shuru (${label})! Har line alag message mein aayegi, ~5-10 minute lagenge (cron har minute chalta hai).` : "❌ Is category ka bank bot mein nahi mila.");
}

// ---------- users, groups & usage stats (D1) ----------
// D1 free plan: 100k rows write/din. KV free plan sirf 1000 writes/din hai, isliye per-command stats KV mein nahi rakhte.
let DBREADY = false;
const hasDB = (env) => !!(env.DB && env.DB.prepare);
async function dbInit(env) {
  if (DBREADY) return;
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS users (uid INTEGER PRIMARY KEY, name TEXT, un TEXT, lang TEXT, first_seen INTEGER, last_seen INTEGER, started INTEGER DEFAULT 0, cmds INTEGER DEFAULT 0, src TEXT)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS chats (cid INTEGER PRIMARY KEY, title TEXT, type TEXT, first_seen INTEGER, last_seen INTEGER, cmds INTEGER DEFAULT 0, active INTEGER DEFAULT 1)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS events (ts INTEGER, day TEXT, hr INTEGER, uid INTEGER, cid INTEGER, ctype TEXT, cmd TEXT)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS ev_day ON events(day)"),
  ]);
  DBREADY = true;
}
const fmtD = (ms) => (ms ? new Date(ms).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" }) : "—");
const fmtDT = (ms) => new Date(ms).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const dayAgo = (n) => new Date(Date.now() + 19800000 - n * 86400000).toISOString().slice(0, 10);
const cut = (s, n) => Array.from(String(s || "")).slice(0, n).join("");
const uref = (id, name, un) => `<b>${esc(cut(name, 30) || "user")}</b>${un ? " @" + esc(un) : ""}`; // link nahi: deleted/blocked user ka link poora message fail kar deta hai
const ulink = (id, name, un) => `<a href="tg://user?id=${id}">${esc(cut(name, 30) || "user")}</a>${un ? " @" + esc(un) : ""}`; // sirf abhi bot use karne wale ke liye
const plain = (t) => String(t).replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
// HTML reject ho jaye toh plain text mein bhej do (error ke saath), taaki kabhi chup na rahe
async function tgSafe(env, method, body) {
  const r = await tg(env, method, body);
  let j = null;
  try { j = await r.clone().json(); } catch {}
  if (j && !j.ok && body.parse_mode) {
    const { parse_mode, ...rest } = body;
    return tg(env, method, { ...rest, text: plain(body.text).slice(0, 3900) + "\n\n⚠️ Formatting error: " + String(j.description || "").slice(0, 120) });
  }
  return r;
}
const botId = (env) => parseInt(String(env.BOT_TOKEN || "").split(":")[0]) || 0;

async function trackUpdate(u, env) {
  let from, chat, cmd = "", param = "";
  if (u.inline_query) { from = u.inline_query.from; chat = { id: 0, type: "inline" }; cmd = "inline"; }
  else if (u.message) {
    const m = u.message;
    from = m.from; chat = m.chat;
    if (!from || !chat) return;
    const bid = botId(env);
    if (m.new_chat_members && bid && m.new_chat_members.some((x) => x.id === bid)) return botAdded(env, m);
    if (m.left_chat_member && bid && m.left_chat_member.id === bid) return botRemoved(env, m);
    if (!m.text) return;
    const x = m.text.match(/^\/(\w+)(?:@(\w+))?(?:\s+([\s\S]*))?$/);
    if (!x) return;
    if (x[2] && env.BOT_USERNAME && x[2].toLowerCase() !== env.BOT_USERNAME.toLowerCase()) return;
    cmd = x[1].toLowerCase();
    param = cmd === "start" ? (x[3] || "").trim().slice(0, 60) : "";
    if (!RESERVED.has(cmd) && !CUSTOM_CMDS.has(cmd)) {
      const c = await getCats(env);
      if (!has(c.cats, cmd) && !has(c.alias, cmd)) return; // doosre bots ki commands count nahi
    }
  } else return;
  if (!from || from.is_bot || isOwner(env, from.id)) return;
  const priv = chat.type === "private";
  const now = Date.now();

  if (!hasDB(env)) { // D1 nahi hai: sirf naye user/group ka alert (KV se)
    if (priv && (await env.KV.get("usr:" + from.id)) === null) await newUserAlert(env, from, param, null);
    else if (!priv && chat.id && (await env.KV.get("grp:" + chat.id)) === null) {
      await env.KV.put("grp:" + chat.id, "1");
      await ownerMsg(env, `🆕 <b>Naye group mein bot use hua</b>\n🏘 ${esc(chat.title || "")} (<code>${chat.id}</code>)\nUser: ${ulink(from.id, from.first_name, from.username)}`);
    }
    return;
  }
  await dbInit(env);
  const [ru, rc] = await env.DB.batch([
    env.DB.prepare("SELECT started FROM users WHERE uid=?").bind(from.id),
    env.DB.prepare("SELECT cid FROM chats WHERE cid=?").bind(chat.id || -1),
  ]);
  const urow = ru.results && ru.results[0];
  let newStart = priv && (!urow || !urow.started);
  if (newStart && (await env.KV.get("usr:" + from.id)) !== null) newStart = false; // D1 se pehle ka purana user, alert nahi
  const newGroup = !priv && chat.id && chat.type !== "inline" && !(rc.results && rc.results[0]);
  const st = [
    env.DB.prepare("INSERT INTO users(uid,name,un,lang,first_seen,last_seen,started,cmds,src) VALUES(?,?,?,?,?,?,?,1,?) ON CONFLICT(uid) DO UPDATE SET name=excluded.name, un=excluded.un, lang=COALESCE(NULLIF(excluded.lang,''), lang), last_seen=excluded.last_seen, started=MAX(started, excluded.started), cmds=cmds+1, src=COALESCE(NULLIF(src,''), excluded.src)")
      .bind(from.id, from.first_name || "", from.username || "", from.language_code || "", now, now, priv ? 1 : 0, param || ""),
    env.DB.prepare("INSERT INTO events(ts,day,hr,uid,cid,ctype,cmd) VALUES(?,?,?,?,?,?,?)")
      .bind(now, istDay(), new Date(now + 19800000).getUTCHours(), from.id, chat.id || 0, chat.type, cmd),
  ];
  if (!priv && chat.id)
    st.push(env.DB.prepare("INSERT INTO chats(cid,title,type,first_seen,last_seen,cmds,active) VALUES(?,?,?,?,?,1,1) ON CONFLICT(cid) DO UPDATE SET title=excluded.title, last_seen=excluded.last_seen, cmds=cmds+1, active=1")
      .bind(chat.id, chat.title || "", chat.type, now, now));
  await env.DB.batch(st);
  if (newStart) await newUserAlert(env, from, param, true);
  if (newGroup) await ownerMsg(env, `🆕 <b>Naye group mein bot use hua</b>\n🏘 ${esc(chat.title || "")} (<code>${chat.id}</code>) • ${esc(chat.type)}\nUser: ${ulink(from.id, from.first_name, from.username)}`);
}

async function newUserAlert(env, from, param, db) {
  let total = "";
  if (db) {
    const r = await env.DB.batch([
      env.DB.prepare("SELECT COUNT(*) c FROM users WHERE started=1"),
      env.DB.prepare("SELECT COUNT(*) c FROM users WHERE started=1 AND first_seen>=?").bind(Date.parse(istDay() + "T00:00:00+05:30")),
    ]);
    total = `\n📊 Total started users: <b>${r[0].results[0].c}</b> (aaj +${r[1].results[0].c})`;
  }
  await ownerMsg(env, `🆕 <b>Naya user ne bot start kiya!</b>\n👤 ${ulink(from.id, from.first_name, from.username)}\n🆔 <code>${from.id}</code>${from.language_code ? " • 🌐 " + esc(from.language_code) : ""}${param ? "\n🔗 Start param: <code>" + esc(param) + "</code>" : ""}\n🕐 ${fmtDT(Date.now())}${total}`);
}

async function botAdded(env, m) {
  const ch = m.chat, by = m.from;
  if (hasDB(env)) {
    await dbInit(env);
    await env.DB.prepare("INSERT INTO chats(cid,title,type,first_seen,last_seen,cmds,active) VALUES(?,?,?,?,?,0,1) ON CONFLICT(cid) DO UPDATE SET title=excluded.title, active=1")
      .bind(ch.id, ch.title || "", ch.type, Date.now(), Date.now()).run();
  }
  let n = "";
  const r = await (await tg(env, "getChatMemberCount", { chat_id: ch.id })).json().catch(() => null);
  if (r && r.ok) n = ` • 👥 ${r.result} members`;
  await ownerMsg(env, `➕ <b>Bot naye group mein add hua!</b>\n🏘 ${esc(ch.title || "")} (<code>${ch.id}</code>)${n}\nAdd kiya: ${by ? ulink(by.id, by.first_name, by.username) : "?"}`);
}
async function botRemoved(env, m) {
  if (hasDB(env)) { await dbInit(env); await env.DB.prepare("UPDATE chats SET active=0 WHERE cid=?").bind(m.chat.id).run(); }
  await ownerMsg(env, `➖ <b>Bot group se hata diya gaya</b>\n🏘 ${esc(m.chat.title || "")} (<code>${m.chat.id}</code>)`);
}

const NODB = "⚠️ Ye feature D1 database maangta hai (free). Setup:\n1) Cloudflare dashboard → Storage &amp; Databases → D1 SQL Database → Create → naam <code>baklol-db</code>\n2) Database ID copy kar\n3) GitHub repo ki <code>wrangler.jsonc</code> mein ye add kar (kisi doosri key ke baad comma laga ke):\n<code>\"d1_databases\": [{\"binding\": \"DB\", \"database_name\": \"baklol-db\", \"database_id\": \"YAHAN-ID\"}]</code>\n4) Commit → build pass hone do. Tables bot khud bana lega.";

const SORTS = { n: ["first_seen DESC", "🆕 Newest"], a: ["cmds DESC", "🔥 Active"], r: ["last_seen DESC", "👁 Recent"] };
async function listText(env, kind, sort, page) {
  if (!hasDB(env)) return { text: NODB, rows: [] };
  await dbInit(env);
  const PS = 10;
  const tbl = kind === "g" ? "chats" : "users";
  const where = kind === "g" ? "" : "WHERE started=1";
  const [tot, rows] = await env.DB.batch([
    env.DB.prepare(`SELECT COUNT(*) c FROM ${tbl} ${where}`),
    env.DB.prepare(`SELECT * FROM ${tbl} ${where} ORDER BY ${SORTS[sort][0]} LIMIT ${PS} OFFSET ${page * PS}`),
  ]);
  const total = tot.results[0].c;
  const lines = rows.results.map((r, i) => kind === "g"
    ? `${page * PS + i + 1}. <b>${esc(cut(r.title || "group", 30))}</b> <code>${r.cid}</code>${r.active ? "" : " ❌ removed"}\n   📅 ${fmtD(r.first_seen)} • 👁 ${fmtD(r.last_seen)} • ⌨️ ${r.cmds}`
    : `${page * PS + i + 1}. ${uref(r.uid, r.name, r.un)} <code>${r.uid}</code>\n   📅 ${fmtD(r.first_seen)} • 👁 ${fmtD(r.last_seen)} • ⌨️ ${r.cmds}${r.src ? " • 🔗 " + esc(r.src) : ""}`);
  const head = kind === "g" ? `🏘 <b>Groups</b> (${total})` : `👥 <b>Users</b> — bot start kiye hue (${total})`;
  const pages = Math.max(1, Math.ceil(total / PS));
  const nav = [];
  if (page > 0) nav.push(B("⬅️", `ls:${kind}${sort}${page - 1}`));
  nav.push(B(`${page + 1}/${pages}`, `ls:${kind}${sort}${page}`));
  if ((page + 1) * PS < total) nav.push(B("➡️", `ls:${kind}${sort}${page + 1}`));
  const sorts = Object.entries(SORTS).map(([k, v]) => B((k === sort ? "• " : "") + v[1], `ls:${kind}${k}0`));
  return { text: `${head} • ${SORTS[sort][1]}\n\n${lines.join("\n") || "Abhi koi nahi."}`, rows: [nav, sorts, [B("📊 Stats", "st:7"), B("🛠 Panel", "pn:m")]] };
}

const bars = (n, max) => "▇".repeat(Math.max(n ? 1 : 0, Math.round((n / (max || 1)) * 10)));
async function statsText(env, p) {
  if (!hasDB(env)) return { text: NODB, rows: [] };
  await dbInit(env);
  const days = p === "all" ? 0 : p === "today" ? 1 : parseInt(p) || 7;
  const d0 = days ? dayAgo(days - 1) : "0000-00-00";
  const t0 = days ? Date.parse(d0 + "T00:00:00+05:30") : 1;
  const q = (s, ...b) => env.DB.prepare(s).bind(...b);
  const r = await env.DB.batch([
    q("SELECT COUNT(*) c, SUM(started) s FROM users"),
    q("SELECT COUNT(*) c FROM users WHERE started=1 AND first_seen>=?", t0),
    q("SELECT COUNT(DISTINCT uid) c FROM events WHERE day>=?", d0),
    q("SELECT COUNT(*) c, SUM(active) a FROM chats"),
    q("SELECT COUNT(*) c FROM chats WHERE first_seen>=?", t0),
    q("SELECT COUNT(DISTINCT cid) c FROM events WHERE day>=? AND ctype NOT IN ('private','inline')", d0),
    q("SELECT ctype, COUNT(*) c FROM events WHERE day>=? GROUP BY ctype", d0),
    q("SELECT cmd, COUNT(*) c FROM events WHERE day>=? GROUP BY cmd ORDER BY c DESC LIMIT 10", d0),
    q("SELECT day, COUNT(*) c, COUNT(DISTINCT uid) u FROM events WHERE day>=? GROUP BY day ORDER BY day DESC LIMIT 7", d0),
    q("SELECT hr, COUNT(*) c FROM events WHERE day>=? GROUP BY hr ORDER BY c DESC LIMIT 3", d0),
    q("SELECT e.uid, u.name, u.un, COUNT(*) c FROM events e LEFT JOIN users u ON u.uid=e.uid WHERE e.day>=? GROUP BY e.uid ORDER BY c DESC LIMIT 5", d0),
    q("SELECT e.cid, ch.title, COUNT(*) c FROM events e LEFT JOIN chats ch ON ch.cid=e.cid WHERE e.day>=? AND e.ctype NOT IN ('private','inline') GROUP BY e.cid ORDER BY c DESC LIMIT 5", d0),
    q("SELECT COUNT(DISTINCT uid) c FROM events WHERE day>=?", dayAgo(0)),
    q("SELECT COUNT(DISTINCT uid) c FROM events WHERE day>=?", dayAgo(6)),
    q("SELECT COUNT(DISTINCT uid) c FROM events WHERE day>=?", dayAgo(29)),
  ]);
  const g = (i) => r[i].results;
  const u = g(0)[0], ch = g(3)[0];
  const byType = {};
  let evTotal = 0;
  for (const x of g(6)) { byType[x.ctype] = x.c; evTotal += x.c; }
  const grpEv = evTotal - (byType.private || 0) - (byType.inline || 0);
  const trend = g(8).slice().reverse();
  const mx = Math.max(1, ...trend.map((x) => x.c));
  const [pu, pg, sgp] = await Promise.all([
    env.KV.list({ prefix: "p:u:", limit: 1000 }), env.KV.list({ prefix: "p:g:", limit: 1000 }), env.KV.list({ prefix: "sg:", limit: 1000 }),
  ]);
  const label = days === 0 ? "All time" : days === 1 ? "Aaj" : `Last ${days} din`;
  const text =
    `📊 <b>Bot stats — ${label}</b>\n\n` +
    `👥 <b>Users:</b> ${u.s || 0} started (+${g(1)[0].c} naye) • ${u.c - (u.s || 0)} sirf group se\n` +
    `🔥 Active: ${g(2)[0].c} • DAU ${g(12)[0].c} • WAU ${g(13)[0].c} • MAU ${g(14)[0].c}\n` +
    `🏘 <b>Groups:</b> ${ch.c} (${ch.a || 0} active, +${g(4)[0].c} naye) • ${g(5)[0].c} mein use hua\n\n` +
    `⌨️ <b>Commands:</b> ${evTotal}\nPrivate ${byType.private || 0} • Group ${grpEv} • Inline ${byType.inline || 0}\n\n` +
    `🏆 <b>Top commands</b>\n${g(7).map((x) => `${x.cmd === "inline" ? "inline (@bot)" : "/" + esc(x.cmd)} — ${x.c}`).join("\n") || "—"}\n\n` +
    `📈 <b>Din ke hisaab se</b> (cmds / users)\n${trend.map((x) => `${x.day.slice(5)} ${bars(x.c, mx)} ${x.c}/${x.u}`).join("\n") || "—"}\n\n` +
    `⏰ Peak time (IST): ${g(9).map((x) => `${x.hr}:00 (${x.c})`).join(", ") || "—"}\n\n` +
    `🥇 <b>Top users</b>\n${g(10).map((x) => `${uref(x.uid, x.name, x.un)} — ${x.c}`).join("\n") || "—"}\n\n` +
    `🏘 <b>Top groups</b>\n${g(11).map((x) => `${esc(cut(x.title || String(x.cid), 30))} — ${x.c}`).join("\n") || "—"}\n\n` +
    `💎 Premium: ${pu.keys.length} personal • ${pg.keys.length} group\n💡 Pending suggestions: ${sgp.keys.length}`;
  const per = ["today", "7", "30", "all"].map((k) => B(k === String(p) ? "• " + k : k, "st:" + k));
  return { text, rows: [per, [B("👥 Users", "ls:un0"), B("🏘 Groups", "ls:gn0")], [B("🛠 Panel", "pn:m")]] };
}

async function userDetail(env, id) {
  if (!hasDB(env)) return NODB;
  await dbInit(env);
  const [ur, cm] = await env.DB.batch([
    env.DB.prepare("SELECT * FROM users WHERE uid=?").bind(id),
    env.DB.prepare("SELECT cmd, COUNT(*) c FROM events WHERE uid=? GROUP BY cmd ORDER BY c DESC LIMIT 8").bind(id),
  ]);
  const r = ur.results[0];
  if (!r) return "Ye user list mein nahi mila.";
  return `👤 ${uref(r.uid, r.name, r.un)} <code>${r.uid}</code>\n🌐 ${esc(r.lang || "—")} • ${r.started ? "bot start kiya" : "sirf group se"}\n📅 Pehli baar: ${r.first_seen ? fmtDT(r.first_seen) : "—"}\n👁 Last: ${r.last_seen ? fmtDT(r.last_seen) : "—"}\n⌨️ Commands: ${r.cmds}${r.src ? "\n🔗 Src: " + esc(r.src) : ""}\n\n🏆 ${cm.results.map((x) => `/${esc(x.cmd)} ${x.c}`).join(" • ") || "—"}`;
}

// purane (D1 se pehle ke) users ko D1 list mein lao — 40 ek baar mein
async function syncUsers(env, say) {
  if (!hasDB(env)) return say(NODB);
  await dbInit(env);
  const cur = await env.KV.get("syn:cur");
  const L = await env.KV.list({ prefix: "usr:", limit: 40, ...(cur ? { cursor: cur } : {}) });
  let n = 0;
  for (const k of L.keys) {
    const id = parseInt(k.name.slice(4));
    if (!id) continue;
    const ex = await env.DB.prepare("SELECT uid FROM users WHERE uid=?").bind(id).first();
    if (ex) continue;
    const info = await (await tg(env, "getChat", { chat_id: id })).json().catch(() => null);
    const ch = info && info.ok ? info.result : {};
    await env.DB.prepare("INSERT OR IGNORE INTO users(uid,name,un,lang,first_seen,last_seen,started,cmds,src) VALUES(?,?,?,?,0,0,1,0,'')").bind(id, ch.first_name || "", ch.username || "", "").run();
    n++;
  }
  if (L.list_complete) { await env.KV.delete("syn:cur"); return say(`✅ Sync poora. Is round mein ${n} purane users D1 mein aaye.\n/users se dekho.`); }
  await env.KV.put("syn:cur", L.cursor);
  return say(`⏳ ${n} users import hue. Abhi aur bache hain — /syncusers dobara bhejo.`);
}

// ---------- suggestions (/suggest) ----------
function sgCard(sid, rec) {
  if (rec.scout && rec.gen) {
    return {
      text: `✨ <b>AI-written</b> → /${esc(rec.cat)}${rec.mood ? " • " + esc(rec.mood) : ""}\n\n${esc(rec.text)}\n\n<i>🤖 Tumhari bank ki style pe AI ne likhi. Pasand na aaye toh Edit karo ya Reject.</i>`,
      rows: [[B("✅ Add → /" + rec.cat, `sgc:${sid}:${rec.cat}`)], [B("✏️ Edit", "sge:" + sid), B("📂 Other cat", "sga:" + sid)], [B("🗑 Reject", "sgx:" + sid)]],
    };
  }
  if (rec.scout) {
    const link = rec.url ? `<a href="${esc(rec.url)}">${esc(rec.src || "source")}</a>` : esc(rec.src || "");
    return {
      text: `📚 <b>Original pick</b> → /${esc(rec.cat)}\n\n${esc(rec.text)}\n\n${rec.by ? "✍️ " + esc(rec.by) + "\n" : ""}📎 ${link}\n<i>${rec.ai ? "🤖 AI ne sirf chuna, text original hai" : "🎲 Random pick (AI available nahi)"}</i>`,
      rows: [[B("✅ Add → /" + rec.cat, `sgc:${sid}:${rec.cat}`)], [B("✏️ Edit", "sge:" + sid), B("📂 Other cat", "sga:" + sid)], [B("🗑 Reject", "sgx:" + sid)]],
    };
  }
  return {
    text: `💡 <b>Nayi suggestion</b>\nFrom: ${esc(rec.name || "user")}${rec.un ? " @" + esc(rec.un) : ""} (<code>${rec.uid}</code>)${rec.gc ? "\nGroup: " + esc(rec.gc) : ""}\n\n${esc(rec.text)}`,
    rows: [[B("✏️ Edit", "sge:" + sid), B("➕ Add", "sga:" + sid)], [B("🗑 Reject", "sgx:" + sid)]],
  };
}

async function doSuggest(env, from, text, reply, chat) {
  if (!env.OWNER_ID) return reply("⚠️ Abhi suggestions on nahi hain.");
  const lines = String(text).split("\n").map(clean).filter(Boolean).slice(0, 10);
  if (!lines.length) return reply("Line khaali hai. Dobara bhej.");
  if (lines.some((l) => BAD.test(l))) return reply("❌ Links aur @username allowed nahi hain. Dobara bhej.");
  if (lines.some((l) => l.length < 6)) return reply("Line bahut chhoti hai, thodi achhi si line bhej 🙏");
  const sid = Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
  const rec = { text: lines.join("\n"), uid: from.id, name: from.first_name || "", un: from.username || "", gc: chat && chat.title ? String(chat.title).slice(0, 40) : "" };
  await env.KV.put("sg:" + sid, JSON.stringify(rec), { expirationTtl: 30 * 86400 });
  const card = sgCard(sid, rec);
  const r = await (await tg(env, "sendMessage", { chat_id: env.OWNER_ID, parse_mode: "HTML", text: card.text, reply_markup: KB(card.rows) })).json();
  if (!r.ok) return reply("⚠️ Suggestion abhi pahunch nahi paayi, thodi der baad try kar.");
  return reply(chat ? "✅ Suggestion owner ko bhej di! Add hui toh DM aayega (bot ko private mein ek baar /start kar le). Thanks 🙏" : "✅ Suggestion bhej di! Owner approve karega toh bank mein add ho jayegi. Thanks 🙏");
}

// ---------- owner panel (buttons) ----------
const MAIN = {
  text: "🛠 <b>Admin Panel</b>\nSab kuch buttons se kar sakte ho. (Purane text commands bhi chalte hain.)",
  rows: [
    [B("📚 Categories", "pn:c"), B("➕ New category", "pn:nc")],
    [B("💎 Premium", "pn:pm"), B("📢 Promo", "pn:pr")],
    [B("📊 Stats", "st:7"), B("👥 Users", "ls:un0"), B("🏘 Groups", "ls:gn0")],
    [B("🔎 Scout picks", "pn:sc"), B("🔄 Sync menu", "pn:sy")],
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
    // ----- users / stats -----
    case "ls": {
      const mm = String(a).match(/^([ug])([nar])(\d+)$/);
      if (!mm) return;
      try {
        const r = await listText(env, mm[1], mm[2], +mm[3]);
        return tgSafe(env, "editMessageText", { chat_id: chat, message_id: mid, text: r.text.slice(0, 4000), parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: KB(r.rows) });
      } catch (e) { return sendNew("❌ Error: " + esc(String(e && e.message || e).slice(0, 300))); }
    }
    case "st": {
      try {
        const r = await statsText(env, a);
        return tgSafe(env, "editMessageText", { chat_id: chat, message_id: mid, text: r.text.slice(0, 4000), parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: KB(r.rows) });
      } catch (e) { return sendNew("❌ Error: " + esc(String(e && e.message || e).slice(0, 300))); }
    }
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
      if (a === "sc") return edit(await run("find", ""), [[B("⬅️ Back", "pn:m")]]);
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
  try { await trackUpdate(u, env); } catch (e) { console.error("track error", e && e.stack ? e.stack : e); }
  return handleInner(u, env);
}
async function handleInner(u, env) {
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
    const grp = m.chat.type !== "private";
    if (m.from.is_bot || m.from.id === 1087968824) return send("Anonymous admin se suggest nahi hoga — Remain Anonymous off karke try kar 🙏", undefined, true);
    const rt = m.reply_to_message && m.reply_to_message.text ? m.reply_to_message.text : "";
    if (args) return doSuggest(env, m.from, args, (t) => send(t, grp ? undefined : null, true), grp ? m.chat : null);
    if (rt) return doSuggest(env, m.from, rt, (t) => send(t, grp ? undefined : null, true), grp ? m.chat : null);
    if (grp) return send("💡 Group mein aise suggest kar:\n<code>/suggest teri line yahan</code>\nYa kisi achhi line wale message pe reply karke /suggest.\n{t} = jo tag hoga uska naam. Gaali (maa-behen/jaati/dharm/sexual), links aur @user allowed nahi.", undefined, true);
    await setState(env, m.from.id, { a: "suggest" });
    return send(
      "💡 <b>Nayi line suggest karo</b>\nAb apni line bhej (ek message mein max 10 lines, ek line = ek suggestion).\n{t} likhega toh wahan tagged bande ka naam aayega.\nExample: <code>{t} tu toh chalta phirta meme hai 😂</code>\n\nRules: gaali-galoch (maa-behen/jaati/dharm/sexual) nahi, links aur @username nahi. Owner approve karega toh bank mein add hogi.\nCancel: /cancel",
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
    const safeSend = (r) => tgSafe(env, "sendMessage", { chat_id: m.chat.id, text: r.text.slice(0, 4000), parse_mode: "HTML", link_preview_options: { is_disabled: true }, ...(r.rows && r.rows.length ? { reply_markup: KB(r.rows) } : {}) });
    const failMsg = (e) => send("❌ Error: " + esc(String(e && e.message || e).slice(0, 300)), null, true);
    if (cmd === "users" || cmd === "groups") return listText(env, cmd === "groups" ? "g" : "u", "n", 0).then(safeSend).catch(failMsg);
    if (cmd === "stats") { const p = args.toLowerCase(); return statsText(env, p === "today" || p === "all" ? p : String(parseInt(p) || 7)).then(safeSend).catch(failMsg); }
    if (cmd === "user") return userDetail(env, parseInt(args)).then((t) => safeSend({ text: t })).catch(failMsg);
    if (cmd === "syncusers") return syncUsers(env, (t) => send(t, null, true));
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
      `/suggest — nayi line suggest karo (group ya private mein) 💡\n` +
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
    const p = pairParse(args, m);
    if (!p) return send("Aise likh: /sambandh Rahul Priya 💘\nYa: <code>/sambandh Rahul & Priya</code>\nYa kisi ke message par reply karke /sambandh (ya /sambandh Naam)");
    return send(sambandhText(p[0], p[1]));
  }

  if (cmd === "meter") {
    const t = target(m, args);
    return send(meterText(t.key, t.html), t.to);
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
    ctx.waitUntil((async () => { if (!(await bcastStep(env))) await scoutStep(env); })().catch((e) => console.error("cron error", e && e.stack ? e.stack : e)));
  },
};
