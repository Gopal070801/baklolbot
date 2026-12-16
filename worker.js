const SEED = {
  pelo: { title: "😈 Pelo", lines: [
    "{t} tu pura ka pura ullu ka pattha hai 🦉",
    "Abe {t}, tere jaisa nalayak maine aaj tak nahi dekha 😤",
    "{t} saale bakchod, dimaag ghar chhod aaya kya?",
    "Oye {t}, tu kamina hai kamina! 😂",
    "Chal be {t}, harami kahin ka 😏",
    "{t} tu toh chomu number 1 hai 🏆",
  ]},
  wah: { title: "🌟 Wah", lines: [
    "{t} tu toh heera hai heera! 💎",
    "{t} jaisa dost kismat walon ko milta hai ❤️",
    "{t} aaj tu full form mein hai, aag laga di! 🔥",
    "{t} legend hai legend, baaki sab side characters 😎",
  ]},
  fry: { title: "🔥 Fry", lines: [
    "{t} itna slow hai ki loading bhi isse jaldi ho jaati hai 🐌",
    "{t} ki selfie dekhke camera ne khud ko delete kar diya 📸",
    "{t} ka dimaag Google Maps jaisa hai, hamesha galat rasta batata hai 🗺️",
    "{t} ki battery aur himmat, dono hamesha 1% pe rehti hain 🔋",
  ]},
  pranam: { title: "🙏 Pranam", lines: [
    "Raam Raam {t} 🙏 aaj ka din mast jaye!",
    "Namaste {t}! Chai pi li ya abhi bhi so raha hai? ☕",
    "Good night {t} 🌙 so ja ab, kal phir bakchodi karenge",
  ]},
  shayari: { title: "💌 Shayari", lines: [
    "{t}, teri dosti ka asar kuch aisa hai, baaki sab phika lagta hai 💛",
    "Chai mein chini, dosti mein {t}... dono ke bina zindagi adhoori hai ☕",
    "Kuch log dil mein nahi, aadat mein hote hain... jaise {t} 😌",
  ]},
  solly: { title: "🥺 Solly", lines: [
    "{t}, maaf kar de yaar, galti ho gayi... agli baar bhi hogi 🙏😅",
    "Sorry {t} 🥺 ek chai meri taraf se?",
  ]},
  muthivation: { title: "🚀 Muthivation", lines: [
    "{t}, uth, chai pi, aur duniya hila de ☕🔥",
    "{t}, haar mat maan! Abhi toh picture shuru hui hai 🎬",
    "{t}, pehle padhai, phir mast... bas ye order ulta mat kar 📚😅",
  ]},
  aura: { title: "😎 Aura", lines: [
    "{t} ki entry pe +10000 aura 😎🗿",
    "Picture abhi baaki hai {t}! 🎬",
    "{t}, hero banne ke liye pehle zero banna padta hai 💪",
  ]},
  truth: { title: "👀 Truth", lines: [
    "{t}, sach bata: sabse zyada kisko stalk karta hai? 👀",
    "{t}, aakhri jhoot kab bola tha aur kisse?",
    "{t}, kaunsa message bhej kar bhi pachtaya hai?",
  ]},
  dare: { title: "💥 Dare", lines: [
    "{t}, apni sabse purani photo group mein bhej 📸",
    "{t}, 1 minute ka voice note bhej aur gaana gaa 🎤",
    "{t}, apna sabse embarrassing nickname bata 😂",
  ]},
};
const DESC = {
  pelo: "dost-wali tagdi gaali 😈",
  wah: "tareef, full pyaar 🌟",
  fry: "roast, jal jaaye bas 🔥",
  pranam: "namaste / good night 🙏",
  shayari: "dosti wali shayari 💌",
  solly: "maafi maangne ka style 🥺",
  muthivation: "motivation, desi tarike se 🚀",
  aura: "filmy dialogue, aura +10000 😎",
  truth: "sach bol, warna... 👀",
  dare: "himmat hai toh kar 💥",
};

