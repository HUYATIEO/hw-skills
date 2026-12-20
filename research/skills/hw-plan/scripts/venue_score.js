/*
 * hw-skills venue scoring (shared by venue-finder/index.html and the hw-plan skill).
 * Works in the browser (window.HWVenueScore) and in Node (module.exports + CLI).
 *
 * CLI:  node venue_score.js answers.json [--top 5] [--md out.md]
 * answers.json example:
 *   { "topics": ["ai_hw","fpga"], "evidence": ["fpga_board","synthesis"], "contrib": "codesign",
 *     "length": "long", "kind": "journal", "goal": "balanced",
 *     "refs": [{ "title": "...", "venue": "tcasai" }], "question": "..." }
 *
 * The score is a FIT estimate from hw-skills guidance, not a probability of acceptance.
 */
(function (root) {
  var W = { topic: 40, evidence: 20, length: 12, contrib: 13, kind: 5, goal: 10 };
  var GOAL_TIER = {
    acceptance: { 1: 0.35, 2: 0.75, 3: 1.0 },
    balanced: { 1: 0.75, 2: 1.0, 3: 0.7 },
    prestige: { 1: 1.0, 2: 0.7, 3: 0.35 }
  };
  var LENGTH_LABEL = { short: "≤5 pages", conf: "6–8 pages", long: "≥10 pages", unknown: "unknown" };
  var KIND_LABEL = { journal: "journal", conference: "conference" };
  var GOAL_LABEL = { acceptance: "more accessible venue", balanced: "balanced", prestige: "highest prestige" };
  var TIER_LABEL = { 1: "Tier 1 – leading venues", 2: "Tier 2 – established venues", 3: "Tier 3 – broad-scope venues" };

  function labelMap(pairs) { var m = {}; for (var i = 0; i < pairs.length; i++) m[pairs[i][0]] = pairs[i][1]; return m; }
  function mean(a) { if (!a.length) return 0; var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s / a.length; }
  function intersect(a, b) { var r = []; for (var i = 0; i < a.length; i++) if (b.indexOf(a[i]) >= 0) r.push(a[i]); return r; }

  function detectTopics(text, keywords) {
    if (!text) return [];
    var t = " " + String(text).toLowerCase().replace(/\s+/g, " ") + " ";
    var masked = t; // Search only English keyword data.
    var found = [];
    for (var k in keywords) {
      var list = keywords[k];
      for (var i = 0; i < list.length; i++) {
        var w = list[i];
        var re = /^[a-z0-9 -]+$/.test(w) && w.trim().length <= 4
          ? new RegExp("(^|[^a-z0-9])" + w.trim().replace(/-/g, "\\-") + "([^a-z0-9]|$)")
          : null;
        if (re ? re.test(masked) : masked.indexOf(w) >= 0) { found.push(k); break; }
      }
    }
    return found;
  }

  function scoreVenue(v, a, db) {
    var T = labelMap(db.topics), E = labelMap(db.evidence), C = labelMap(db.contrib);
    var reasons = [], gaps = [], mult = 1, parts = {};
    var explicit = a.topics || [];
    var detected = (a.detected || []).filter(function (t) { return explicit.indexOf(t) < 0; });

    // topics
    var expl = explicit.map(function (t) { return (v.topics[t] || 0) / 3; });
    var det = detected.map(function (t) { return (v.topics[t] || 0) / 3; });
    var topicFrac = expl.length ? (det.length ? 0.8 * mean(expl) + 0.2 * mean(det) : mean(expl)) : (det.length ? mean(det) : 0.5);
    parts.topic = topicFrac;
    var strong = explicit.concat(detected).filter(function (t) { return (v.topics[t] || 0) >= 2; });
    if (strong.length) reasons.push("Scope match: " + strong.map(function (t) { return T[t]; }).join("; ") + ".");
    explicit.forEach(function (t) { if ((v.topics[t] || 0) === 0) gaps.push("Topic \"" + T[t] + "\" is largely outside this venue’s scope."); });

    // evidence
    var ev = a.evidence || [];
    var need = v.evidence.need || [], prefer = v.evidence.prefer || [];
    var evFrac;
    if (!ev.length) {
      evFrac = 0.5;
      gaps.push("No evidence type selected; evidence fit cannot be evaluated.");
    } else if (need.length && !intersect(need, ev).length) {
      evFrac = 0; mult *= v.evidence.penalty;
      gaps.push("Required evidence: " + need.map(function (e) { return E[e]; }).join(" or ") + " — not available; check this requirement in the current CFP.");
    } else if (prefer.length && !intersect(prefer, ev).length) {
      evFrac = 0.4; mult *= v.evidence.penalty;
      gaps.push("Preferred evidence: " + prefer.map(function (e) { return E[e]; }).join(", ") + " — not available; the venue fit is lower.");
    } else {
      evFrac = 1;
      var hit = intersect(prefer.length ? prefer : ev, ev);
      reasons.push("Available evidence (" + hit.map(function (e) { return E[e]; }).join(", ") + ") matches what this venue values.");
    }
    parts.evidence = evFrac;

    // length
    var len = a.length || "unknown", lenFrac;
    if (len === "unknown") lenFrac = 0.7;
    else if (v.lengths.indexOf(len) >= 0) { lenFrac = 1; reasons.push("Planned length (" + LENGTH_LABEL[len] + ") matches the venue format."); }
    else { lenFrac = 0; gaps.push("Planned length (" + LENGTH_LABEL[len] + ") does not match the venue format (" + v.lengths.map(function (l) { return LENGTH_LABEL[l]; }).join(" / ") + ")."); }
    parts.length = lenFrac;

    // contribution
    var cFrac = a.contrib ? (v.contrib[a.contrib] || 0) / 2 : 0.5;
    if (a.contrib && cFrac === 1) reasons.push("Contribution type \"" + C[a.contrib] + "\" is a strong match.");
    if (a.contrib && cFrac === 0) gaps.push("Contribution type \"" + C[a.contrib] + "\" is rarely accepted here.");
    parts.contrib = cFrac;

    // kind
    var kind = a.kind || "either", kFrac = 1;
    if (kind !== "either" && kind !== v.kind) { kFrac = 0; gaps.push("You requested a " + KIND_LABEL[kind] + ", but this is a " + KIND_LABEL[v.kind] + "."); }
    parts.kind = kFrac;

    // goal vs tier
    var goal = a.goal || "balanced";
    var gFrac = GOAL_TIER[goal][v.tier];
    if (gFrac === 1) reasons.push("Matches your goal \"" + GOAL_LABEL[goal] + "\" (" + TIER_LABEL[v.tier] + ").");
    parts.goal = gFrac;

    var total = W.topic * topicFrac + W.evidence * evFrac + W.length * lenFrac + W.contrib * cFrac + W.kind * kFrac + W.goal * gFrac;

    // references
    var refs = (a.refs || []).filter(function (r) { return r && r.venue; });
    var same = refs.filter(function (r) { return r.venue === v.id; }).length;
    var fam = 0;
    refs.forEach(function (r) {
      var rv = db.venues.filter(function (x) { return x.id === r.venue; })[0];
      if (rv && rv.id !== v.id && rv.family === v.family) fam++;
    });
    if (same) { total += 8 * Math.min(same, 2) / 2 + 4; reasons.push("A reference paper appeared at this venue."); }
    else if (fam) { total += 4; reasons.push("A reference paper belongs to this venue family."); }

    if (v.specialIssueOnly) { mult *= 0.85; gaps.push("Special issues only; check for an open issue matching the topic."); }

    total = Math.max(0, Math.min(100, total * mult));
    return { venue: v, score: Math.round(total), reasons: reasons, gaps: gaps, parts: parts };
  }

  function rank(db, answers, n) {
    var a = {};
    for (var k in answers) a[k] = answers[k];
    a.detected = detectTopics(a.question || "", db.keywords);
    var res = db.venues.map(function (v) { return scoreVenue(v, a, db); });
    res.sort(function (x, y) { return y.score - x.score || x.venue.tier - y.venue.tier; });
    return { detected: a.detected, all: res, top: res.slice(0, n || 5) };
  }

  function toMarkdown(result, answers, db, checks) {
    var T = labelMap(db.topics), E = labelMap(db.evidence), C = labelMap(db.contrib);
    var byId = {}; db.venues.forEach(function (v) { byId[v.id] = v; });
    var L = [];
    L.push("# Venue finder results (hw-skills)");
    L.push("");
    L.push("> Scores estimate **fit** under hw-skills heuristics, not acceptance probability. Venue-specific guidance is paraphrased from linked sources with a checked date; always read the current CFP before submitting.");
    L.push("");
    L.push("## Your answers");
    L.push("- Research areas: " + ((answers.topics || []).map(function (t) { return T[t]; }).join("; ") || "—"));
    if (result.detected && result.detected.length) L.push("- Topics detected from question: " + result.detected.map(function (t) { return T[t]; }).join("; "));
    L.push("- Evidence: " + ((answers.evidence || []).map(function (e) { return E[e]; }).join("; ") || "—"));
    L.push("- Main contribution: " + (answers.contrib ? C[answers.contrib] : "—"));
    L.push("- Planned length: " + LENGTH_LABEL[answers.length || "unknown"]);
    L.push("- Type: " + ({ journal: "journal", conference: "conference", either: "either" })[answers.kind || "either"]);
    L.push("- Goal: " + GOAL_LABEL[answers.goal || "balanced"]);
    (answers.refs || []).forEach(function (r, i) {
      if (r && (r.title || r.venue)) L.push("- Reference paper " + (i + 1) + ": " + (r.title || "(untitled)") + (r.venue ? " — " + (byId[r.venue] ? byId[r.venue].short : r.venue) : ""));
    });
    if (answers.question) L.push("- Research question: " + answers.question);
    L.push("");
    result.top.forEach(function (r, i) {
      var v = r.venue;
      L.push("## " + (i + 1) + ". " + v.short + " — " + v.name + " (" + r.score + "/100)");
      L.push("*" + (v.kind === "journal" ? "Journal" : "Conference") + " · " + TIER_LABEL[v.tier] + " (hw-skills grouping) · " + v.url + "*");
      L.push("");
      if (r.reasons.length) { L.push("**Why it fits**"); r.reasons.forEach(function (x) { L.push("- " + x); }); L.push(""); }
      if (r.gaps.length) { L.push("**Potential gaps**"); r.gaps.forEach(function (x) { L.push("- " + x); }); L.push(""); }
      L.push("**Venue scope (source summary):** " + v.official.scope);
      L.push("");
      L.push("**Format (source summary):** " + v.official.format);
      L.push("");
      if (v.official.criteria.length) {
        L.push("**Venue-specific criteria — check manually when satisfied**");
        v.official.criteria.forEach(function (c, j) {
          var done = checks && checks[v.id + ":" + j];
          L.push("- [" + (done ? "x" : " ") + "] " + c);
        });
      } else {
        L.push("*The linked source does not specify an author-facing rubric; use the scope and format above.*");
      }
      L.push("");
      if (v.official.process && v.official.process.length) {
        L.push("**Process and additional source guidance**");
        v.official.process.forEach(function (x) { L.push("- " + x); });
        L.push("");
      }
      if (v.tips && v.tips.length) { L.push("**hw-skills suggestions (not official requirements)**"); v.tips.forEach(function (t) { L.push("- " + t); }); L.push(""); }
      L.push("Sources (dataset checked " + v.official.checked + "): " + v.official.sources.map(function (s) { return "[" + s.label + "](" + s.url + ")"; }).join(" · "));
      L.push("");
    });
    return L.join("\n");
  }

  var API = { rank: rank, scoreVenue: scoreVenue, detectTopics: detectTopics, toMarkdown: toMarkdown, LENGTH_LABEL: LENGTH_LABEL, GOAL_LABEL: GOAL_LABEL, TIER_LABEL: TIER_LABEL };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = API;
    if (typeof require !== "undefined" && require.main === module) {
      var fs = require("fs"), path = require("path");
      var args = process.argv.slice(2);
      if (!args.length || args[0] === "-h" || args[0] === "--help") {
        console.log("Usage: node venue_score.js answers.json [--top 5] [--md out.md]");
        process.exit(args.length ? 0 : 2);
      }
      var db = require(path.join(__dirname, "..", "references", "venues-db.js"));
      var answers = JSON.parse(fs.readFileSync(args[0], "utf8"));
      var ti = args.indexOf("--top"), mi = args.indexOf("--md");
      var res = rank(db, answers, ti >= 0 ? parseInt(args[ti + 1], 10) : 5);
      if (res.detected.length) console.log("Topics detected from question: " + res.detected.join(", "));
      res.top.forEach(function (r, i) {
        console.log((i + 1) + ". " + r.venue.short + " (" + r.score + "/100)");
        r.reasons.forEach(function (x) { console.log("   + " + x); });
        r.gaps.forEach(function (x) { console.log("   ! " + x); });
      });
      if (mi >= 0) { fs.writeFileSync(args[mi + 1], toMarkdown(res, answers, db, {})); console.log("\nWrote " + args[mi + 1]); }
    }
  } else {
    root.HWVenueScore = API;
  }
})(typeof window !== "undefined" ? window : this);
