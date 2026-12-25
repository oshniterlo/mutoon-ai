// /mukhtasarat/ and /fiqh/ in the language chosen on the homepage: only that language, no Arabic. The Arabic is in the pages themselves;
// lang/<code>.json maps each Arabic text to its translation. Built by translations/lists/build.py.
const RTL = ['ar', 'fa', 'ps', 'ur', 'sd', 'ug', 'ckb', 'he', 'yi', 'dv'];
const FONTS = { ur: 'Noto Nastaliq Urdu', he: 'Noto Serif Hebrew', yi: 'Noto Serif Hebrew', dv: 'Noto Sans Thaana', hi: 'Noto Serif Devanagari', mr: 'Noto Serif Devanagari', ne: 'Noto Serif Devanagari', bn: 'Noto Serif Bengali', as: 'Noto Serif Bengali', pa: 'Noto Serif Gurmukhi', gu: 'Noto Serif Gujarati', or: 'Noto Serif Oriya', ta: 'Noto Serif Tamil', te: 'Noto Serif Telugu', kn: 'Noto Serif Kannada', ml: 'Noto Serif Malayalam', si: 'Noto Serif Sinhala', th: 'Noto Serif Thai', lo: 'Noto Serif Lao', km: 'Noto Serif Khmer', my: 'Noto Serif Myanmar', 'zh-Hans': 'Noto Serif SC', 'zh-Hant': 'Noto Serif TC', ja: 'Noto Serif JP', ko: 'Noto Serif KR', ka: 'Noto Serif Georgian', hy: 'Noto Serif Armenian', am: 'Noto Serif Ethiopic', ti: 'Noto Serif Ethiopic', el: 'EB Garamond', ha: 'EB Garamond', ff: 'EB Garamond', bm: 'EB Garamond' };
const fontOf = (code) => FONTS[code] || (RTL.includes(code) ? 'Amiri' : 'Cormorant Garamond');
const html = document.documentElement;
if (html.classList.contains('wait')) try {
  const get = async (c) => { const res = await fetch(`/lists/lang/${encodeURIComponent(c)}.json`); if (!res.ok) throw new Error(res.status); return res.json(); };
  let code = localStorage.getItem('mutoon.lang'), t;
  for (const wait of [0, 400, 1500]) if (!t) { await new Promise((r) => setTimeout(r, wait)); t = await get(code).catch(() => null); }
  if (!t) t = await get(code = 'en'); // never the Arabic for someone who chose another language
  const font = fontOf(code), quote = document.querySelector('.hero blockquote');
  if (!['Amiri', 'Cormorant Garamond'].includes(font))
    document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?family=${font.replaceAll(' ', '+')}:wght@500;700&display=swap` }));
  html.lang = code; html.dir = RTL.includes(code) ? 'rtl' : 'ltr';
  html.style.setProperty('--font', `"${font}"`); html.style.setProperty('--num', t.num);
  document.title = `${t.titles[quote ? 0 : 1]} · Mutoon.ai`;
  if (quote) {
    const go = [...quote.querySelectorAll('.go')], then = quote.querySelector('.then');
    const fill = (el, text) => el.replaceChildren(...text.split(/\[(.+?)\]/).map((part, i) => { if (i % 2 === 0) return part; const a = go.shift(); a.textContent = part; return a; }));
    fill(quote, t.hero[0] + ' '); fill(then, t.hero[1]); quote.append(then);
    const foot = document.querySelector('.foot'), a = foot.querySelector('a'), [before, after] = t.foot.split('*');
    a.textContent = t.text[a.textContent]; foot.replaceChildren(before, a, after);
  }
  for (const el of document.querySelectorAll('h1, h2, h3, h4, li b, li a, li i, small, .pick a, .books p, .from')) {
    const text = t.text[el.textContent.trim()];
    if (text) el.textContent = el.localName === 'i' ? ` ${text} ` : text;
  }
  document.querySelector('.pick')?.setAttribute('aria-label', t.text['اختر مذهبك']);
} catch {} finally { html.classList.remove('wait'); }
