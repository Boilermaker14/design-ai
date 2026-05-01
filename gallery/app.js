/* ═══════════════════════════════════════════════════════════
   DESIGN-AI GALLERY — app.js   (10 structural variant renderers)
   ═══════════════════════════════════════════════════════════ */

let galleryData = null;
let isolatedScaffolds = {};
let currentCategory = 'all';
let searchQuery = '';

async function loadIsolatedScaffolds() {
  try {
    const res = await fetch('brand-scaffolds.json', { cache: 'no-store' });
    if (!res.ok) return;
    const payload = await res.json();
    isolatedScaffolds = payload?.scaffolds || {};
  } catch {
    isolatedScaffolds = {};
  }
}

function getIsolatedScaffold(t) {
  return isolatedScaffolds[t.slug] || null;
}

// ── Color helper ─────────────────────────────────────────
function clr(t, role) { return t.colors[role] || t.colors.accent || '#6366f1'; }

// ── CSS variables for a theme ────────────────────────────
function cssVars(t) {
  const o = t.overrides || {};
  const dark = !!o.darkCard;
  const bg      = dark ? (t.colors.bg      || '#0a0a0a') : (t.colors.bg      || '#ffffff');
  const surface = dark ? (t.colors.surface || '#111111') : (t.colors.surface || '#f8fafc');
  const text    = dark ? (t.colors.text    || '#f0f0f0') : (t.colors.text    || '#111111');
  const muted   = dark ? 'rgba(255,255,255,0.45)' : (t.colors.muted || '#64748b');
  const border  = dark ? 'rgba(255,255,255,0.10)' : (t.colors.border || '#e2e8f0');
  const accent    = t.colors.accent    || '#6366f1';
  const accentAlt = t.colors.accentAlt || accent;
  const success   = t.colors.success   || '#22c55e';
  const warning   = t.colors.warning   || '#f59e0b';
  const danger    = t.colors.danger    || '#ef4444';
  const radMap = { none:'0px', sharp:'2px', soft:'4px', rounded:'8px', pill:'9999px' };
  const rad = radMap[o.buttonRadius] || t.radius?.md || '8px';
  const ffHead = t.fonts?.heading || t.fonts?.primary || 'system-ui,sans-serif';
  const ffBody = t.fonts?.body    || t.fonts?.primary || 'system-ui,sans-serif';
  const ffMono = t.fonts?.mono || 'monospace';
  return `--bg:${bg};--surface:${surface};--accent:${accent};--alt:${accentAlt};`
       + `--text:${text};--muted:${muted};--border:${border};`
       + `--ok:${success};--warn:${warning};--err:${danger};--rad:${rad};`
       + `--fh:${ffHead};--fb:${ffBody};--fm:${ffMono};`;
}

// ── SVG helpers ──────────────────────────────────────────
function sparkSvg(vals, color, w=80, h=28) {
  if (!vals || vals.length < 2) return '';
  const min = Math.min(...vals), max = Math.max(...vals), range = max-min||1;
  const step = w / (vals.length-1);
  const pts = vals.map((v,i) => `${(i*step).toFixed(1)},${(h-((v-min)/range)*(h-4)+2).toFixed(1)}`).join(' ');
  const uid = color.replace(/[^a-z0-9]/gi,'x');
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g${uid}" x1="0" y1="0" x2="0" y2="1">
<stop offset="0%" stop-color="${color}" stop-opacity="0.28"/><stop offset="100%" stop-color="${color}" stop-opacity="0"/>
</linearGradient></defs>
<polygon points="${pts} ${w},${h} 0,${h}" fill="url(#g${uid})"/>
<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}

