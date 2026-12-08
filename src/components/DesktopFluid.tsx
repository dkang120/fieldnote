"use client";

import { useEffect } from "react";

/* Lays the desktop frame out across the full window, with text at its real size.
   Each page is a 1440 Figma frame of fixed-height bands with absolutely positioned content.
   globals.css widens the frame to --fw, stretches full-width bands and counter-scales small text.
   For each band this:
   - measures every positioned child at the design width and design text size (.fl-measure),
   - keeps each child's size and moves it so its centre sits at the same fraction of the band width;
     rows that tile the band edge to edge, and wide pieces (≥ 1000px), stretch instead,
   - pushes content down when text above it got taller (keeping the designed gap), growing the band,
   - centres flex rows (product hero, How it's made) as one block.
   Writes only the CSS `translate` property, inline width and band height. */

const BAND = ':is([class~="w-[1440px]"], .fn-bleed):not(.fixed, img)';
const WIDE = 1000;

type Box = { l: number; t: number; w: number; h: number };
type Kid = { el: HTMLElement; d: Box; n?: Box; dx: number; dy: number; width?: number };

const rel = (el: Element, base: DOMRect, z: number): Box => {
  const r = el.getBoundingClientRect();
  return { l: (r.left - base.left) / z, t: (r.top - base.top) / z, w: r.width / z, h: r.height / z };
};

function kidsOf(band: HTMLElement) {
  const out: HTMLElement[] = [];
  for (const el of Array.from(band.querySelectorAll<HTMLElement>("*"))) {
    if (el.offsetParent !== band || el.matches(BAND)) continue;
    if (getComputedStyle(el).position !== "absolute") continue;
    out.push(el);
  }
  return out;
}

function run() {
  const zd = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--zd")) || 1;
  for (const frame of Array.from(document.querySelectorAll<HTMLElement>(".bp-d"))) {
    if (!frame.getClientRects().length) continue;
    frame.querySelectorAll<HTMLElement>("[data-fl]").forEach((el) => {
      el.style.translate = "";
      if (el.dataset.flw !== undefined) el.style.width = el.dataset.flw;
    });
    frame.querySelectorAll<HTMLElement>("[data-flh]").forEach((el) => { el.style.height = el.dataset.flh || ""; });

    frame.querySelectorAll<HTMLElement>("[data-flt]").forEach((el) => { el.style.width = el.dataset.flt || ""; });

    // 1. design measurements
    frame.classList.add("fl-measure");
    // absolutely positioned fixed-width text boxes (no images inside) widen with the text so lines break as designed
    const ts = 1 / zd;
    const texts: { el: HTMLElement; w: number }[] = [];
    if (ts > 1.001) {
      for (const el of Array.from(frame.querySelectorAll<HTMLElement>('[class*=" w-["], [class^="w-["], [style*="width"]'))) {
        if (el.matches(BAND) || el.matches("[data-fl-keep]") || el.querySelector("img, svg, picture, video, input, textarea, select")) continue;
        if (el.tagName === "IMG" || !(el.textContent || "").trim()) continue;
        const cs = getComputedStyle(el);
        if (cs.position !== "absolute") continue; // flex/flow layouts reflow on their own
        // visual boxes (cards, panels, buttons) keep their designed size
        if (cs.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0) continue;
        const r = el.getBoundingClientRect();
        const w = r.width / zd;
        if (w < 24 || w >= 700) continue;
        const op = el.offsetParent as HTMLElement | null; // must still fit inside its box once widened
        if (op && !op.matches(BAND)) {
          const pr = op.getBoundingClientRect();
          if ((r.left - pr.left) / zd + w * ts > pr.width / zd + 1) continue;
        }
        texts.push({ el, w });
      }
    }
    const bands = Array.from(frame.querySelectorAll<HTMLElement>(BAND));
    const plan = bands.map((band) => {
      const br = band.getBoundingClientRect();
      const kids: Kid[] = kidsOf(band).map((el) => ({ el, d: rel(el, br, zd), dx: 0, dy: 0 }));
      const flexRow: HTMLElement[] = [];
      const bcs = getComputedStyle(band);
      if (bcs.display.includes("flex") && !bcs.flexDirection.startsWith("column") && band.tagName !== "HEADER" && band.tagName !== "FOOTER") {
        for (const ch of Array.from(band.children) as HTMLElement[]) {
          const p = getComputedStyle(ch).position;
          if (p !== "absolute" && p !== "fixed" && !ch.matches(BAND)) flexRow.push(ch);
        }
      }
      return { band, h0: br.height / zd, kids, flexRow };
    });
    // positioned containers below band level: their absolutely positioned children get the vertical pass too
    const inner = new Map<HTMLElement, { h0: number; kids: Kid[] }>();
    for (const el of Array.from(frame.querySelectorAll<HTMLElement>("*"))) {
      const op = el.offsetParent as HTMLElement | null;
      if (!op || op.matches(BAND) || !frame.contains(op) || op === frame) continue;
      if (getComputedStyle(el).position !== "absolute") continue;
      const opr = op.getBoundingClientRect();
      if (!inner.has(op)) inner.set(op, { h0: opr.height / zd, kids: [] });
      inner.get(op)!.kids.push({ el, d: rel(el, opr, zd), dx: 0, dy: 0 });
    }
    frame.classList.remove("fl-measure");
    for (const { el, w } of texts) {
      if (el.dataset.flt === undefined) el.dataset.flt = el.style.width;
      el.style.width = `${(w * ts).toFixed(2)}px`;
    }

    // 2. horizontal placement
    for (const { band, kids, flexRow } of plan) {
      const bw = band.getBoundingClientRect().width / zd;
      const k = bw / 1440;
      // rows that tile the band: same top, together span ≥ 95% with no gaps
      const rows = new Map<number, Kid[]>();
      for (const kd of kids) if (kd.d.w >= 120 && kd.d.w < WIDE) {
        const key = Math.round(kd.d.t);
        rows.set(key, [...(rows.get(key) || []), kd]);
      }
      const tiled = new Set<Kid>();
      rows.forEach((row) => {
        if (row.length < 2) return;
        row.sort((a, b) => a.d.l - b.d.l);
        const span = row[row.length - 1].d.l + row[row.length - 1].d.w - row[0].d.l;
        const gaps = row.slice(1).every((kd, i) => Math.abs(kd.d.l - (row[i].d.l + row[i].d.w)) <= 6);
        if (gaps && span >= 1440 * 0.95) row.forEach((kd) => tiled.add(kd));
      });
      if (Math.abs(k - 1) > 0.001) {
        // left-aligned stacks (same design left edge) move together, by the centre of their union
        const stacks = new Map<number, Kid[]>();
        for (const kd of kids) {
          if (kd.el.matches(".fn-bleed-l, .fn-bleed-r")) { kd.dx = kd.d.l * (k - 1); kd.width = kd.d.w * k; } // edge-to-edge photo pairs stretch
          else if (tiled.has(kd)) kd.dx = (bw - 1440) / 2; // product grids stay one centred block
          else if (kd.d.w >= WIDE) { kd.dx = kd.d.l * (k - 1); kd.width = kd.d.w * k; }
          else {
            let key = Math.round(kd.d.l);
            for (const s of Array.from(stacks.keys())) if (Math.abs(s - kd.d.l) <= 3) key = s;
            stacks.set(key, [...(stacks.get(key) || []), kd]);
          }
        }
        stacks.forEach((g) => {
          const l = Math.min(...g.map((x) => x.d.l)), r = Math.max(...g.map((x) => x.d.l + x.d.w));
          const dx = ((l + r) / 2) * (k - 1);
          g.forEach((x) => { x.dx = dx; });
        });
        for (const ch of flexRow) { ch.dataset.fl = ""; ch.style.translate = `${((bw - 1440) / 2).toFixed(2)}px 0`; }
      }
      for (const kd of kids) {
        kd.el.dataset.fl = "";
        kd.el.style.translate = `${kd.dx.toFixed(2)}px 0`;
        if (kd.width !== undefined) {
          if (kd.el.dataset.flw === undefined) kd.el.dataset.flw = kd.el.style.width;
          kd.el.style.width = `${kd.width.toFixed(2)}px`;
        }
      }
    }

    // 3. vertical: push content below text that grew (bands, then nested positioned boxes)
    const depth = (e: Element) => { let n = 0; for (let x: Element | null = e; x; x = x.parentElement) n++; return n; };
    Array.from(inner.entries()).sort((a, b) => depth(b[0]) - depth(a[0])).forEach(([op, v]) => push(op, v.kids, v.h0, zd, true));
    for (const p of plan) push(p.band, p.kids, p.h0, zd);
  }
}