// ---------- PREMIUM PLANS (yahan se price/limits badal sakte ho) ----------
const PLANS = {
  personal: { label: "Personal", icon: "👤", scope: "u", stars: 49, cmds: 5, lines: 100 },
  group: { label: "Group", icon: "👥", scope: "g", stars: 99, cmds: 15, lines: 100 },
  promax: { label: "Pro Max", icon: "👑", scope: "g", stars: 129, cmds: 50, lines: 500, unl: true },
};
const NOREFUND = "❌ <b>Non-refundable:</b> payment ke baad kisi bhi halat/circumstance mein refund nahi milega.";
const BATCH = 10; // broadcast: har minute itne users ko promo jaata hai
const CUSTOM_CMDS = new Set(["cadd", "cdel", "crm", "clist", "cshow"]);
const BAD = /(https?:\/\/|www\.|t\.me|tg:\/\/|@)/i;

const RESERVED = new Set(["start","help","id","please","wapas","optout","optin","sambandh","meter","premium","myplan","nopromo","yespromo","paysupport","terms","add","del","list","cats","newcat","rmcat","alias","title","export","set","sync","grant","revoke","refund","promo","promosend","promostat","promostop","cadd","cdel","crm","clist","cshow"]);
const OWNER_CMDS = new Set(["add","del","list","cats","newcat","rmcat","alias","title","export","set","sync","grant","revoke","refund","promo","promosend","promostat","promostop"]);
const MENU = [
  ["start", "👋 Bot ke baare mein"],
  ["premium", "💎 Premium — apni custom commands"],
  ["myplan", "📋 Mera plan (private chat)"],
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
const tg = (env, method, body) =>
  fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
  });
const jget = (env, k) => env.KV.get(k, "json");
const jput = (env, k, v) => env.KV.put(k, JSON.stringify(v));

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
  const body = esc(line);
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
const isOwnerOf = (rec, uid) => rec && String(rec.owner) === String(uid);
const anon = (m) => !!(m.sender_chat && m.sender_chat.id === m.chat.id);
const plansFor = (kind, rec) => (rec ? (rec.plan === "group" ? ["promax"] : []) : kind === "u" ? ["personal"] : ["group", "promax"]);

