/* ============================================================
   JIZURA — planner: lyrics -> lines -> chunks -> timed cuts + events
   ============================================================ */
(() => {
'use strict';

J.SAMPLE_LYRICS = (J.getLang && J.getLang() === 'zh') ? J.SAMPLE_LYRICS_ZH : J.SAMPLE_LYRICS_JA;

J.defaultProject = () => ({
  version: 1,
  title: '', artist: '',
  lyrics: (J.getLang && J.getLang() === 'zh') ? (J.SAMPLE_LYRICS_ZH || J.SAMPLE_LYRICS) : (J.SAMPLE_LYRICS_JA || J.SAMPLE_LYRICS),
  style: 'noir', mood: null,
  seed: 20260922,
  aspect: '16:9', res: 1080, fps: 24,
  fx: { motion: 0.7, glitch: 0.55, chroma: 0.7, decor: 0.5, density: 0.55, texture: 0.6, flash: true, onTwos: true, koma: 12, hud: 'auto', bgSwitch: 0.35 },
  enabled: Object.fromEntries(J.GROUP_KEYS.map(g => [g, Object.fromEntries(J.order(g).map(k => [k, true]))])),
  timing: { bpm: 0, offset: 0.4, snap: true, tail: 0.9, lineTimes: {}, lineEnds: {}, lineScale: 1 },
  overrides: {},
  colors: { enabled: false },
  fonts: {},
});

/* the original (After Effects-implemented) sets, captured before any expression pack registers */
J.CORE_ORDER = { layout: J.LAYOUT_ORDER.slice(), enter: J.ENTER_ORDER.slice(), exit: J.EXIT_ORDER.slice(), hold: J.HOLD_ORDER.slice(), decor: J.DECOR_ORDER.slice() };

/* animation step length: 'koma' = drawings per second on a 24fps timebase (12 = on twos, 8 = on threes, 0 = every output frame) */
J.komaOf = fx => (fx.koma != null ? +fx.koma : (fx.onTwos === false ? 0 : 12));
J.stepDur = (fx, fps) => { const k = J.komaOf(fx); return k > 0 ? 1 / k : 1 / (fps || 24); };

/* ---------------- lyric parsing & formatting ---------------- */
J.fmtTimeTag = (sec) => {
  const sTotal = Math.max(0, Number(sec) || 0);
  const m = Math.floor(sTotal / 60);
  const s = sTotal % 60;
  return `${String(m).padStart(2, '0')}:${s.toFixed(2).padStart(5, '0')}`;
};

J.fmtLrc = (sec) => {
  return `[${J.fmtTimeTag(sec)}]`;
};

J.parseTimeStr = (str, relativeBase = null) => {
  if (str == null) return null;
  const s = String(str).trim();
  if (!s) return null;
  const rel = s.match(/^([+-])\s*(\d+(?:\.\d+)?)$/);
  if (rel && relativeBase != null) {
    const delta = (rel[1] === '-' ? -1 : 1) * parseFloat(rel[2]);
    return Math.max(0, +(relativeBase + delta).toFixed(2));
  }
  const col = s.match(/^(\d+):(\d+(?:[.:]\d+)?)$/);
  if (col) {
    const m = parseInt(col[1], 10);
    const sec = parseFloat(col[2].replace(':', '.'));
    return Math.max(0, +(m * 60 + sec).toFixed(2));
  }
  const v = parseFloat(s);
  if (isFinite(v)) return Math.max(0, +v.toFixed(2));
  return null;
};

J.parseTimeRange = (str, curStart = 0, curEnd = null) => {
  if (!str) return null;
  const s = String(str).trim();
  const m = s.match(/^(.+?)\s*[-~至到,，]\s*(.+)$/);
  if (m) {
    const t0 = J.parseTimeStr(m[1], curStart);
    const t1 = J.parseTimeStr(m[2], curEnd ?? ((t0 ?? curStart) + 2.0));
    if (t0 != null && t1 != null) {
      return { start: Math.max(0, t0), end: Math.max(t0 + 0.05, t1) };
    }
  }
  const single = J.parseTimeStr(s, curStart);
  if (single != null) {
    return { start: single, end: null };
  }
  return null;
};

J.createCutLine = (sec, cutIndex, isZh = true) => {
  const timeTag = J.fmtLrc(sec);
  const label = isZh ? `镜头 ${cutIndex} /` : `カット ${cutIndex} /`;
  return `${timeTag}${label}`;
};

J.extractCleanLyrics = (rawText) => {
  if (!rawText) return [];
  const lines = [];
  for (let line of String(rawText).replace(/\r/g, '').split('\n')) {
    let s = line.trim();
    if (!s || s.startsWith('#')) continue;
    if (/^\[(ti|ar|al|by|offset):/i.test(s)) continue;
    s = s.replace(/\[\d+:\d+(?:[.:]\d+)?(?:\s*[-~至到]\s*\d+:\d+(?:[.:]\d+)?)?\]/g, '');
    s = s.replace(/\s*(?:#|\/\/).*$/, '').trim();
    if (!s) continue;
    lines.push(s);
  }
  return lines;
};

J.batchMatchLyrics = (cueTimes, lyricsText, isZh = true) => {
  const cues = Array.isArray(cueTimes) ? cueTimes.map(Number).filter(isFinite).sort((a, b) => a - b) : [];
  const cleanLines = J.extractCleanLyrics(lyricsText);
  const totalCues = cues.length;
  const totalLyrics = cleanLines.length;
  const maxN = Math.max(totalCues, totalLyrics);

  if (maxN === 0) {
    return { text: '', matchedCount: 0, totalCues: 0, totalLyrics: 0, pairs: [] };
  }

  const pairs = [];
  const outLines = [];
  let defaultStep = 2.8;
  if (totalCues >= 2) {
    const computed = (cues[totalCues - 1] - cues[0]) / (totalCues - 1);
    if (computed >= 0.5 && isFinite(computed)) defaultStep = +computed.toFixed(2);
  }

  for (let i = 0; i < maxN; i++) {
    let t;
    if (i < totalCues) {
      t = cues[i];
    } else {
      const lastT = pairs.length > 0 ? pairs[pairs.length - 1].time : 0;
      t = +(lastT + defaultStep).toFixed(2);
    }

    let text;
    let isPlaceholder = false;
    if (i < totalLyrics) {
      text = cleanLines[i];
    } else {
      isPlaceholder = true;
      const num = i + 1;
      text = isZh ? `♪ 间奏·镜头 ${num}` : `♪ インター・カット ${num}`;
    }

    pairs.push({ index: i, time: t, text, isPlaceholder });
    outLines.push(`${J.fmtLrc(t)}${text}`);
  }

  const matchedCount = Math.min(totalCues, totalLyrics);
  return {
    text: outLines.join('\n'),
    matchedCount,
    totalCues,
    totalLyrics,
    pairs
  };
};

J.syncPlanToLrc = (plan, project) => {
  if (!plan || !plan.lines || !plan.lines.length) {
    return (project && project.lyrics) || '';
  }
  const outLines = [];
  plan.lines.forEach((ln, i) => {
    const s = (project.timing && project.timing.lineTimes && project.timing.lineTimes[i] != null) ? project.timing.lineTimes[i] : ln.start;
    const e = (project.timing && project.timing.lineEnds && project.timing.lineEnds[i] != null) ? project.timing.lineEnds[i] : null;
    let tag = J.fmtLrc(s);
    if (e != null && e > s) {
      tag = `[${J.fmtTimeTag(s)}-${J.fmtTimeTag(e)}]`;
    }
    let body = ln.text;
    if (ln.note) body += ` | ${ln.note}`;
    if (ln.impact) body += '!';
    outLines.push(`${tag}${body}`);
  });
  return outLines.join('\n');
};

J.parseLyrics = (raw) => {
  const lines = []; const meta = {};
  let pendingGap = false;
  for (let src of String(raw || '').replace(/\r/g, '').split('\n')) {
    const s0 = src.trim();
    if (!s0) { if (lines.length) pendingGap = true; continue; }
    if (s0.startsWith('#')) continue;
    const mm = s0.match(/^\[(ti|ar|al|by|offset):(.*)\]$/i);
    if (mm) { meta[mm[1].toLowerCase()] = mm[2].trim(); continue; }
    let s = s0; const times = [];
    let m;
    while ((m = s.match(/^\[(\d+):(\d+(?:[.:]\d+)?)(?:\s*[-~至到]\s*(\d+):(\d+(?:[.:]\d+)?))?\]/))) {
      const st = +m[1] * 60 + parseFloat(m[2].replace(':', '.'));
      const et = m[3] != null ? (+m[3] * 60 + parseFloat(m[4].replace(':', '.'))) : null;
      times.push({ start: st, end: et });
      s = s.slice(m[0].length);
    }
    s = s.trim();
    let note = null;
    const bar = s.indexOf('|');
    if (bar >= 0) { note = s.slice(bar + 1).trim() || null; s = s.slice(0, bar).trim(); }
    let impact = false;
    if (/[!！]$/.test(s) && s.length > 1) { impact = true; s = s.slice(0, -1).trim(); }
    const emph = [];
    s = s.replace(/\*([^*]+)\*/g, (_, w) => { emph.push(w); return w; });
    let manual = null;
    if (s.includes('/')) {
      manual = s.split('/').map(x => x.trim()).filter(Boolean);
      const latin = manual.some(x => /[A-Za-z]/.test(x));
      s = manual.join(latin ? ' ' : '');
    }
    if (!s) continue;
    const base = { text: s, note, impact, emph, manual, gapBefore: pendingGap };
    pendingGap = false;
    if (times.length) times.forEach(t => lines.push(Object.assign({}, base, { lrc: t.start, lrcEnd: t.end })));
    else lines.push(Object.assign({}, base, { lrc: null, lrcEnd: null }));
  }
  if (lines.some(l => l.lrc != null)) lines.sort((a, b) => (a.lrc ?? 1e9) - (b.lrc ?? 1e9));
  return { lines, meta };
};

/* ---------------- chunking (bunsetsu for JA, rhythmic words for ZH) ---------------- */
const segmenterJa = (typeof Intl !== 'undefined' && Intl.Segmenter) ? new Intl.Segmenter('ja', { granularity: 'word' }) : null;
const segmenterZh = (typeof Intl !== 'undefined' && Intl.Segmenter) ? new Intl.Segmenter('zh', { granularity: 'word' }) : null;

J.isChineseText = (text) => {
  let hanzi = 0, kana = 0;
  for (const c of String(text || '')) {
    if (J.isHira(c) || J.isKata(c)) kana++;
    else if (J.isKanji(c)) hanzi++;
  }
  return hanzi > 0 && kana === 0;
};

const segType = s => {
  if (/^\s+$/.test(s)) return 'S';
  if ([...s].every(c => J.isPunct(c))) return 'P';
  if ([...s].some(c => J.isKanji(c))) return 'K';
  if ([...s].every(c => J.isHira(c) || c === 'ー')) return 'H';
  if ([...s].every(c => J.isKata(c) || c === 'ー')) return 'T';
  if (/[A-Za-z0-9]/.test(s)) return 'L';
  return 'O';
};

J.segments = (text) => {
  const isZh = (J.getLang && J.getLang() === 'zh') || J.isChineseText(text);
  const seg = isZh ? (segmenterZh || segmenterJa) : (segmenterJa || segmenterZh);
  if (seg) return [...seg.segment(text)].map(x => x.segment);
  const out = []; let cur = '', ct = '';
  for (const c of text) {
    const t = segType(c);
    if (cur && t !== ct && !(ct === 'K' && t === 'H')) { out.push(cur); cur = ''; }
    cur += c; ct = t;
  }
  if (cur) out.push(cur);
  return out;
};

J.chunkText = (text) => {
  const isZh = (J.getLang && J.getLang() === 'zh') || J.isChineseText(text);
  if (isZh && segmenterZh) {
    // 中文分词与节奏切片逻辑：基于中文词素与2-6字卡点微单元
    const rawWords = [...segmenterZh.segment(text)].map(x => x.segment).filter(s => !/^\s+$/.test(s));
    const chunks = [];
    let cur = '';
    for (const w of rawWords) {
      if (J.isPunct(w)) {
        if (cur) { cur += w; chunks.push(cur); cur = ''; }
        else if (chunks.length) { chunks[chunks.length - 1] += w; }
        continue;
      }
      if (!cur) { cur = w; continue; }
      if ([...cur].length + [...w].length <= 5 || '的得了着过在与和及或'.includes(w)) {
        cur += w;
      } else {
        chunks.push(cur);
        cur = w;
      }
    }
    if (cur) chunks.push(cur);
    return chunks.length ? chunks : [text];
  }

  // 日文 Bunsetsu 切片逻辑（保持原版原汁原味）
  const segs = J.segments(text);
  const chunks = []; let cur = null;
  const close = () => { if (cur && cur.s.trim()) chunks.push(cur.s.trim()); cur = null; };
  for (const sg of segs) {
    const t = segType(sg);
    if (t === 'S') { close(); continue; }
    if (t === 'P') { if (cur) cur.s += sg; else if (chunks.length) chunks[chunks.length - 1] += sg; else cur = { s: sg, k: 'P', hasH: false }; continue; }
    if (!cur) { cur = { s: sg, k: t, hasH: t === 'H' }; continue; }
    if (t === 'H') {
      const len = [...sg].length;
      if (len <= 3 || (cur.k !== 'H' && !cur.hasH) || (cur.k === 'H' && [...cur.s].length + len <= 4)) { cur.s += sg; cur.hasH = true; continue; }
      close(); cur = { s: sg, k: 'H', hasH: true }; continue;
    }
    if (t === 'K' && cur.k === 'K' && !cur.hasH && [...(cur.s + sg)].length <= 6) { cur.s += sg; continue; }
    if (t === 'T' && cur.k === 'T') { cur.s += sg; continue; }
    if (t === 'L' && cur.k === 'L') { cur.s += sg; continue; }
    close(); cur = { s: sg, k: t, hasH: t === 'H' };
  }
  close();
  // split very long chunks, merge lonely single kana
  const out = [];
  for (const c of chunks) {
    const n = [...c].length;
    if (n > 10) { J.splitLines(c, Math.ceil(n / Math.ceil(n / 8))).split('\n').forEach(x => out.push(x)); }
    else out.push(c);
  }
  for (let i = out.length - 1; i > 0; i--) {
    if ([...out[i]].length === 1 && !J.isKanji(out[i])) { out[i - 1] += out[i]; out.splice(i, 1); }
  }
  return out.length ? out : [text];
};

/* ---------------- timing ---------------- */
J.computeTiming = (project, parsed, audio) => {
  const T = project.timing || {};
  const lines = parsed.lines;
  const beat = T.bpm > 0 ? 60 / T.bpm : 0;
  const starts = [];
  let t = T.offset ?? 0.4;
  lines.forEach((l, i) => {
    const man = T.lineTimes && T.lineTimes[i] != null ? +T.lineTimes[i] : null;
    let s;
    if (man != null && isFinite(man)) s = man;
    else if (l.lrc != null) s = l.lrc;
    else {
      if (i > 0) {
        const n = [...lines[i - 1].text].length;
        let d = J.clamp(0.8 + n * 0.17, 1.3, 5.2) * (T.lineScale || 1);
        if (beat) d = Math.max(2, Math.round(d / beat)) * beat;
        s = starts[i - 1] + d + (l.gapBefore ? (beat ? beat * 2 : 0.8) : 0);
      } else s = t;
    }
    starts.push(s);
  });
  const ends = starts.map((s, i) => {
    const l = lines[i];
    const manEnd = T.lineEnds && T.lineEnds[i] != null ? +T.lineEnds[i] : (l && l.lrcEnd != null ? +l.lrcEnd : null);
    if (manEnd != null && isFinite(manEnd) && manEnd > s) {
      return manEnd;
    }
    if (i < starts.length - 1) return Math.max(s + 0.35, starts[i + 1]);
    const n = [...lines[i].text].length;
    let d = J.clamp(0.8 + n * 0.17, 1.5, 5.2) * (T.lineScale || 1);
    if (beat) d = Math.max(2, Math.round(d / beat)) * beat;
    return s + d;
  });
  let duration = (ends.length ? ends[ends.length - 1] : 3) + (T.tail ?? 0.9);
  if (audio && audio.duration && T.useAudioLength !== false) duration = Math.max(audio.duration, ends.length ? ends[ends.length - 1] + 0.2 : 1);
  return { starts, ends, duration };
};

/* ---------------- planning ---------------- */
const wkey = (obj, k, d = 1) => (obj && obj[k] != null ? obj[k] : d);

J.plan = (project, audio) => {
  const st = J.resolveStyle(project);
  const fx = Object.assign({}, J.defaultProject().fx, project.fx || {});
  const parsed = J.parseLyrics(project.lyrics);
  const title = project.title || parsed.meta.ti || '';
  const artist = project.artist || parsed.meta.ar || '';
  const tm = J.computeTiming(project, parsed, audio);
  const [W, H] = J.designSize(project.aspect);
  // enabled map: anything not explicitly switched off is on (new pack entries appear enabled in old projects)
  const en = {};
  for (const g of J.GROUP_KEYS) { en[g] = {}; const src = (project.enabled || {})[g] || {}; for (const k of J.order(g)) en[g][k] = src[k] !== false; }
  const plan = {
    version: 1, generator: 'JIZURA', title, artist, W, H, fps: project.fps || 24,
    duration: tm.duration, styleKey: project.style, style: st, fx, seed: project.seed,
    lines: [], cuts: [], events: [], beats: audio && audio.beats ? audio.beats.slice() : [],
    hud: fx.hud === 'on' ? true : fx.hud === 'off' ? false : !!st.hud,
  };
  const beats = plan.beats;
  const snap = (t) => {
    if (!beats.length || !(project.timing && project.timing.snap)) return t;
    let lo = 0, hi = beats.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (beats[mid] < t) lo = mid + 1; else hi = mid; }
    let best = t, bd = 0.13;
    for (const k of [lo - 1, lo]) if (k >= 0 && k < beats.length && Math.abs(beats[k] - t) < bd) { bd = Math.abs(beats[k] - t); best = beats[k]; }
    return best;
  };
  const history = [], bgHistory = [], fxHistory = [];
  let schemeIdx = 0;
  const nSchemes = st.schemes.length;
  const addEvent = (t, type, amp, dur) => plan.events.push({ t, type, amp, dur });

  // title card
  const firstStart = tm.starts.length ? tm.starts[0] : 0;
  if (title && firstStart >= 1.1) {
    const rng = J.rng(J.h(project.seed, 999));
    plan.cuts.push(makeCut({ text: title, note: artist, lineText: title, line: -1, start: 0.1, end: firstStart - 0.04, layout: 'title', enter: rng.pick(['blur', 'type', 'wipe', 'assemble']), exit: rng.pick(['blur', 'drift', 'wipe']), hold: 'still', params: J.LAYOUTS.title.plan(rng, {}, st), decor: [], scheme: 0, seed: J.h(project.seed, 999, 1) }));
  } else if (title) {
    plan.openingHUD = {
      title,
      artist,
      bpm: (project.timing && project.timing.bpm) || (audio && audio.bpm) || null,
      start: 0.0,
      end: Math.min(5.5, tm.duration * 0.15)
    };
  }

  parsed.lines.forEach((ln, li) => {
    history.length = 0; bgHistory.length = 0; fxHistory.length = 0;
    schemeIdx = J.h(project.seed, li, 71) % nSchemes;
    const s = tm.starts[li], e = tm.ends[li];
    const ov = (project.overrides || project.custom || {})[li] || {};
    const lineSeed = ov.lock && ov.lockedSeed != null ? ov.lockedSeed : J.h(project.seed, li + 1, ov.seed | 0);
    const rng = J.rng(lineSeed);
    const n = [...ln.text].length;
    const hasExplicitEnd = (project.timing && project.timing.lineEnds && project.timing.lineEnds[li] != null) || ln.lrcEnd != null;
    const visEnd = hasExplicitEnd ? e : Math.min(e, s + Math.max(3.6, n * 0.5 + 1.2));
    const D = Math.max(0.1, visEnd - s);
    plan.lines.push({ index: li, text: ln.text, start: s, end: e, visEnd, note: ln.note, impact: ln.impact, emph: ln.emph, chunks: null, seed: lineSeed });
    const chunks = ln.manual || J.chunkText(ln.text);
    plan.lines[li].chunks = chunks;
    const L = J.lerp(1.3, 0.5, fx.density);
    let nC = Math.round(D / L);
    const maxC = chunks.length + (chunks.length >= 2 && D > 2.0 ? 1 : 0);
    nC = J.clamp(nC, 1, Math.max(1, maxC));
    if (ov.single) nC = 1;
    // groups of chunks
    let groups;
    const nG = Math.min(nC, chunks.length);
    if (nG <= 1) groups = [ln.text];
    else groups = partition(chunks, nG).map(g => g.join(/[A-Za-z]/.test(g.join('')) ? ' ' : ''));
    const recap = nC > groups.length && groups.length >= 2;
    let units = groups.map(g => ({ text: g, w: [...g].length + 1.6 }));
    if (recap) units.push({ text: ln.text, w: (units.reduce((a, u) => a + u.w, 0) / units.length) * 1.25, recap: true });
    const fixed = ov._structure && ov._structure.text === ln.text ? ov._structure.cuts : null;
    if (fixed && fixed.length) units = fixed.map(c => ({ text:c.text, w:1, recap:c.recap }));
    const tot = units.reduce((a, u) => a + u.w, 0);
    let acc = s; const bounds = [s];
    units.forEach((u, k) => {
      const ov = Object.assign({}, (project.overrides || project.custom || {})[li] || {}, ((project.overrides || {})[li]?.cuts || {})[k] || {});
      const rng = J.rng(J.h(lineSeed,k,ov.seed|0,909));
      history.length = 0; fxHistory.length = 0; acc += D * u.w / tot; bounds.push(k === units.length - 1 ? visEnd : acc); });
    for (let k = 1; k < bounds.length - 1; k++) bounds[k] = J.clamp(snap(bounds[k]), bounds[k - 1] + 0.22, bounds[k + 1] - 0.22);
    if (fixed && fixed.length) {
      const oldD = fixed[fixed.length-1].end || D;
      bounds.splice(0,bounds.length,s,...fixed.map(c => s+(Math.abs(D-oldD)<1e-8 ? c.end : c.end*D/oldD)));
    }
    // scheme per line
    if (nSchemes > 1 && li > 0 && rng.chance(fx.bgSwitch * (ln.impact ? 1.8 : 1))) schemeIdx = (schemeIdx + 1 + rng.int(0, nSchemes - 2)) % nSchemes;
    const emphLine = ln.impact || ln.emph.length > 0;
    // background graphic: chosen per line, occasionally re-rolled per cut
    let lineBg = ov.bg && J.BG[ov.bg] ? ov.bg : pickBg(rng, st, en, fx, bgHistory);
    bgHistory.push(lineBg);
    let lineBgP = J.BG[lineBg] && J.BG[lineBg].plan ? J.BG[lineBg].plan(rng, st) : {};
    units.forEach((u, k) => {
      const ov = Object.assign({}, (project.overrides || project.custom || {})[li] || {}, ((project.overrides || {})[li]?.cuts || {})[k] || {});
      const rng = J.rng(J.h(lineSeed,k,ov.seed|0,909));
      history.length = 0; fxHistory.length = 0;
      const bgHistory = [];
      let lineBg = ov.bg && J.BG[ov.bg] ? ov.bg : pickBg(rng, st, en, fx, bgHistory);
      let lineBgP = J.BG[lineBg]?.plan ? J.BG[lineBg].plan(rng, st) : {};
      const cs = bounds[k], ce = bounds[k + 1], dur = ce - cs;
      const txt = u.text;
      const nn = [...txt.replace(/\s+/g, '')].length;
      const emph = ln.impact && (k === 0 || u.recap) || ln.emph.some(w => txt.includes(w));
      const layout = ov.layout && J.LAYOUTS[ov.layout] ? ov.layout : pickLayout(rng, st, en, nn, dur, history, emph, u.recap, H > W);
      let enter = ov.enter && J.ENTER[ov.enter] ? ov.enter : pickEnter(rng, st, en, layout, dur, history, emph, nn);
      let exit = ov.exit && J.EXIT[ov.exit] ? ov.exit : pickExit(rng, st, en, layout, dur, k === units.length - 1, history);
      const hold = ov.hold && J.HOLD[ov.hold] ? ov.hold : pickHold(rng, en, fx, history);
      let inDur = J.clamp(dur * 0.36, 0.12, 0.6);
      if (enter === 'type') inDur = J.clamp(nn * 0.055 + 0.1, 0.15, dur * 0.65);
      if (enter === 'assemble') inDur = J.clamp(dur * 0.45, 0.22, 0.75);
      if (J.ENTER[enter] && J.ENTER[enter].inDur) inDur = J.ENTER[enter].inDur(dur, nn);
      if (enter === 'cut') inDur = 0.12;
      let outDur = exit === 'cut' ? 0 : J.clamp(dur * 0.3, 0.14, 0.55);
      if (['explode', 'fall', 'drift'].includes(exit)) outDur = J.clamp(dur * 0.38, 0.25, 0.7);
      if (J.EXIT[exit] && J.EXIT[exit].outDur) outDur = J.EXIT[exit].outDur(dur, nn);
      if (inDur + outDur > dur * 0.92) { const f = dur * 0.92 / (inDur + outDur); inDur *= f; outDur *= f; }
      let sch = (ov.scheme !== undefined && ov.scheme !== null) ? (ov.scheme % nSchemes) : schemeIdx;
      if (ov.scheme == null && nSchemes > 1 && k > 0 && rng.chance(0.12 * fx.bgSwitch)) sch = (schemeIdx + 1) % nSchemes;
      const LD = J.LAYOUTS[layout];
      const params = LD.plan(rng, { text: txt, n: nn, W, H, dur }, st);
      const decor = Array.isArray(ov.decor) ? ov.decor.filter(id => J.DECOR[id]).map(id => decorParams(rng, id)) : pickDecor(rng, st, en, fx, layout, history);
      const treat = ov.treat && J.TREAT[ov.treat] ? ov.treat : pickTreat(rng, st, en, fx, LD, emph, history);
      const treatP = J.TREAT[treat].plan ? J.TREAT[treat].plan(rng, st) : {};
      if (!ov.bg && k > 0 && rng.chance(0.18 * fx.bgSwitch + 0.04)) { lineBg = pickBg(rng, st, en, fx, bgHistory); lineBgP = J.BG[lineBg].plan ? J.BG[lineBg].plan(rng, st) : {}; }
      const bg = ov.bg && J.BG[ov.bg] ? ov.bg : (LD.busy && !(J.BG[lineBg] && J.BG[lineBg].subtle) ? 'none' : lineBg);
      const cam = ov.cam && J.CAMERA[ov.cam] ? ov.cam : pickCam(rng, st, en, fx, LD, emph, history);
      const camP = J.CAMERA[cam].plan ? J.CAMERA[cam].plan(rng, st) : {};
      const cut = makeCut({ subIndex:k, text: txt, lineText: ln.text, note: ln.note, line: li, start: cs, end: ce, layout, enter, exit, hold, inDur, outDur, params, decor, scheme: sch, seed: J.h(lineSeed, k, 17), emph, recap: !!u.recap, words: J.chunkText(txt), stagger: rng.range(0.025, 0.06),
        treat, treatP, bg, bgP: bg === lineBg ? lineBgP : {}, cam, camP, locked: !!ov.lock });
      plan.cuts.push(cut);
      history.push({ layout, enter, exit, hold, treat, cam, decor: decor.map(d => d.id) });
      // events at cut start
      // events at cut start — durations are on a 24fps timebase so every output rate looks the same
      const g = fx.glitch * (st.glitchBoost || 1);
      const fxOn = k2 => en.fx == null || en.fx[k2] !== false;
      const F = 1 / 24;
      if (fxOn('chroma')) addEvent(cs, 'chroma', 1.4 + rng.range(0, 2) * fx.chroma + (emph ? 2.5 : 0), 0.25);
      if (fxOn('slice') && rng.chance(g * 0.5 + (emph ? 0.3 : 0))) addEvent(cs, 'slice', 0.6 + rng.range(0, 0.8) * g + (emph ? 0.5 : 0), rng.pick([2, 3, 4]) * F);
      if (fxOn('block') && rng.chance(g * 0.22)) addEvent(cs + rng.range(0, 0.05), 'block', 0.5 + g, rng.pick([2, 4]) * F);
      if (fxOn('shake') && (emph || rng.chance(fx.motion * 0.18))) addEvent(cs, 'shake', (emph ? 1 : 0.5) * fx.motion, 0.3);
      if (fxOn('flash') && fx.flash && (ln.impact && k === 0)) addEvent(cs, 'flash', 1, 3 * F);
      if (fxOn('invert') && rng.chance(0.035 * g)) addEvent(cs, 'invert', 1, 2 * F);
      if (fxOn('zoom') && (emph && rng.chance(0.6) || rng.chance(0.06 * fx.motion))) addEvent(cs, 'zoom', 0.7 + 0.5 * fx.motion, 0.22);
      if (fxOn('mosaic') && rng.chance(0.04 * g)) addEvent(cs, 'mosaic', 1, 3 * F);
      if (fxOn('slice') && dur > 0.8 && rng.chance(g * 0.4)) addEvent(cs + rng.range(0.35, 0.8) * dur, 'slice', 0.4 + g * 0.4, 2 * F);
      // the newer effect library: at most one per cut boundary (plus rare mid-cut accents)
      if (plan.cuts.length > 1 || k > 0 || li > 0) {
        const pick = pickFx(rng, st, en, fx, emph, fxHistory, 'edge');
        if (pick) { const D2 = J.FXE[pick]; const d = (D2.dur || 4) * F; addEvent(cs - (D2.pre ? D2.pre * F : 0), pick, (D2.amp || 1) * (0.7 + 0.5 * g + (emph ? 0.3 : 0)), d); fxHistory.push(pick); }
      }
      if (dur > 1.1) { const pick = pickFx(rng, st, en, fx, emph, fxHistory, 'mid'); if (pick) { const D2 = J.FXE[pick]; addEvent(cs + rng.range(0.4, 0.75) * dur, pick, (D2.amp || 1) * (0.5 + 0.4 * g), (D2.dur || 3) * F); } }
    });
    // interlude in long gaps
    const nextStart = li < parsed.lines.length - 1 ? tm.starts[li + 1] : null;
    const gap = nextStart != null ? nextStart - visEnd : 0;
    if (nextStart != null && gap > 2.5 && !(project.timing && project.timing.noInterlude)) {
      const r2 = J.rng(J.h(lineSeed, 404));
      plan.cuts.push(makeCut({ text: title || '', lineText: '', line: li, start: visEnd + 0.08, end: nextStart - 0.04, layout: 'interlude', enter: 'blur', exit: 'blur', hold: 'still', inDur: 0.3, outDur: 0.3, params: J.LAYOUTS.interlude.plan(r2), decor: pickDecor(r2, st, en, Object.assign({}, fx, { decor: 1 }), 'interlude'), scheme: schemeIdx, seed: J.h(lineSeed, 405) }));
    }
  });
  plan.cuts.sort((a, b) => a.start - b.start);
  plan.cuts.forEach((c, i) => { c.index = i; });
  plan.events.sort((a, b) => a.t - b.t);
  plan.energy = audio && audio.energy ? audio.energy : null;
  plan.energyRate = audio && audio.energyRate ? audio.energyRate : 0;
  if (J.restoreLockedCuts) J.restoreLockedCuts(project, plan);
  return plan;
};

function makeCut(o) {
  const c = Object.assign({ hold: 'still', inDur: 0.3, outDur: 0.25, stagger: 0.04, decor: [], params: {}, scheme: 0, emph: false, words: [], note: null, treat: 'none', treatP: {}, bg: 'none', bgP: {}, cam: 'push', camP: {} }, o);
  c.dur = c.end - c.start;
  return c;
}
function partition(chunks, k) {
  const lens = chunks.map(c => [...c].length + 1);
  const tot = lens.reduce((a, b) => a + b, 0), target = tot / k;
  const groups = []; let cur = [], acc = 0, remainingGroups = k;
  chunks.forEach((c, i) => {
    const remainingChunks = chunks.length - i;
    if (cur.length && (acc + lens[i] / 2 > target || remainingChunks < remainingGroups) && groups.length < k - 1) { groups.push(cur); cur = []; acc = 0; remainingGroups--; }
    cur.push(c); acc += lens[i];
  });
  if (cur.length) groups.push(cur);
  return groups;
}
function novelty(history, key, val) {
  let w = 1;
  for (let i = history.length - 1, d = 0; i >= 0 && d < 6; i--, d++) if (history[i][key] === val) w *= d < 2 ? 0.2 : 0.6;
  return w;
}
const PORTRAIT_W = { vcols: 1.9, condensed: 1.3, huge: 1.3, center: 1.2, stack: 1.1, mixed: 0.7, marquee: 0.6, wave: 0.6, diag: 0.8, type: 0.8, gloss: 0.5 };
function pickLayout(rng, st, en, n, dur, history, emph, recap, portrait) {
  const cands = [];
  for (const k of J.LAYOUT_ORDER) {
    const L = J.LAYOUTS[k];
    if (!en.layout[k] || !L.fits(n)) continue;
    let w = wkey(st.bias.layout, k, L.w ?? 1) * novelty(history, 'layout', k);
    if (portrait) w *= L.portrait != null ? L.portrait : wkey(PORTRAIT_W, k, 1);
    if (emph && L.emph) w *= L.emph;
    if (emph && ['huge', 'center', 'tile', 'marquee', 'condensed'].includes(k)) w *= 2;
    if (recap && ['center', 'stack', 'marquee', 'tile', 'mixed', 'type', 'gloss'].includes(k)) w *= 1.8;
    if (dur < 0.5 && ['wave', 'ring', 'labels', 'gloss', 'type', 'tile'].includes(k)) w *= 0.3;
    if (dur < 0.5 && ['center', 'huge', 'condensed', 'vcols'].includes(k)) w *= 1.4;
    cands.push([k, w]);
  }
  if (!cands.length) return 'center';
  return rng.wpick(cands);
}
const LAYOUT_ENTER = {
  type: { type: 4, scramble: 1.5 }, ring: { pop: 2, spin: 2, cut: 1, assemble: 0.4, slice: 0.2, wipe: 0.2 }, labels: { cut: 3, pop: 1 },
  wave: { pop: 1.5, drop: 1.5, blur: 1, slice: 0.3 }, tile: { assemble: 1.3, slice: 1.4, zoom: 1.4 }, huge: { zoom: 1.5, wipe: 1.5, slice: 1.4, stretch: 1.3, type: 0.2 },
  mixed: { pop: 1.6, drop: 1.6, spin: 1.3 }, scatter: { pop: 1.5, spin: 1.5, drop: 1.2, assemble: 1.3 }, vcols: { assemble: 1.8, type: 1.2 }, pill: { wipe: 1.8, type: 1.2 },
};
function pickEnter(rng, st, en, layout, dur, history, emph, n) {
  const cands = [];
  for (const k of J.ENTER_ORDER) {
    if (!en.enter[k]) continue;
    const D = J.ENTER[k]; if (!D) continue;
    const LD = J.LAYOUTS[layout] || {};
    let w = wkey(st.bias.enter, k, D.w ?? 1) * novelty(history, 'enter', k) * wkey(LAYOUT_ENTER[layout] || LD.enterBias, k, 1);
    if (D.minDur && dur < D.minDur) w *= 0.15;
    if (D.maxChars && n > D.maxChars) w *= 0.2;
    if (k === 'cut') w *= 0.5;
    if (dur < 0.45 && ['type', 'assemble', 'drop', 'spin', 'pop', 'flicker'].includes(k)) w *= 0.25;
    if (dur < 0.45 && ['cut', 'slice', 'zoom', 'stretch'].includes(k)) w *= 1.8;
    if (k === 'type' && n > 18) w *= 0.3;
    if (emph && ['zoom', 'assemble', 'slice'].includes(k)) w *= 1.8;
    cands.push([k, w]);
  }
  return cands.length ? rng.wpick(cands) : 'cut';
}
function pickExit(rng, st, en, layout, dur, lastOfLine, history) {
  const cands = [];
  for (const k of J.EXIT_ORDER) {
    if (!en.exit[k]) continue;
    const D = J.EXIT[k]; if (!D) continue;
    let w = wkey(st.bias.exit, k, D.w ?? 1) * novelty(history, 'exit', k);
    if (D.minDur && dur < D.minDur) w *= 0.15;
    if (k === 'cut') w *= dur < 0.6 ? 4 : lastOfLine ? 1.2 : 2.2;
    if (dur < 0.6 && k !== 'cut') w *= 0.4;
    if (['labels', 'ring', 'tile'].includes(layout) && ['explode', 'fall', 'drift'].includes(k)) w *= 0.3;
    cands.push([k, w]);
  }
  return cands.length ? rng.wpick(cands) : 'cut';
}
const HOLD_W = { still: 1, jitter: 1.2, drift: 1, breathe: 0.7, wave: 0.4, glitchtick: 0.9 };
function pickHold(rng, en, fx, history) {
  const cands = J.HOLD_ORDER.filter(k => en.hold[k] !== false && J.HOLD[k]).map(k => {
    const D = J.HOLD[k];
    let w = HOLD_W[k] != null ? HOLD_W[k] : (D.w ?? 0.8);
    if (k === 'jitter' || (D.tags && D.tags.includes('glitch'))) w *= 0.4 + fx.motion;
    if (k === 'glitchtick') w *= fx.glitch;
    return [k, w * novelty(history, 'hold', k)];
  });
  return cands.length ? rng.wpick(cands) : 'still';
}
function decorParams(rng, k) {
  return { id: k, seed: rng.int(1, 1e9), n: rng.int(1, 3) + (k === 'shapes' ? 3 : 0) + (k === 'sparks' ? 4 : 0), right: rng.chance(0.5), low: rng.chance(0.5), accent: rng.chance(0.4), corner: rng.chance(0.5), big: rng.chance(0.4), mode: rng.pick(['count', 'index']), from: rng.int(0, 20), to: rng.int(30, 999), v: rng.int(0, 5), r: rng() };
}
function pickDecor(rng, st, en, fx, layout, history = []) {
  const count = Math.round(fx.decor * 2.8 * rng.range(0.45, 1.15));
  const recent = new Set(history.slice(-2).flatMap(h => h.decor || []));
  const LD = J.LAYOUTS[layout] || {};
  const cands = J.DECOR_ORDER.filter(k => en.decor[k] && J.DECOR[k] && !(LD.busy && J.DECOR[k].layer === 'back' && !J.DECOR[k].subtle))
    .map(k => [k, wkey(st.decor, k, J.DECOR[k].w != null ? J.DECOR[k].w * 0.5 : 0.35) * (recent.has(k) ? 0.35 : 1)]);
  const out = [];
  for (let i = 0; i < count && cands.length; i++) {
    const k = rng.wpick(cands);
    cands.splice(cands.findIndex(c => c[0] === k), 1);
    out.push(decorParams(rng, k));
  }
  return out;
}
// text treatment: plain most of the time; the "decor" slider raises how often a treatment is used
function pickTreat(rng, st, en, fx, LD, emph, history) {
  if (LD.treat === false) return 'none';
  if (!rng.chance(0.18 + 0.42 * (fx.decor ?? 0.5) + (emph ? 0.15 : 0))) return 'none';
  const cands = J.TREAT_ORDER.filter(k => k !== 'none' && en.treat && en.treat[k] !== false && J.TREAT[k] && (LD.treat !== 'safe' || J.TREAT[k].safe))
    .map(k => [k, wkey(st.bias && st.bias.treat, k, J.TREAT[k].w ?? 1) * novelty(history, 'treat', k)]);
  return cands.length ? rng.wpick(cands) : 'none';
}
function pickBg(rng, st, en, fx, bgHist) {
  if (!rng.chance(0.2 + 0.35 * (fx.decor ?? 0.5) + 0.2 * (fx.bgSwitch ?? 0.35))) return 'none';
  const last = bgHist.slice(-3);
  const cands = J.BG_ORDER.filter(k => k !== 'none' && en.bg && en.bg[k] !== false && J.BG[k])
    .map(k => [k, wkey(st.bias && st.bias.bg, k, J.BG[k].w ?? 1) * (last.includes(k) ? 0.25 : 1)]);
  return cands.length ? rng.wpick(cands) : 'none';
}
function pickCam(rng, st, en, fx, LD, emph, history) {
  const cands = J.CAMERA_ORDER.filter(k => en.cam && en.cam[k] !== false && J.CAMERA[k]).map(k => {
    const D = J.CAMERA[k];
    let w = wkey(st.bias && st.bias.cam, k, D.w ?? 1) * novelty(history, 'cam', k);
    if (D.strong) w *= 0.25 + 0.9 * (fx.motion ?? 0.7) + (emph ? 0.6 : 0);
    if (LD.cam === false && k !== 'push') w *= 0.05;
    return [k, w];
  });
  return cands.length ? rng.wpick(cands) : 'push';
}
// kind 'edge' = transition at a cut boundary, 'mid' = accent in the middle of a cut
function pickFx(rng, st, en, fx, emph, fxHist, kind) {
  const g = fx.glitch ?? 0.55;
  const p = kind === 'edge' ? 0.12 + 0.38 * g + 0.12 * (fx.motion ?? 0.7) + (emph ? 0.15 : 0) : 0.05 + 0.2 * g;
  if (!rng.chance(p)) return null;
  const last = fxHist.slice(-3);
  const cands = J.FXE_ORDER.filter(k => { const D = J.FXE[k]; return D && !D.builtin && en.fx && en.fx[k] !== false && (kind === 'edge' ? D.edge !== false : D.mid); })
    .map(k => { const D = J.FXE[k]; let w = wkey(st.bias && st.bias.fx, k, D.w ?? 1) * (last.includes(k) ? 0.2 : 1); if (D.glitchy) w *= 0.3 + g * 1.4; return [k, w]; });
  return cands.length ? rng.wpick(cands) : null;
}

J.designSize = (aspect) => {
  if (aspect === '9:16') return [1080, 1920];
  if (aspect === '1:1') return [1440, 1440];
  if (aspect === '4:5') return [1440, 1800];
  if (aspect === '21:9') return [2520, 1080];
  if (aspect === '4:3') return [1440, 1080];
  if (aspect === '3:4') return [1080, 1440];
  return [1920, 1080];
};
J.outputSize = (project) => {
  const [W, H] = J.designSize(project ? project.aspect : '16:9');
  const targetRes = parseInt(project && project.res, 10) || 1080;
  const k = targetRes / Math.min(W, H);
  return [Math.round(W * k / 2) * 2, Math.round(H * k / 2) * 2];
};
})();