function push(box: HTMLElement, kids: Kid[], h0: number, zd: number, nested = false) {
  if (!kids.length) return;
  const br = box.getBoundingClientRect();
  for (const kd of kids) kd.n = rel(kd.el, br, zd);
  const order = [...kids].sort((a, b) => a.d.t - b.d.t);
  let bottom0 = 0, bottom1 = 0;
  // walk rows (same design top ± 3px) so a row moves together
  for (let i = 0; i < order.length; ) {
    let j = i;
    while (j < order.length && order[j].d.t - order[i].d.t <= 3) j++;
    const row = order.slice(i, j);
    let dy = 0;
    for (const b of row) {
      for (const a of order.slice(0, i)) {
        if (a.d.w >= WIDE) continue; // full-width photos and rules don't push
        if (a.d.t + a.d.h > b.d.t + 2) continue; // designed overlap (caption on a photo)
        const nb = b.n!, na = a.n!;
        if (na.l + na.w <= nb.l || nb.l + nb.w <= na.l) continue; // different column
        dy = Math.max(dy, na.h - a.d.h + a.dy);
      }
    }
    for (const b of row) {
      b.dy = dy;
      // full-width pieces count too, so a band only grows when text pushes past its lowest content
      bottom0 = Math.max(bottom0, b.d.t + b.d.h); bottom1 = Math.max(bottom1, b.d.t + b.n!.h + b.dy);
    }
    i = j;
  }
  for (const kd of kids) if (kd.dy > 0.5) {
    kd.el.dataset.fl = "";
    const cur = (kd.el.style.translate || "0px").split(" ")[0];
    kd.el.style.translate = `${cur} ${kd.dy.toFixed(2)}px`;
  }
  const extra = bottom1 - bottom0;
  // a band grows to keep its bottom margin; a nested box only grows if it has an explicit height
  if (extra > 0.5 && bottom0 > 0 && (!nested || box.style.height || /\bh-\[/.test(box.className))) {
    if (box.dataset.flh === undefined) { box.dataset.flh = box.style.height; box.style.setProperty("--flh0", `${h0}px`); }
    box.style.height = `${(h0 + extra).toFixed(2)}px`;
  }
}

export function DesktopFluid() {
  useEffect(() => {
    let raf = 0;
    let busy = false;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        busy = true;
        try { run(); } finally { requestAnimationFrame(() => { busy = false; }); }
      });
    };
    schedule();
    addEventListener("resize", schedule);
    document.fonts?.ready.then(schedule);
    const mo = new MutationObserver((list) => {
      if (busy) return;
      if (list.some((m) => m.type === "childList" || (m.type === "attributes" && m.attributeName === "class"))) schedule();
    });
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    return () => { removeEventListener("resize", schedule); mo.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