async function invoice(env, kind, id, plan) {
  const P = PLANS[plan];
  const r = await (await tg(env, "createInvoiceLink", {
    title: `Masti ${P.label}`.slice(0, 32),
    description: `Masti Bot ${P.label} premium: apni custom commands. 30 din, auto-renew. Non-refundable.`,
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

// payment ke baad buyer ko jaane wali poori info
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
    `\n<b>🛠 Commands</b>\n` +
    `/cadd naam — naya command banao / lines jodo\n` +
    `/clist — saare custom commands\n` +
    `/cshow naam — lines dekho\n` +
    `/cdel naam 3 5-8 — lines hatao\n` +
    `/crm naam — poora command hatao\n` +
    `/myplan — plan details (private chat mein)\n` +
    `/premium — status / upgrade\n\n` +
    `<b>📌 Example (ek hi message mein)</b>\n` +
    `<code>/cadd bakwas\n{t} aaj bohot udta hai\n{t} chai pila de yaar</code>\n` +
    `Phir <code>/bakwas</code> (reply ya naam ke saath) chalao.\n\n` +
    `<b>📋 Rules</b>\n` +
    `• ${kind === "u" ? "Ye commands bot ke private chat mein manage kar" : "Ye commands us group mein bhej jiske liye plan liya"}\n` +
    `• {t} = tagged bande ka naam\n` +
    `• Naam a-z, 0-9, _ (2-20 akshar)\n` +
    `• Links aur @username allowed nahi\n` +
    `• Maa-behen/jaati/dharm/sexual/spam lines = premium band, refund nahi`
  );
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

  if (renew) {
    await tg(env, "sendMessage", { chat_id: m.chat.id, parse_mode: "HTML", text: `🔄 ${P.label} renew ho gaya — ${fmtDate(exp)} tak.` });
  } else {
    const info = planInfo(P, kind, exp);
    const dm = await (await tg(env, "sendMessage", { chat_id: m.chat.id, parse_mode: "HTML", text: info })).json();
    if (kind === "g") {
      await tg(env, "sendMessage", {
        chat_id: id, parse_mode: "HTML",
        text: `🎉 <b>${P.icon} ${P.label} Premium</b> is group mein on ho gaya (${fmtDate(exp)} tak)!\n${mention(m.from)} ab is group ke custom commands control karega. Commands dekhne ke liye: /clist` +
          (dm.ok ? "\n(Poori details unke DM mein bhej di gayi hain.)" : ""),
      });
      if (!dm.ok) await tg(env, "sendMessage", { chat_id: id, parse_mode: "HTML", text: info });
    }
  }

  if (env.OWNER_ID)
    await tg(env, "sendMessage", {
      chat_id: env.OWNER_ID, parse_mode: "HTML",
      text: `💰 ${P.label} ${renew ? "renew" : "new"} • ${sp.total_amount}⭐ • user ${m.from.id}${m.from.username ? " @" + esc(m.from.username) : ""} • ${kind}:${id}\ncharge: <code>${esc(sp.telegram_payment_charge_id)}</code>`,
    });
}

async function callback(q, env) {
  const ans = (text, alert) => tg(env, "answerCallbackQuery", { callback_query_id: q.id, ...(text ? { text, show_alert: !!alert } : {}) });
  const mm = String(q.data || "").match(/^ack:(u|g):(-?\d+)$/);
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
  if (await getPrem(env, "u", m.from.id)) {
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
  if   if (kind === "g" && !isOwnerOf(rec, m.from.id)) {
    if (cmd === "cadd") return say(anon(m) ? "🕶️ Anonymous mode mein bot pehchaan nahi paata ki tu kaun hai. Admin settings mein 'Remain Anonymous' off karke dobara bhej." : "🔒 Lines sirf premium khareedne wala add kar sakta hai.");
    if (!anon(m) && !(await isAdmin(env, m.chat.id, m.from.id))) return say("🔒 Sirf premium khareedne wala ya group admin.");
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
    return say(`✅ ${kind}:${id} ko ${P.label} mila, ${d} din (${fmtDate(exp)} tak).`);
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
    return say("👆 Ye preview hai. Theek ho toh /promosend, warna dobara /promo.");
  }

  if (cmd === "promosend") {
    const d = await jget(env, "bd");
    if (!d) return say("Pehle /promo se draft bana.");
    const cur = await jget(env, "bc");
    if (cur && cur.status === "running") return say("Ek broadcast chal raha hai. /promostat ya /promostop.");
    await jput(env, "bc", { ...d, status: "running", cursor: null, sent: 0, fail: 0, skip: 0, started: Date.now() });
    return say(`🚀 Broadcast shuru. Har minute ~${BATCH} users ko jaata hai. /promostat se dekh.`);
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
      return say("Naam galat ya pehle se hai. Format: /newcat naam 😡 Title");
    c.cats[name] = { title: tail || name };
    await saveLines(env, name, []);
    await saveCats(env, c);
    await sync(env, c);
    return say(`✅ /${name} ban gaya. Ab /add ${name} se lines daal.`);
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
    if (!add.length) return say("Koi nayi line nahi mili. Format:\n/add pelo\n{t} line 1\n{t} line 2");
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
    if (!tail) return say("Format: /title pelo 😈 Naya Naam");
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

// ---------- main handler ----------
async function handle(u, env) {
  if (u.inline_query) return inline(u.inline_query, env);
  if (u.pre_checkout_query) return precheck(u.pre_checkout_query, env);
  if (u.callback_query) return callback(u.callback_query, env);
  const m = u.message;
  if (m && m.from && m.successful_payment) return paid(m, env);
  if (!m || !m.text || !m.from) return;
  const x = m.text.match(/^\/(\w+)(?:@(\w+))?(?:\s+([\s\S]*))?$/);
  if (!x) return;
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

  if (cmd === "id") return send(`Tera ID: <code>${m.from.id}</code>\nChat ID: <code>${m.chat.id}</code>`, null, true);

  if (OWNER_CMDS.has(cmd)) {
    if (String(m.from.id) !== String(env.OWNER_ID)) {
      if (m.chat.type !== "private") return;
      return send(
        (env.OWNER_ID ? "🔒 Ye commands sirf owner ke liye hain." : "⚠️ OWNER_ID secret set nahi hai.") +
          `\nTera ID: <code>${m.from.id}</code>\nOWNER_ID secret mein yahi number daal ke Deploy kar.`,
        null, true
      );
    }
    if (m.chat.type !== "private") return send("Ye commands sirf private chat mein chalte hain.", null, true);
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
    out.push("💎 Kharidne/upgrade: /premium");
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
        (mine ? "Manage: /cadd /clist /cshow /cdel /crm\nDetails: /myplan (private mein)" : "Is group mein premium pehle se chalu hai. /clist se custom commands dekh sakte ho.");
      if (plans.length) txt += `\n\n⬆️ Pro Max upgrade: ${price(env, PLANS.promax)}⭐/month. Upgrade ke baad purana Group subscription Telegram ki Stars subscriptions list se cancel kar dena, warna dono kat-te rahenge.\n${NOREFUND}`;
    } else {
      txt = `💎 <b>Masti Premium</b>\nApni custom commands banao, jo tere hi lines se chalengi.\n\n${planText(env)}\n\n🚫 Premium users ko sponsored promo messages nahi aate.\n` +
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
      `👋 <b>Namaste! Main Masti Bot hoon</b> 😎\n` +
      `Group ki bakchodi ka official thekedar. Kisi ko tag karo, main ek mast line maar dunga.\n\n` +
      `<b>🎭 Commands</b>\n${rows}\n\n` +
      `<b>🎲 Extra</b>\n` +
      `/meter — aaj ka pagalpan, aalas, ishq, akal meter\n` +
      `/sambandh — do naam ka ship % 💘\n` +
      `/premium — apni custom commands banao 💎\n` +
      `/myplan — mera plan (private mein)\n\n` +
      `<b>📌 Use kaise kare</b>\n` +
      `1️⃣ Kisi ke message pe reply karke: <code>/fry</code>\n` +
      `2️⃣ Ya naam likh ke: <code>/fry Rahul</code>\n` +
      `3️⃣ Kisi bhi chat mein: <code>@${bn} Rahul</code>\n\n` +
      `🙏 Bot se tag nahi hona? /please (ya /optout) — wapas on: /wapas\n` +
      `❓ Chhoti list: /help`;
    return send(text, null, true, {
      inline_keyboard: [[{ text: "➕ Group mein add karo", url: `https://t.me/${bn}?startgroup=true` }]],
    });
  }

  if (cmd === "help") {
    const list = Object.keys(c.cats).map((k) => "/" + k).join(" ");
    return send(`👋 <b>Masti Bot</b>\nKisi ke message par reply karke ya naam likh ke command de:\n${list}\n\n/meter naam  •  /sambandh naam1 naam2  •  /premium 💎  •  /myplan\nBina add kiye kisi bhi chat mein: <code>@${env.BOT_USERNAME || "bot"} naam</code>\n\nBot apne upar nahi chahiye? /please  (wapas: /wapas)`);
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

  if (has(c.cats, cmd)) return run(await getLines(env, cmd));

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
