(function () {
  "use strict";
  const data = window.XSTK_DATA;
  const extras = window.XSTK_EXTRA_EXERCISES || [];
  if (!data || !Array.isArray(data.chapters)) return;

  function parseExNum(id) {
    const m = String(id || "").match(/^bt-(\d+)-(\d+)$/);
    return m ? Number(m[2]) : 999999;
  }

  for (const item of extras) {
    if (!item) continue;
    const ch = data.chapters.find((c) => c.id === item.chapterId);
    if (!ch) continue;
    let pt = ch.problemTypes.find((p) => p.id === item.problemTypeId);
    if (!pt) pt = ch.problemTypes[0];
    if (!pt) continue;
    const ex = item.exercise
      ? item.exercise
      : {
          id: item.id,
          source: item.source,
          title: item.title,
          statement: item.statement,
          hint: item.hint,
          solutionSteps: item.solutionSteps,
          finalAnswer: item.finalAnswer
        };
    if (!ex || !ex.id) continue;
    const exists = ch.problemTypes.some((p) => p.exercises.some((e) => e.id === ex.id));
    if (!exists) {
      pt.exercises.push(ex);
    }
  }

  // Sort exercises in each problemType by original exercise number
  for (const ch of data.chapters) {
    for (const pt of ch.problemTypes) {
      pt.exercises.sort((a, b) => parseExNum(a.id) - parseExNum(b.id));
    }
  }

  // Prevent browser HTML parser from treating '<' inside $...$ / $$...$$ as an HTML tag
  function sanitizeMathLt(str) {
    if (typeof str !== "string" || !str.includes("<") || !str.includes("$")) return str;
    return str.replace(/\$\$[\s\S]*?\$\$|\$[^$]*?\$/g, (blk) => blk.replace(/</g, "\\lt "));
  }

  function walkSanitize(obj) {
    if (Array.isArray(obj)) {
      for (let i = 0; i < obj.length; i++) {
        if (typeof obj[i] === "string") obj[i] = sanitizeMathLt(obj[i]);
        else if (obj[i] && typeof obj[i] === "object") walkSanitize(obj[i]);
      }
    } else if (obj && typeof obj === "object") {
      for (const k of Object.keys(obj)) {
        if (typeof obj[k] === "string") obj[k] = sanitizeMathLt(obj[k]);
        else if (obj[k] && typeof obj[k] === "object") walkSanitize(obj[k]);
      }
    }
  }

  walkSanitize(data);
})();
