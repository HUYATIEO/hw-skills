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
  var LENGTH_LABEL = { short: "≤5 trang", conf: "6–8 trang", long: "≥10 trang", unknown: "chưa biết" };
  var KIND_LABEL = { journal: "tạp chí", conference: "hội nghị" };
  var GOAL_LABEL = { acceptance: "khả năng được nhận cao", balanced: "cân bằng", prestige: "uy tín cao nhất" };
  var TIER_LABEL = { 1: "Nhóm 1 – đỉnh của cộng đồng", 2: "Nhóm 2 – mạnh, uy tín", 3: "Nhóm 3 – rộng, dễ tiếp cận hơn" };

  function labelMap(pairs) { var m = {}; for (var i = 0; i < pairs.length; i++) m[pairs[i][0]] = pairs[i][1]; return m; }
  function mean(a) { if (!a.length) return 0; var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s / a.length; }
  function intersect(a, b) { var r = []; for (var i = 0; i < a.length; i++) if (b.indexOf(a[i]) >= 0) r.push(a[i]); return r; }

  function detectTopics(text, keywords) {
    if (!text) return [];
    var t = " " + String(text).toLowerCase().replace(/\s+/g, " ") + " ";
    var masked = t.replace(/lượng tử hóa/g, "quantiz");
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
    if (strong.length) reasons.push("Đúng phạm vi: " + strong.map(function (t) { return T[t]; }).join("; ") + ".");
    explicit.forEach(function (t) { if ((v.topics[t] || 0) === 0) gaps.push("Chủ đề \"" + T[t] + "\" gần như nằm ngoài phạm vi của venue này."); });

    // evidence
    var ev = a.evidence || [];
    var need = v.evidence.need || [], prefer = v.evidence.prefer || [];
    var evFrac;
    if (!ev.length) {
      evFrac = 0.5;
      gaps.push("Bạn chưa chọn loại bằng chứng nên phần này chưa được đánh giá.");
    } else if (need.length && !intersect(need, ev).length) {
      evFrac = 0; mult *= v.evidence.penalty;
      gaps.push("Venue đòi: " + need.map(function (e) { return E[e]; }).join(" hoặc ") + " — bạn chưa có. Đây là điều kiện gần như bắt buộc.");
    } else if (prefer.length && !intersect(prefer, ev).length) {
      evFrac = 0.4; mult *= v.evidence.penalty;
      gaps.push("Venue ưu tiên: " + prefer.map(function (e) { return E[e]; }).join(", ") + " — bạn chưa có, cơ hội giảm.");
    } else {
      evFrac = 1;
      var hit = intersect(prefer.length ? prefer : ev, ev);
      reasons.push("Bằng chứng bạn có (" + hit.map(function (e) { return E[e]; }).join(", ") + ") đúng loại venue coi trọng.");
    }
    parts.evidence = evFrac;

    // length
    var len = a.length || "unknown", lenFrac;
    if (len === "unknown") lenFrac = 0.7;
    else if (v.lengths.indexOf(len) >= 0) { lenFrac = 1; reasons.push("Độ dài dự kiến (" + LENGTH_LABEL[len] + ") hợp định dạng của venue."); }
    else { lenFrac = 0; gaps.push("Độ dài dự kiến (" + LENGTH_LABEL[len] + ") không khớp định dạng venue (" + v.lengths.map(function (l) { return LENGTH_LABEL[l]; }).join(" / ") + ")."); }
    parts.length = lenFrac;

    // contribution
    var cFrac = a.contrib ? (v.contrib[a.contrib] || 0) / 2 : 0.5;
    if (a.contrib && cFrac === 1) reasons.push("Loại đóng góp \"" + C[a.contrib] + "\" rất hợp venue này.");
    if (a.contrib && cFrac === 0) gaps.push("Loại đóng góp \"" + C[a.contrib] + "\" hiếm khi được nhận ở đây.");
    parts.contrib = cFrac;

    // kind
    var kind = a.kind || "either", kFrac = 1;
    if (kind !== "either" && kind !== v.kind) { kFrac = 0; gaps.push("Bạn muốn " + KIND_LABEL[kind] + ", đây là " + KIND_LABEL[v.kind] + "."); }
    parts.kind = kFrac;

    // goal vs tier
    var goal = a.goal || "balanced";
    var gFrac = GOAL_TIER[goal][v.tier];
    if (gFrac === 1) reasons.push("Hợp mục tiêu \"" + GOAL_LABEL[goal] + "\" (" + TIER_LABEL[v.tier] + ").");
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
    if (same) { total += 8 * Math.min(same, 2) / 2 + 4; reasons.push("Bài tham khảo của bạn đăng ở chính venue này."); }
    else if (fam) { total += 4; reasons.push("Bài tham khảo của bạn thuộc cùng cộng đồng venue này."); }

    if (v.specialIssueOnly) { mult *= 0.85; gaps.push("Chỉ nhận bài qua các số đặc biệt; phải có số đặc biệt đang mở đúng chủ đề."); }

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
    L.push("# Kết quả chọn nơi nộp bài (hw-skills venue-finder)");
    L.push("");
    L.push("> Điểm là mức **phù hợp** theo hướng dẫn của hw-skills, không phải xác suất được nhận. Tiêu chí \"chính thức\" được tóm tắt từ trang của venue (có link và ngày kiểm tra); quy định thay đổi hằng năm — luôn đọc CFP hiện hành trước khi nộp.");
    L.push("");
    L.push("## Câu trả lời");
    L.push("- Lĩnh vực: " + ((answers.topics || []).map(function (t) { return T[t]; }).join("; ") || "—"));
    if (result.detected && result.detected.length) L.push("- Chủ đề nhận ra từ câu hỏi nghiên cứu: " + result.detected.map(function (t) { return T[t]; }).join("; "));
    L.push("- Bằng chứng: " + ((answers.evidence || []).map(function (e) { return E[e]; }).join("; ") || "—"));
    L.push("- Đóng góp chính: " + (answers.contrib ? C[answers.contrib] : "—"));
    L.push("- Độ dài dự kiến: " + LENGTH_LABEL[answers.length || "unknown"]);
    L.push("- Loại: " + ({ journal: "tạp chí", conference: "hội nghị", either: "cả hai" })[answers.kind || "either"]);
    L.push("- Mục tiêu: " + GOAL_LABEL[answers.goal || "balanced"]);
    (answers.refs || []).forEach(function (r, i) {
      if (r && (r.title || r.venue)) L.push("- Bài tham khảo " + (i + 1) + ": " + (r.title || "(không ghi tiêu đề)") + (r.venue ? " — " + (byId[r.venue] ? byId[r.venue].short : r.venue) : ""));
    });
    if (answers.question) L.push("- Câu hỏi nghiên cứu: " + answers.question);
    L.push("");
    result.top.forEach(function (r, i) {
      var v = r.venue;
      L.push("## " + (i + 1) + ". " + v.short + " — " + v.name + " (" + r.score + "/100)");
      L.push("*" + (v.kind === "journal" ? "Tạp chí" : "Hội nghị") + " · " + TIER_LABEL[v.tier] + " (phân nhóm của hw-skills) · " + v.url + "*");
      L.push("");
      if (r.reasons.length) { L.push("**Vì sao phù hợp**"); r.reasons.forEach(function (x) { L.push("- " + x); }); L.push(""); }
      if (r.gaps.length) { L.push("**Cần lưu ý**"); r.gaps.forEach(function (x) { L.push("- " + x); }); L.push(""); }
      L.push("**Phạm vi (chính thức):** " + v.official.scope);
      L.push("");
      L.push("**Định dạng (chính thức):** " + v.official.format);
      L.push("");
      if (v.official.criteria.length) {
        L.push("**Tiêu chí chính thức — tác giả tự tick khi bài đã đáp ứng**");
        v.official.criteria.forEach(function (c, j) {
          var done = checks && checks[v.id + ":" + j];
          L.push("- [" + (done ? "x" : " ") + "] " + c);
        });
      } else {
        L.push("*Trang chính thức không nêu tiêu chí riêng cho tác giả; dựa vào phạm vi và định dạng ở trên.*");
      }
      L.push("");
      if (v.official.process && v.official.process.length) {
        L.push("**Quy trình và thông tin thêm (chính thức)**");
        v.official.process.forEach(function (x) { L.push("- " + x); });
        L.push("");
      }
      if (v.tips && v.tips.length) { L.push("**Gợi ý của hw-skills (không phải quy định chính thức)**"); v.tips.forEach(function (t) { L.push("- " + t); }); L.push(""); }
      L.push("Nguồn (kiểm tra " + v.official.checked + "): " + v.official.sources.map(function (s) { return "[" + s.label + "](" + s.url + ")"; }).join(" · "));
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
      if (res.detected.length) console.log("Chủ đề nhận ra từ câu hỏi: " + res.detected.join(", "));
      res.top.forEach(function (r, i) {
        console.log((i + 1) + ". " + r.venue.short + " (" + r.score + "/100)");
        r.reasons.forEach(function (x) { console.log("   + " + x); });
        r.gaps.forEach(function (x) { console.log("   ! " + x); });
      });
      if (mi >= 0) { fs.writeFileSync(args[mi + 1], toMarkdown(res, answers, db, {})); console.log("\nĐã ghi " + args[mi + 1]); }
    }
  } else {
    root.HWVenueScore = API;
  }
})(typeof window !== "undefined" ? window : this);
