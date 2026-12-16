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
const RESERVED = new Set(["start","help","id","please","wapas","optout","optin","sambandh","meter","add","del","list","cats","newcat","rmcat","alias","title","export","set","sync"]);
const OWNER_CMDS = new Set(["add","del","list","cats","newcat","rmcat","alias","title","export","set","sync"]);
const MENU = [
  ["start", "👋 Bot ke baare mein"],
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
const tg = (env, method, body) =>
  fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
  });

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

const renderLine = (line, t, viaReply) => {
  const body = esc(line);
  return body.includes("{t}") ? body.split("{t}").join(t) : viaReply ? body : `${t}, ${body}`;
};

function target(m, args) {
  const r = m.reply_to_message;
  if (r && r.from && !r.from.is_bot && !r.forum_topic_created)
    return { id: r.from.id, key: String(r.from.id), html: mention(r.from), to: r.message_id, viaReply: true };
  const a = (args || "").split("\n")[0].trim().slice(0, 60);
  if (a) return { key: a.toLowerCase(), html: esc(a), to: m.message_id };
  return { id: m.from.id, key: String(m.from.id), html: mention(m.from), to: m.message_id };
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
    const idx = new Set();
    for (const tk of tail.split(/\s+/)) {
      const mm = tk.match(/^(\d+)(?:-(\d+))?$/);
      if (!mm) continue;
      const a = +mm[1], b = +(mm[2] || mm[1]);
      for (let i = a; i <= Math.min(b, a + 500); i++) idx.add(i);
    }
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
  const m = u.message;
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

  const c = await getCats(env);
  if (has(c.alias, cmd)) cmd = c.alias[cmd];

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
      `/sambandh — do naam ka ship % 💘\n\n` +
      `<b>📌 Use kaise kare</b>\n` +
      `1️⃣ Kisi ke message pe reply karke: <code>/fry</code>\n` +
      `2️⃣ Ya naam likh ke: <code>/fry Rahul</code>\n` +
      `3️⃣ Kisi bhi chat mein: <code>@${bn} Rahul</code>\n\n` +
      `🙏 Bot se tag nahi hona? /please — wapas on: /wapas\n` +
      `❓ Chhoti list: /help`;
    return send(text, null, true, {
      inline_keyboard: [[{ text: "➕ Group mein add karo", url: `https://t.me/${bn}?startgroup=true` }]],
    });
  }

  if (cmd === "help") {
    const list = Object.keys(c.cats).map((k) => "/" + k).join(" ");
    return send(`👋 <b>Masti Bot</b>\nKisi ke message par reply karke ya naam likh ke command de:\n${list}\n\n/meter naam  •  /sambandh naam1 naam2\nBina add kiye kisi bhi chat mein: <code>@${env.BOT_USERNAME || "bot"} naam</code>\n\nBot apne upar nahi chahiye? /please  (wapas: /wapas)`);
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
    return send(`📊 ${t.html} ka aaj ka meter:\n🤪 Pagalpan: <b>${pct(k + "a")}%</b>\n😴 Aalas: <b>${pct(k + "b")}%</b>\n❤️ Ishq: <b>${pct(k + "c")}%</b>\n🧠 Akal: <b>${pct(k + "d")}%</b>`, t.to);
  }

  if (has(c.cats, cmd)) {
    const t = target(m, args);
    if (t.id && (await env.KV.get("o" + t.id))) return send("🙏 Is bande ne bot se door rehne ko kaha hai.");
    const lines = await getLines(env, cmd);
    if (!lines.length) return send("Is category mein abhi koi line nahi hai.");
    return send(renderLine(pick(lines), t.html, t.viaReply), t.to);
  }
}

async function inline(q, env) {
  const c = await getCats(env);
  const name = esc((q.query || "").trim().slice(0, 60)) || "Dost";
  const results = [];
  for (const k of Object.keys(c.cats).slice(0, 20)) {
    const l = await getLines(env, k);
    if (!l.length) continue;
    const text = renderLine(pick(l), name, false);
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
};