function lineSvg(months, series, colors, w=240, h=56) {
  if (!series?.length) return '';
  const allV = series.flatMap(s=>s.values||[]);
  if (!allV.length) return '';
  const min=Math.min(...allV), max=Math.max(...allV), range=max-min||1;
  const n = Math.max((months||[]).length, series[0]?.values?.length||2, 2);
  const step = w/(n-1);
  const lines = series.map((s,si)=>{
    const pts=(s.values||[]).map((v,i)=>`${(i*step).toFixed(1)},${(h-((v-min)/range)*(h-8)+4).toFixed(1)}`).join(' ');
    return `<polyline points="${pts}" fill="none" stroke="${colors[si]||'#888'}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');
  const mths = months||[];
  const lbl = [mths[0],mths[Math.floor(mths.length/2)],mths[mths.length-1]].filter(Boolean);
  const lblSvg = lbl.map((m,i,a)=>`<text x="${i===0?2:i===a.length-1?w-2:w/2}" y="${h+10}" font-size="7" fill="currentColor" opacity="0.40" text-anchor="${i===0?'start':i===a.length-1?'end':'middle'}">${m}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h+12}" width="${w}" height="${h+12}" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">${lines}${lblSvg}</svg>`;
}

function barSvg(items, accent, w=200, h=56) {
  if (!items?.length) return '';
  const max=Math.max(...items.map(i=>i.value||0))||1;
  const bw=Math.max(4,Math.floor(w/items.length)-4);
  const rects=items.map((item,i)=>{
    const bh=Math.max(3,((item.value||0)/max)*(h-12));
    const x=i*(bw+4)+2, y=h-bh-12;
    const lbl=(item.label||'').slice(0,5);
    return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="2" fill="${accent}" opacity="${(0.5+0.5*(item.value||0)/max).toFixed(2)}"/>
<text x="${x+bw/2}" y="${h}" font-size="6" fill="currentColor" opacity="0.45" text-anchor="middle">${lbl}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">${rects}</svg>`;
}

// ── Data normalization / accessors ───────────────────────
function normalizeKpis(ds) {
  const source = Array.isArray(ds?.kpis) ? ds.kpis : [];
  return source.map((item, idx) => {
    const formatted = item?.formatted ?? item?.value ?? item?.formattedValue ?? '—';
    const delta = typeof item?.delta === 'string' ? item.delta : '';
    let trend = item?.trend;
    if (trend !== 'up' && trend !== 'down') {
      if (Array.isArray(item?.trend) && item.trend.length >= 2) {
        trend = item.trend[item.trend.length - 1] >= item.trend[0] ? 'up' : 'down';
      } else {
        trend = delta.trim().startsWith('-') ? 'down' : 'up';
      }
    }
    return {
      label: item?.label ?? `Metric ${idx + 1}`,
      formatted,
      delta,
      trend,
    };
  });
}

function normalizeTimeseries(ds) {
  const ts = ds?.timeseries;
  if (Array.isArray(ts)) {
    const series = ts.map((s, idx) => ({
      name: s?.name ?? s?.label ?? `Series ${idx + 1}`,
      values: Array.isArray(s?.values) ? s.values : [],
    }));
    const labels = Array.isArray(ts?.[0]?.months) ? ts[0].months : [];
    return { labels, series };
  }
  if (ts && Array.isArray(ts.series)) {
    const labels = Array.isArray(ts.labels) ? ts.labels : [];
    const series = ts.series.map((s, idx) => ({
      name: s?.name ?? s?.label ?? `Series ${idx + 1}`,
      values: Array.isArray(s?.values) ? s.values : [],
    }));
    return { labels, series };
  }
  return { labels: [], series: [] };
}

function normalizeBars(ds) {
  const bars = ds?.bars;
  if (Array.isArray(bars)) {
    return bars.map((b, idx) => ({
      label: b?.label ?? b?.name ?? `Segment ${idx + 1}`,
      value: Number(b?.value ?? 0),
    }));
  }
  if (bars && Array.isArray(bars.labels) && Array.isArray(bars.values)) {
    return bars.labels.map((label, idx) => ({
      label: String(label),
      value: Number(bars.values[idx] ?? 0),
    }));
  }
  return [];
}

function normalizeHighlights(ds) {
  const list = Array.isArray(ds?.highlights) ? ds.highlights : [];
  return list.map((item) => {
    if (typeof item === 'string') return { title: item, text: item };
    return {
      title: item?.title ?? item?.text ?? 'Insight',
      text: item?.text ?? item?.title ?? 'Insight',
    };
  });
}

function normalizeTable(ds) {
  const rows = Array.isArray(ds?.table) ? ds.table : [];
  return rows.slice(0, 4).map((row) => ({
    account: row?.account ?? row?.name ?? row?.[0] ?? '—',
    stage: row?.stage ?? row?.owner ?? row?.[1] ?? '—',
    arr: row?.arr ?? row?.score ?? row?.[2] ?? '—',
    health: row?.health ?? row?.status ?? row?.[3] ?? '—',
  }));
}

const gv = ds => normalizeTimeseries(ds).series?.[0]?.values || [];
const gm = ds => normalizeTimeseries(ds).labels || [];
const gs = ds => normalizeTimeseries(ds).series || [];
const gb = ds => normalizeBars(ds);
const gh = ds => normalizeHighlights(ds);
const gt = ds => normalizeTable(ds);
const gk = (ds,n=4) => normalizeKpis(ds).slice(0,n);

// ── VARIANT 1: dark_cinema ───────────────────────────────
function renderCinema(t, ds) {
  const ac=clr(t,'accent'), v=cssVars(t);
  const fh=`font-family:var(--fh);`, fb=`font-family:var(--fb);`;
  const kpis=gk(ds);
  const note=t.overrides?.specialNote||'';
  const poster=`<div style="height:72px;background:linear-gradient(135deg,${ac}40,transparent 55%);margin-bottom:12px;display:flex;align-items:flex-end;padding:10px">
    <span style="${fh}font-size:20px;font-weight:900;letter-spacing:-.04em">${t.name}</span></div>`;
  const metrics=kpis.map(k=>`<div style="border-top:1px solid rgba(255,255,255,0.07);padding:10px 0">
    <div style="${fh}font-size:8px;letter-spacing:.14em;text-transform:uppercase;opacity:.38;margin-bottom:2px">${k.label}</div>
    <div style="${fh}font-size:25px;font-weight:800;letter-spacing:-.05em;line-height:1">${k.formatted}</div>
    <div style="font-size:9px;margin-top:2px;color:${k.trend==='up'?'#4ade80':'#f87171'}">${k.trend==='up'?'▲':'▼'} ${k.delta}</div></div>`).join('');
  const chart=`<div style="margin-top:12px;opacity:.7">${lineSvg(gm(ds),gs(ds).slice(0,2),[ac,'rgba(255,255,255,0.22)'],238,50)}</div>`;
  return `<div style="${v}min-height:330px;background:var(--bg);color:var(--text);padding:14px;font-family:var(--fb)">
    ${poster}${metrics}${chart}
    ${note?`<div style="margin-top:8px;font-size:7px;opacity:.22">${note}</div>`:''}</div>`;
}

// ── VARIANT 2: dark_technical ────────────────────────────
function renderTechnical(t, ds) {
  const ac=clr(t,'accent'), v=cssVars(t);
  const fm=`font-family:var(--fm);`, fh=`font-family:var(--fh);`;
  const kpis=gk(ds); const note=t.overrides?.specialNote||'';
  const topbar=`<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:7px;border-bottom:1px solid rgba(255,255,255,0.08);margin-bottom:11px">
    <span style="${fh}font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:${ac}">${t.name}</span>
    <span style="${fm}font-size:7px;opacity:.28">● LIVE</span></div>`;
  const grid=kpis.map(k=>`<div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:3px;padding:8px 9px">
    <div style="${fm}font-size:7px;opacity:.38;letter-spacing:.08em;text-transform:uppercase;margin-bottom:3px">${k.label}</div>
    <div style="${fm}font-size:17px;font-weight:700;color:${ac}">${k.formatted}</div>
    <div style="font-size:7px;opacity:.42;margin-top:2px">${k.trend==='up'?'↑':'↓'} ${k.delta}</div></div>`).join('');
  const chart=`<div style="border:1px solid rgba(255,255,255,0.06);border-radius:3px;padding:9px;margin-bottom:9px">${lineSvg(gm(ds),gs(ds),[ac,'rgba(255,255,255,0.20)','rgba(255,255,255,0.08)'],236,48)}</div>`;
  const rows=gt(ds);
  const tbl=`<table style="width:100%;border-collapse:collapse">
    <thead><tr>${['Account','Stage','ARR','Health'].map(h=>`<th style="${fm}font-size:6px;opacity:.30;text-align:left;padding:3px 5px;border-bottom:1px solid rgba(255,255,255,0.06);font-weight:400;letter-spacing:.07em">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr style="border-bottom:1px solid rgba(255,255,255,0.04)">${[r.account||r[0]||'—',r.stage||r[1]||'—',r.arr||r[2]||'—',r.health||r[3]||'—'].map(c=>`<td style="${fm}font-size:8px;padding:4px 5px;opacity:.60">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return `<div style="${v}min-height:330px;background:var(--bg);color:var(--text);padding:13px;font-family:var(--fb)">
    ${topbar}<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:10px">${grid}</div>${chart}${tbl}
    ${note?`<div style="margin-top:8px;font-size:7px;opacity:.20;${fm}">${note}</div>`:''}</div>`;
}

// ── VARIANT 3: minimal_modern ────────────────────────────
function renderMinimal(t, ds) {
  const ac=clr(t,'accent'), v=cssVars(t);
  const fh=`font-family:var(--fh);`;
  const kpis=gk(ds); const note=t.overrides?.specialNote||'';
  const bigK=kpis[0];
  return `<div style="${v}min-height:330px;background:var(--bg);color:var(--text);padding:28px;font-family:var(--fb)">
    <div style="${fh}font-size:7px;letter-spacing:.22em;text-transform:uppercase;opacity:.28;margin-bottom:20px">${t.name}</div>
    <div style="margin-bottom:26px">
      <div style="${fh}font-size:44px;font-weight:800;letter-spacing:-.06em;line-height:1;color:${ac}">${bigK?.formatted||'—'}</div>
      <div style="font-size:10px;opacity:.38;margin-top:5px;${fh}">${bigK?.label||''}</div></div>
    ${kpis.slice(1).map(k=>`<div style="border-top:1px solid rgba(0,0,0,0.07);padding:9px 0">
      <div style="font-size:8px;opacity:.36;margin-bottom:2px;${fh}">${k.label}</div>
      <div style="${fh}font-size:18px;font-weight:700;letter-spacing:-.03em">${k.formatted}</div></div>`).join('')}
    <div style="margin-top:18px;padding-top:16px;border-top:1px solid rgba(0,0,0,0.05)">${lineSvg(gm(ds),gs(ds).slice(0,1),[ac],234,42)}</div>
    <div style="margin-top:12px">${barSvg(gb(ds).slice(0,5),ac,234,38)}</div>
    ${note?`<div style="margin-top:16px;font-size:7px;opacity:.20">${note}</div>`:''}</div>`;
}

// ── VARIANT 4: playful ───────────────────────────────────
function renderPlayful(t, ds) {
  const ac=clr(t,'accent'), alt=t.colors.accentAlt||t.colors.success||'#22c55e', v=cssVars(t);
  const fh=`font-family:var(--fh);`;
  const kpis=gk(ds); const note=t.overrides?.specialNote||'';
  const dark=t.overrides?.darkCard;
  const band=`<div style="background:linear-gradient(135deg,${ac},${alt});padding:13px 16px;margin:-14px -14px 12px -14px;border-radius:11px 11px 0 0">
    <div style="${fh}font-size:13px;font-weight:800;color:#fff;letter-spacing:-.02em">${t.name}</div>
    <div style="font-size:9px;color:rgba(255,255,255,.60);margin-top:1px">${gh(ds)[0]?.title||'Live Analytics'}</div></div>`;
  const err=t.colors.danger||'#ef4444';
  const badges=kpis.map(k=>`<div style="background:${k.trend==='up'?ac+'18':err+'12'};border:1.5px solid ${k.trend==='up'?ac+'50':err+'40'};border-radius:9999px;padding:6px 11px;display:inline-block;margin:2px">
    <div style="font-size:7px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;opacity:.52;${fh}">${k.label}</div>
    <div style="${fh}font-size:16px;font-weight:800;letter-spacing:-.03em;color:${k.trend==='up'?ac:err}">${k.formatted}</div></div>`).join('');
  const spark=`<div style="margin-top:9px">${sparkSvg(gv(ds),ac,232,34)}</div>`;
  const bars=`<div style="margin-top:10px">${barSvg(gb(ds).slice(0,5),ac,218,44)}</div>`;
  const btn=`<div style="margin-top:12px"><button style="background:linear-gradient(135deg,${ac},${alt});color:#fff;border:none;border-radius:9999px;padding:7px 18px;font-size:11px;font-weight:700;cursor:pointer;${fh}">View Report →</button></div>`;
  return `<div style="${v}min-height:330px;background:${dark?(t.colors.bg||'#0d0d0d'):'#ffffff'};color:var(--text);padding:14px;font-family:var(--fb);border-radius:11px;overflow:hidden">
    ${band}<div style="margin-bottom:8px">${badges}</div>${spark}${bars}${btn}
    ${note?`<div style="margin-top:8px;font-size:7px;opacity:.26">${note}</div>`:''}</div>`;
}

// ── VARIANT 5: enterprise ────────────────────────────────
function renderEnterprise(t, ds) {
  const ac=clr(t,'accent'), v=cssVars(t);
  const fh=`font-family:var(--fh);`;
  const kpis=gk(ds); const note=t.overrides?.specialNote||'';
  const ok=t.colors.success||'#22c55e', err=t.colors.danger||'#ef4444';
  const hdr=`<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;border-bottom:2px solid ${ac};margin-bottom:11px">
    <span style="${fh}font-size:11px;font-weight:700;letter-spacing:.02em">${t.name} Analytics</span>
    <span style="font-size:7px;background:${ac};color:#fff;padding:2px 6px;border-radius:2px;font-weight:600;letter-spacing:.05em">LIVE</span></div>`;
  const strip=kpis.map(k=>`<div style="flex:1;border-right:1px solid rgba(0,0,0,0.07);padding:0 8px;text-align:center">
    <div style="font-size:7px;text-transform:uppercase;letter-spacing:.08em;opacity:.40;margin-bottom:3px;${fh}">${k.label}</div>
    <div style="${fh}font-size:18px;font-weight:700;letter-spacing:-.02em">${k.formatted}</div>
    <div style="font-size:8px;margin-top:2px;color:${k.trend==='up'?ok:err}">${k.trend==='up'?'+':'-'}${k.delta}</div></div>`).join('');
  const kRow=`<div style="display:flex;background:rgba(0,0,0,0.015);border:1px solid rgba(0,0,0,0.07);border-radius:2px;padding:9px 0;margin-bottom:11px">${strip}</div>`;
  const chart=`<div style="border:1px solid rgba(0,0,0,0.07);border-radius:2px;padding:9px">${lineSvg(gm(ds),gs(ds).slice(0,2),[ac,ac+'55'],234,46)}</div>`;
  const rows=gt(ds);
  const tbl=`<table style="width:100%;border-collapse:collapse;margin-top:10px;font-size:9px">
    <thead><tr>${['Account','Stage','ARR','Health'].map(h=>`<th style="text-align:left;padding:4px 6px;font-size:7px;text-transform:uppercase;letter-spacing:.06em;opacity:.38;font-weight:600;${fh}">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((r,ri)=>`<tr style="border-top:1px solid rgba(0,0,0,0.05);background:${ri%2?'rgba(0,0,0,0.01)':'transparent'}">${[r.account||r[0]||'—',r.stage||r[1]||'—',r.arr||r[2]||'—',r.health||r[3]||'—'].map(c=>`<td style="padding:4px 6px;opacity:.72">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return `<div style="${v}min-height:330px;background:var(--bg);color:var(--text);padding:15px;font-family:var(--fb)">
    ${hdr}${kRow}${chart}${tbl}
    ${note?`<div style="margin-top:9px;font-size:7px;opacity:.20">${note}</div>`:''}</div>`;
}

// ── VARIANT 6: consumer_warm ─────────────────────────────
function renderConsumer(t, ds) {
  const ac=clr(t,'accent'), v=cssVars(t);
  const fh=`font-family:var(--fh);`;
  const kpis=gk(ds); const note=t.overrides?.specialNote||'';
  const warmBg=t.colors.surface||'#faf8f5';
  const ok=t.colors.success||'#22c55e';
  const hdr=`<div style="background:${ac};padding:16px;margin:-14px -14px 14px -14px;border-radius:11px 11px 0 0">
    <div style="font-size:8px;letter-spacing:.14em;text-transform:uppercase;opacity:.7;color:#fff;margin-bottom:2px;${fh}">${t.name}</div>
    <div style="${fh}font-size:21px;font-weight:800;color:#fff;letter-spacing:-.03em;line-height:1.1">${gh(ds)[0]?.title||'Your Summary'}</div></div>`;
  const cards=kpis.map(k=>`<div style="background:#fff;border-radius:9px;padding:11px;box-shadow:0 2px 8px rgba(0,0,0,0.07)">
    <div style="font-size:7px;opacity:.42;margin-bottom:2px;${fh}">${k.label}</div>
    <div style="${fh}font-size:19px;font-weight:800;letter-spacing:-.03em;color:${ac}">${k.formatted}</div>
    <div style="font-size:8px;margin-top:3px;color:${k.trend==='up'?ok:'#ef4444'}">${k.trend==='up'?'▲':'▼'}</div></div>`).join('');
  const strip=`<div style="background:linear-gradient(135deg,${ac}28,${ac}0a);border-radius:7px;height:44px;margin-top:10px;display:flex;align-items:center;padding:0 10px">${sparkSvg(gv(ds),ac,190,32)}</div>`;
  const cta=`<div style="margin-top:12px;text-align:center"><button style="background:${ac};color:#fff;border:none;border-radius:9999px;padding:8px 24px;font-size:11px;font-weight:700;cursor:pointer;${fh}">Explore now</button></div>`;
  return `<div style="${v}min-height:330px;background:${warmBg};color:var(--text);padding:14px;font-family:var(--fb);border-radius:11px;overflow:hidden">
    ${hdr}<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px">${cards}</div>${strip}${cta}
    ${note?`<div style="margin-top:9px;font-size:7px;opacity:.26">${note}</div>`:''}</div>`;
}

// ── VARIANT 7: fintech ───────────────────────────────────
function renderFintech(t, ds) {
  const ac=clr(t,'accent'), v=cssVars(t);
  const fh=`font-family:var(--fh);`, fm=`font-family:var(--fm);`;
  const kpis=gk(ds); const note=t.overrides?.specialNote||'';
  const dark=t.overrides?.darkCard;
  const bord=dark?'rgba(255,255,255,0.07)':'rgba(0,0,0,0.07)';
  const bgSec=dark?'rgba(255,255,255,0.04)':'rgba(0,0,0,0.02)';
  const ok=t.colors.success||'#22c55e';
  const top=`<div style="display:flex;align-items:baseline;gap:9px;margin-bottom:16px">
    <div style="${fh}font-size:34px;font-weight:800;letter-spacing:-.06em;line-height:1">${kpis[0]?.formatted||'—'}</div>
    <div style="font-size:9px;opacity:.38;${fh}">total pipeline</div>
    <div style="margin-left:auto;font-size:10px;font-weight:600;color:${kpis[0]?.trend==='up'?ok:'#ef4444'}">${kpis[0]?.trend==='up'?'↑':'↓'} ${kpis[0]?.delta||''}</div></div>`;
  const chart=`<div style="background:${bgSec};border-radius:4px;padding:9px;margin-bottom:11px">${lineSvg(gm(ds),gs(ds).slice(0,1),[ac],228,52)}</div>`;
  const stats=kpis.slice(1).map(k=>`<div style="border-top:1px solid ${bord};padding:7px 0;display:flex;justify-content:space-between;align-items:center">
    <div style="font-size:9px;opacity:.42;${fh}">${k.label}</div>
    <div style="display:flex;align-items:center;gap:5px">
      <div style="${fm}font-size:14px;font-weight:700;letter-spacing:-.02em">${k.formatted}</div>
      <div style="font-size:8px;color:${k.trend==='up'?ok:'#ef4444'}">${k.trend==='up'?'▲':'▼'}</div></div></div>`).join('');
  const trust=['SOC 2','ISO 27001','PCI-DSS'].map(b=>`<div style="font-size:7px;font-weight:700;border:1px solid ${bord};border-radius:3px;padding:2px 6px;opacity:.48;${fm}">${b}</div>`).join('');
  return `<div style="${v}min-height:330px;background:var(--bg);color:var(--text);padding:19px;font-family:var(--fb)">
    <div style="font-size:7px;opacity:.28;letter-spacing:.16em;text-transform:uppercase;margin-bottom:5px;${fh}">${t.name}</div>
    ${top}${chart}${stats}
    <div style="display:flex;gap:5px;margin-top:10px;flex-wrap:wrap">${trust}</div>
    ${note?`<div style="margin-top:9px;font-size:7px;opacity:.20">${note}</div>`:''}</div>`;
}

// ── VARIANT 8: retail_bold ───────────────────────────────
function renderRetail(t, ds) {
  const ac=clr(t,'accent'), v=cssVars(t);
  const fh=`font-family:var(--fh);`;
  const kpis=gk(ds); const note=t.overrides?.specialNote||'';
  const bars=gb(ds); const maxB=Math.max(...bars.map(b=>b.value||0))||1;
  const promo=`<div style="background:${ac};color:#fff;padding:5px 14px;margin:-14px -14px 11px -14px;display:flex;justify-content:space-between;align-items:center">
    <span style="${fh}font-size:10px;font-weight:800;letter-spacing:.04em">🔥 TOP METRICS</span>
    <span style="font-size:8px;opacity:.80">${t.name}</span></div>`;
  const badges=kpis.map(k=>`<div style="background:${k.trend==='up'?'#fef9c3':'#fff1f2'};border:1.5px solid ${k.trend==='up'?'#fde047':'#fca5a5'};border-radius:4px;padding:7px 8px">
    <div style="${fh}font-size:7px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;opacity:.55;margin-bottom:1px">${k.label}</div>
    <div style="${fh}font-size:17px;font-weight:900;letter-spacing:-.03em">${k.formatted}</div>
    <div style="font-size:7px;color:${k.trend==='up'?'#16a34a':'#dc2626'}">${k.trend==='up'?'▲ UP':'▼ DN'} ${k.delta}</div></div>`).join('');
  const catBars=bars.map(b=>`<div style="display:flex;align-items:center;gap:7px;padding:4px 0;border-bottom:1px solid rgba(0,0,0,0.05)">
    <div style="width:4px;height:20px;background:${ac};border-radius:1px;opacity:${(0.35+0.65*(b.value||0)/maxB).toFixed(2)}"></div>
    <div style="flex:1"><div style="${fh}font-size:9px;font-weight:700">${b.label}</div><div style="font-size:7px;opacity:.42">${b.value}</div></div>
    <div style="${fh}font-size:11px;font-weight:800;color:${ac}">${Math.round((b.value||0)/100)}%</div></div>`).join('');
  const cta=`<div style="background:${ac};color:#fff;padding:8px 13px;border-radius:3px;margin-top:11px;display:flex;justify-content:space-between;align-items:center">
    <span style="${fh}font-size:10px;font-weight:800">VIEW ALL DEALS</span><span>→</span></div>`;
  return `<div style="${v}min-height:330px;background:var(--bg);color:var(--text);padding:14px;font-family:var(--fb)">
    ${promo}<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;margin-bottom:11px">${badges}</div>
    <div style="border:1.5px solid rgba(0,0,0,0.08);border-radius:4px;padding:7px">${catBars}</div>${cta}
    ${note?`<div style="margin-top:8px;font-size:7px;opacity:.20">${note}</div>`:''}</div>`;
}

// ── VARIANT 9: device_premium ────────────────────────────
function renderPremium(t, ds) {
  const ac=clr(t,'accent'), v=cssVars(t);
  const fh=`font-family:var(--fh);`;
  const kpis=gk(ds); const note=t.overrides?.specialNote||'';
  const dark=t.overrides?.darkCard;
  const heroBg=dark?`linear-gradient(155deg,#111 55%,${ac}20)`:`linear-gradient(155deg,#f5f5f5 55%,${ac}14)`;
  const bord=dark?'rgba(255,255,255,0.07)':'rgba(0,0,0,0.07)';
  const hero=`<div style="background:${heroBg};border-radius:8px;padding:24px 18px;margin-bottom:16px;text-align:center">
    <div style="font-size:7px;letter-spacing:.26em;text-transform:uppercase;opacity:.28;margin-bottom:9px;${fh}">${t.name}</div>
    <div style="${fh}font-size:40px;font-weight:800;letter-spacing:-.07em;line-height:1;margin-bottom:3px">${kpis[0]?.formatted||'—'}</div>
    <div style="font-size:10px;opacity:.38;${fh}">${kpis[0]?.label||''}</div>
    <div style="width:32px;height:2px;background:${ac};margin:12px auto 0;border-radius:1px"></div></div>`;
  const spec=`<div style="display:grid;grid-template-columns:repeat(3,1fr);border:1px solid ${bord};border-radius:5px;margin-bottom:12px">
    ${kpis.slice(1,4).map((k,i)=>`<div style="text-align:center;padding:10px;border-right:${i<2?`1px solid ${bord}`:'none'}">
      <div style="${fh}font-size:15px;font-weight:700;letter-spacing:-.03em">${k.formatted}</div>
      <div style="font-size:7px;opacity:.35;margin-top:2px;letter-spacing:.10em;text-transform:uppercase;${fh}">${k.label}</div></div>`).join('')}</div>`;
  const spark=`<div style="opacity:0.50">${sparkSvg(gv(ds),ac,232,30)}</div>`;
  return `<div style="${v}min-height:330px;background:var(--bg);color:var(--text);padding:17px;font-family:var(--fb)">
    ${hero}${spec}${spark}
    ${note?`<div style="margin-top:12px;font-size:7px;opacity:.20;text-align:center">${note}</div>`:''}</div>`;
}

// ── VARIANT 10: editorial ────────────────────────────────
function renderEditorial(t, ds) {
  const ac=clr(t,'accent'), v=cssVars(t);
  const serif=`font-family:'Georgia','Times New Roman',serif;`;
  const sans=`font-family:var(--fh);`;
  const kpis=gk(ds); const note=t.overrides?.specialNote||'';
  const mast=`<div style="border-bottom:2px solid ${ac};padding-bottom:8px;margin-bottom:16px">
    <div style="${sans}font-size:7px;letter-spacing:.20em;text-transform:uppercase;opacity:.35;margin-bottom:4px">${t.name.toUpperCase()}</div>
    <div style="${serif}font-size:21px;font-weight:700;line-height:1.2;letter-spacing:-.02em">${gh(ds)[0]?.title||'Analytics Review'}</div>
    <div style="${sans}font-size:9px;opacity:.38;margin-top:3px">${gh(ds)[0]?.text||'Quarterly Business Intelligence Report'}</div></div>`;
  const quote=`<div style="border-left:3px solid ${ac};padding:7px 11px;margin:12px 0;background:rgba(0,0,0,0.02)">
    <div style="${serif}font-size:12px;line-height:1.5;font-style:italic;opacity:.72">"${kpis[0]?.formatted||''} pipeline — ${kpis[1]?.formatted||''} conversion this quarter."</div></div>`;
  const inline=kpis.map(k=>`<div style="display:flex;justify-content:space-between;border-bottom:1px solid rgba(0,0,0,0.07);padding:6px 0">
    <div style="${sans}font-size:8px;opacity:.48">${k.label}</div>
    <div style="${serif}font-size:11px;font-weight:700">${k.formatted}</div></div>`).join('');
  const chart=`<div style="margin-top:12px;opacity:.65">${lineSvg(gm(ds),gs(ds).slice(0,1),[ac],228,44)}</div>`;
  const more=`<div style="margin-top:12px;${sans}font-size:8px;color:${ac};font-weight:600;letter-spacing:.04em">READ FULL REPORT →</div>`;
  return `<div style="${v}min-height:330px;background:var(--bg);color:var(--text);padding:20px 22px;font-family:var(--fb)">
    ${mast}${quote}${inline}${chart}${more}
    ${note?`<div style="margin-top:11px;font-size:7px;opacity:.20;${sans}font-style:italic">${note}</div>`:''}</div>`;
}

// ── Dispatcher ───────────────────────────────────────────
const VARIANT_RENDERERS = {
  dark_cinema:    renderCinema,
  dark_technical: renderTechnical,
  minimal_modern: renderMinimal,
  playful:        renderPlayful,
  enterprise:     renderEnterprise,
  consumer_warm:  renderConsumer,
  fintech:        renderFintech,
  retail_bold:    renderRetail,
  device_premium: renderPremium,
  editorial:      renderEditorial,
};

function renderPreview(t) {
  const fn = VARIANT_RENDERERS[t.overrides?.variant] || renderEnterprise;
  try { return fn(t, galleryData.dataset); }
  catch(e) { return `<div style="padding:14px;color:red;font-size:9px">Error: ${e.message}</div>`; }
}

// ── Card ─────────────────────────────────────────────────
function buildCard(t) {
  const o = t.overrides || {};
  const scaffold = getIsolatedScaffold(t);
  const variant = o.variant || 'enterprise';
  const dark = !!o.darkCard;
  const ac = clr(t, 'accent');
  const cardBg = dark ? (t.colors.bg || '#0d0d0d') : '#ffffff';
  const cardText = dark ? '#f0f0f0' : '#111111';
  const bord = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.09)';
  const vlbl = variant.replace(/_/g, ' ');
  const preview = renderPreview(t);
  const badge = `<span style="background:${ac}cc;color:#fff;font-size:7px;font-weight:700;padding:2px 6px;border-radius:9999px;letter-spacing:.04em;text-transform:uppercase">${vlbl}</span>`;
  const meta = `${t.fonts?.heading||t.fonts?.primary||'system-ui'} · ${dark?'dark':'light'}`;
  const isolatedRadius = scaffold?.componentBias === 'sharp' ? '0px' : scaffold?.componentBias === 'pill' ? '24px' : null;
  const isolatedDense = scaffold?.density === 'dense';
  const isolatedToneDark = scaffold?.tone === 'dark';
  const base = `background:${isolatedToneDark ? (t.colors.bg || cardBg) : cardBg};color:${cardText};box-shadow:${isolatedDense ? `0 4px 12px rgba(0,0,0,${dark?'0.4':'0.1'})` : `0 8px 26px rgba(0,0,0,${dark?'0.45':'0.12'})`};border:1px solid ${bord};overflow:hidden`;

  if (variant === 'dark_cinema') {
    return `<article class="brand-card" data-slug="${t.slug}" data-variant="${variant}" style="${base};border-radius:${isolatedRadius || '2px'};position:relative;min-height:${isolatedDense ? '430px' : '460px'};grid-column:span 1">
      <div style="height:34px;background:linear-gradient(90deg,rgba(0,0,0,.7),transparent);display:flex;align-items:center;justify-content:space-between;padding:0 10px;border-bottom:1px solid rgba(255,255,255,.08)">
        <span style="font-size:8px;letter-spacing:.18em;opacity:.6">NOW SHOWING</span>${badge}
      </div>
      ${preview}
      <div style="position:absolute;left:14px;bottom:12px;display:flex;align-items:center;gap:8px;background:rgba(0,0,0,.55);padding:6px 10px;border:1px solid rgba(255,255,255,.1)">
        <strong style="font-size:11px">${t.name}</strong><span style="font-size:7px;opacity:.6">${meta}</span>
      </div>
    </article>`;
  }

  if (variant === 'dark_technical') {
    return `<article class="brand-card" data-slug="${t.slug}" data-variant="${variant}" style="${base};border-radius:${isolatedRadius || '4px'};display:grid;grid-template-columns:${isolatedDense ? '52px 1fr' : '58px 1fr'};min-height:${isolatedDense ? '430px' : '460px'}">
      <aside style="border-right:1px solid rgba(255,255,255,.12);padding:10px 6px;display:flex;flex-direction:column;justify-content:space-between;background:rgba(255,255,255,.02)">
        <div style="writing-mode:vertical-rl;transform:rotate(180deg);font-size:8px;letter-spacing:.14em;opacity:.45">${t.name.toUpperCase()}</div>
        <div style="font-size:7px;opacity:.5">SYS ${new Date().getFullYear()}</div>
      </aside>
      <div>
        <div style="height:30px;display:flex;align-items:center;justify-content:space-between;padding:0 10px;border-bottom:1px solid rgba(255,255,255,.1)">${badge}<span style="font-size:7px;opacity:.45">${meta}</span></div>
        ${preview}
      </div>
    </article>`;
  }

  if (variant === 'minimal_modern') {
    return `<article class="brand-card" data-slug="${t.slug}" data-variant="${variant}" style="${base};border-radius:${isolatedRadius || '0'};min-height:${isolatedDense ? '430px' : '460px'};grid-column:span 1;background:#fff;color:#111">
      <div style="height:48px;padding:0 16px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(0,0,0,.08)">
        <strong style="font-size:11px;letter-spacing:.16em;text-transform:uppercase;font-weight:600">${t.name}</strong>
        <span style="font-size:8px;opacity:.45">${meta}</span>
      </div>
      ${preview}
    </article>`;
  }

  if (variant === 'playful') {
    return `<article class="brand-card" data-slug="${t.slug}" data-variant="${variant}" style="${base};border-radius:${isolatedRadius || '22px'};position:relative;min-height:${isolatedDense ? '430px' : '460px'};transform:rotate(-.2deg)">
      <div style="position:absolute;right:10px;top:10px;z-index:2;transform:rotate(8deg)">${badge}</div>
      <div style="position:absolute;left:10px;top:10px;z-index:2;background:#fff;color:#111;border-radius:999px;padding:3px 9px;font-size:8px;font-weight:700">${t.name}</div>
      ${preview}
      <div style="padding:8px 12px;border-top:1px dashed rgba(0,0,0,.18);font-size:8px;opacity:.55">${meta}</div>
    </article>`;
  }

  if (variant === 'enterprise') {
    return `<article class="brand-card" data-slug="${t.slug}" data-variant="${variant}" style="${base};border-radius:${isolatedRadius || '4px'};min-height:${isolatedDense ? '430px' : '460px'}">
      <div style="height:30px;background:#0b1324;color:#dfe8ff;display:flex;align-items:center;justify-content:space-between;padding:0 10px;border-bottom:1px solid rgba(255,255,255,.16)">
        <span style="font-size:8px;font-weight:700;letter-spacing:.08em">${t.name} SUITE</span>${badge}
      </div>
      <div style="height:28px;display:flex;align-items:center;gap:12px;padding:0 10px;border-bottom:1px solid rgba(0,0,0,.08);font-size:7px;opacity:.6;text-transform:uppercase;letter-spacing:.06em">
        <span>Overview</span><span>Pipeline</span><span>Reports</span>
      </div>
      ${preview}
    </article>`;
  }

  if (variant === 'consumer_warm') {
    return `<article class="brand-card" data-slug="${t.slug}" data-variant="${variant}" style="${base};border-radius:${isolatedRadius || '18px'};min-height:${isolatedDense ? '430px' : '460px'};overflow:hidden">
      <div style="height:110px;background:linear-gradient(135deg,${ac}33,transparent),linear-gradient(180deg,rgba(255,255,255,.8),rgba(255,255,255,.35));padding:14px;display:flex;flex-direction:column;justify-content:flex-end;border-bottom:1px solid rgba(0,0,0,.08)">
        <div style="font-size:9px;opacity:.55;letter-spacing:.08em;text-transform:uppercase">Featured</div>
        <div style="display:flex;align-items:center;justify-content:space-between"><strong>${t.name}</strong>${badge}</div>
      </div>
      ${preview}
    </article>`;
  }

  if (variant === 'fintech') {
    return `<article class="brand-card" data-slug="${t.slug}" data-variant="${variant}" style="${base};border-radius:${isolatedRadius || '10px'};min-height:${isolatedDense ? '430px' : '460px'};background:${cardBg};color:${cardText}">
      <div style="display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;padding:10px 12px;border-bottom:1px solid ${bord}">
        <div><div style="font-size:8px;opacity:.45;letter-spacing:.08em">ACCOUNT</div><strong style="font-size:12px">${t.name}</strong></div>
        ${badge}
      </div>
      ${preview}
      <div style="padding:7px 12px;border-top:1px solid ${bord};display:flex;justify-content:space-between;font-size:8px;opacity:.55"><span>Verified</span><span>${meta}</span></div>
    </article>`;
  }

  if (variant === 'retail_bold') {
    return `<article class="brand-card" data-slug="${t.slug}" data-variant="${variant}" style="${base};border-radius:${isolatedRadius || '6px'};min-height:${isolatedDense ? '430px' : '460px'}">
      <div style="height:32px;background:${ac};color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 10px;font-size:9px;font-weight:800;letter-spacing:.03em">
        <span>${t.name.toUpperCase()} DEAL CENTER</span><span>LIMITED</span>
      </div>
      <div style="height:24px;background:#fff3cd;color:#6d4c00;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;border-bottom:1px solid rgba(0,0,0,.1)">FREE SHIPPING • MEMBER PRICE • TODAY ONLY</div>
      ${preview}
    </article>`;
  }

  if (variant === 'device_premium') {
    return `<article class="brand-card" data-slug="${t.slug}" data-variant="${variant}" style="${base};border-radius:${isolatedRadius || '14px'};min-height:${isolatedDense ? '430px' : '460px'};position:relative;overflow:hidden">
      <div style="position:absolute;left:14px;top:12px;z-index:2;font-size:8px;letter-spacing:.16em;text-transform:uppercase;opacity:.5">${t.name}</div>
      <div style="position:absolute;right:14px;top:12px;z-index:2">${badge}</div>
      <div style="position:absolute;left:0;right:0;top:0;height:76px;background:linear-gradient(180deg,rgba(0,0,0,.22),transparent)"></div>
      ${preview}
    </article>`;
  }

  if (variant === 'editorial') {
    return `<article class="brand-card" data-slug="${t.slug}" data-variant="${variant}" style="${base};border-radius:${isolatedRadius || '0'};min-height:${isolatedDense ? '430px' : '460px'};background:#fff;color:#111;border:1px solid rgba(0,0,0,.22)">
      <div style="padding:10px 14px;border-bottom:3px double rgba(0,0,0,.35);display:flex;align-items:flex-end;justify-content:space-between">
        <strong style="font-family:Georgia,serif;font-size:20px;line-height:1">${t.name}</strong>
        <span style="font-size:8px;opacity:.6">${meta}</span>
      </div>
      <div style="padding:4px 14px;border-bottom:1px solid rgba(0,0,0,.15);font-size:7px;letter-spacing:.08em;text-transform:uppercase;opacity:.55">Edition · Insights · Feature</div>
      ${preview}
    </article>`;
  }

  return `<div class="brand-card" data-slug="${t.slug}" data-variant="${variant}" style="${base};border-radius:12px;overflow:hidden;display:flex;flex-direction:column;min-height:460px">
    <div style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid ${bord}"><strong style="font-size:11px">${t.name}</strong>${badge}</div>
    <div style="flex:1;overflow:hidden">${preview}</div>
    <div style="padding:5px 12px;border-top:1px solid ${bord};font-size:7px;opacity:.30">${meta}</div>
  </div>`;
}

// ── Filter / Search ──────────────────────────────────────
function getFilteredThemes() {
  let themes = galleryData.themes;
  if (currentCategory !== 'all') themes = themes.filter(t => (t.overrides?.variant||'enterprise') === currentCategory);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    themes = themes.filter(t => t.name.toLowerCase().includes(q) ||
      (t.overrides?.variant||'').includes(q) ||
      (t.category||'').toLowerCase().includes(q));
  }
  return themes;
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  const summary = document.getElementById('summaryBar');
  const themes = getFilteredThemes();
  if (!themes.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;opacity:.4;font-size:14px">No results</div>`;
    if (summary) summary.textContent = '0 brands';
    return;
  }
  if (summary) summary.textContent = `${themes.length} brand${themes.length!==1?'s':''}`;
  grid.innerHTML = themes.map(buildCard).join('');
}

function buildCategoryTabs() {
  const container = document.getElementById('categoryTabs');
  if (!container) return;
  const variants = [...new Set(galleryData.themes.map(t => t.overrides?.variant||'enterprise'))].sort();
  const tabs = [{ id:'all', label:'All Brands' }, ...variants.map(v => ({ id:v, label:v.replace(/_/g,' ') }))];
  container.innerHTML = tabs.map(tab =>
    `<button class="cat-tab${tab.id===currentCategory?' active':''}" data-cat="${tab.id}">${tab.label}</button>`).join('');
  container.querySelectorAll('.cat-tab').forEach(btn => btn.addEventListener('click', () => {
    currentCategory = btn.dataset.cat;
    container.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery();
  }));
}

async function init() {
  if (typeof window.GALLERY_DATA === 'undefined') {
    document.body.innerHTML = '<div style="padding:40px;color:red">Error: gallery-data.js not loaded</div>';
    return;
  }
  galleryData = window.GALLERY_DATA;
  await loadIsolatedScaffolds();
  buildCategoryTabs();
  const si = document.getElementById('searchInput');
  if (si) si.addEventListener('input', e => { searchQuery = e.target.value.trim(); renderGallery(); });
  renderGallery();
}

document.addEventListener('DOMContentLoaded', init);
