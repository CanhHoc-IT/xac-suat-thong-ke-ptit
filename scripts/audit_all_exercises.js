#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "..", "xstk-web", "js", "data");
global.window = { XSTK_DATA: { chapters: [] }, XSTK_EXTRA_EXERCISES: [] };

const loadOrder = [
  "tables.js",
  "chapter1.js",
  "chapter2.js",
  "chapter3.js",
  "chapter4.js",
  "chapter5.js",
  "chapter6.js",
  "chapter1_extra.js",
  "chapter2_extra.js",
  "chapter3_extra.js",
  "chapter4_extra.js",
  "chapter5_extra_a.js",
  "chapter5_extra_b.js",
  "chapter6_extra.js",
  "merge_extra.js"
];

for (const f of loadOrder) {
  const full = path.join(dataDir, f);
  if (!fs.existsSync(full)) {
    console.error("MISSING FILE:", full);
    process.exit(1);
  }
  require(full);
}

const totals = { 1: 55, 2: 55, 3: 40, 4: 28, 5: 69, 6: 9 };
let errors = 0;

for (const ch of global.window.XSTK_DATA.chapters.slice().sort((a, b) => a.id - b.id)) {
  const validPt = new Set(ch.problemTypes.map((p) => p.id));
  const seen = new Map();
  for (const pt of ch.problemTypes) {
    for (const ex of pt.exercises) {
      if (seen.has(ex.id)) {
        console.error(`DUPLICATE ID in CH${ch.id}:`, ex.id);
        errors++;
      }
      seen.set(ex.id, ex);
    }
  }
  const missing = [];
  for (let i = 1; i <= totals[ch.id]; i++) {
    if (!seen.has(`bt-${ch.id}-${i}`)) missing.push(i);
  }
  console.log(`CH ${ch.id}: expected=${totals[ch.id]}, found=${seen.size}, missing=[${missing.join(",")}]`);
  if (missing.length > 0) errors += missing.length;
}

// Check extras problemTypeIds before merge
for (const item of global.window.XSTK_EXTRA_EXERCISES) {
  const ch = global.window.XSTK_DATA.chapters.find((c) => c.id === item.chapterId);
  const exId = item.exercise ? item.exercise.id : item.id;
  if (!ch || !ch.problemTypes.some((p) => p.id === item.problemTypeId)) {
    console.error("INVALID problemTypeId:", item.chapterId, item.problemTypeId, exId);
    errors++;
  }
}

// Walk all strings for KaTeX & token integrity
const rawLatexRegex = /\\(frac|dfrac|binom|sum|int|iint|prod|overline|cap|cup|bigcup|varnothing|Omega|sqrt|le|ge|ne|neq|approx|implies|iff|xrightarrow|text|cdot|pm|sigma|mu|alpha|beta|chi|rho|Phi|varphi|lambda|theta|varepsilon|ell|infty|times|div|in|notin|subset|setminus|lfloor|rfloor|lceil|rceil)/;

function walk(obj, p) {
  if (typeof obj === "string") {
    if (obj.includes("undefined") || obj.includes("NaN") || obj.includes("Khoan")) {
      console.error("BAD_TOKEN at", p, obj.slice(0, 100));
      errors++;
    }
    const noDD = obj.replace(/\$\$[\s\S]*?\$\$/g, "");
    if (noDD.includes("$$")) {
      console.error("UNCLOSED $$ at", p);
      errors++;
    }
    const dollars = (noDD.match(/\$/g) || []).length;
    if (dollars % 2 !== 0) {
      console.error("ODD $ at", p, "->", obj.slice(0, 140));
      errors++;
    }
    // Check raw latex outside math
    const outsideMath = noDD.replace(/\$[^$]*\$/g, "");
    const m = outsideMath.match(rawLatexRegex);
    if (m) {
      console.error("RAW_LATEX_OUTSIDE_MATH at", p, "cmd=" + m[0], "->", outsideMath.slice(0, 140));
      errors++;
    }
    // Check & inside $$ or $ without \begin{
    const ddBlocks = obj.match(/\$\$[\s\S]*?\$\$/g) || [];
    for (const blk of ddBlocks) {
      const cleaned = blk.replace(/\\begin\{(cases|aligned|array|matrix|pmatrix|bmatrix)\}[\s\S]*?\\end\{\1\}/g, "");
      if (/(^|[^\\])&/.test(cleaned)) {
        console.error("UNESCAPED & IN MATH at", p, "->", blk.slice(0, 140));
        errors++;
      }
    }
    const inlineBlocks = noDD.match(/\$[^$]*\$/g) || [];
    for (const blk of inlineBlocks) {
      const cleaned = blk.replace(/\\begin\{(cases|aligned|array|matrix|pmatrix|bmatrix)\}[\s\S]*?\\end\{\1\}/g, "");
      if (/(^|[^\\])&/.test(cleaned)) {
        console.error("UNESCAPED & IN INLINE MATH at", p, "->", blk.slice(0, 140));
        errors++;
      }
    }
  } else if (Array.isArray(obj)) {
    obj.forEach((v, i) => walk(v, `${p}[${i}]`));
  } else if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) walk(v, `${p}.${k}`);
  }
}

walk(global.window.XSTK_DATA, "XSTK_DATA");
console.log("AUDIT_ERRORS =", errors);
process.exit(errors === 0 ? 0 : 1);
