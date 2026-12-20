# hw-skills

Bộ skill cho Claude để viết bài nghiên cứu **vi mạch, FPGA và phần cứng AI**, đi từng bước theo bố cục bài báo IEEE. Mỗi bước dùng **tối đa 2 skill**, và **mọi bước dừng ở một checklist chỉ tác giả được ký**. AI hỗ trợ, không thay tác giả.

> *English:* Claude skills for IC / FPGA / AI-hardware research papers, organized by paper section (max two skills per step), with human-in-the-loop gates G0–G6 that only the author can sign.

## Bản đồ: bước → skill

| Bước | Phần trong bài | Skill chính | Skill đi kèm (tùy chọn) | Gate |
|---|---|---|---|---|
| 0 | Định hướng: vấn đề, khoảng trống, câu đóng góp, chọn venue | `hw-plan` | — | G0 |
| 1 | II. Related Work + bảng so sánh SOTA | `hw-litreview` | ARS `deep-research` | G1 |
| 2 | III. Background · IV. Proposed Architecture · V. Implementation | `hw-write` | `rtl-block-diagram` | G2 |
| 3 | VI. Experimental Results: Setup, Results, Ablation, SOTA, Discussion & Limitations | `hw-results` | — | G3 |
| 4 | Abstract · I. Introduction · VII. Conclusion (viết sau cùng) | `hw-write` | — | G4 |
| 5 | Kiểm tra trước khi nộp: References, khai báo AI, định dạng | `hw-review` | ARS `/ars-citation-check` | G5 |
| 6 | Trả lời phản biện | `hw-review` | ARS `/ars-revision-coach` | G6 |

Thứ tự viết khác thứ tự đọc: **0 → 1 → 2 → 3 → 4 → 5 → 6**, nên Abstract được viết sau cùng, khi mọi con số đã chốt.

## Venue-finder: chọn nơi nộp bài

Trang hỏi đáp chạy offline: trả lời 8 câu hỏi để nhận 5 tạp chí hoặc hội nghị phù hợp nhất, mỗi nơi kèm:
- lý do phù hợp và các điểm lệch, ví dụ "venue này đòi chip đo thực, bạn chưa có";
- phạm vi, định dạng và **tiêu chí chính thức** tóm tắt từ trang của venue, có link nguồn và ngày kiểm tra;
- checklist để **bạn tự đánh dấu**, cùng gợi ý kinh nghiệm của hw-skills (tách riêng khỏi quy định chính thức).

Cơ sở dữ liệu hiện có 32 venue: ISSCC, VLSI, JSSC, SSCL, OJ-SSCS, CICC, A-SSCC, ESSERC, TCAS-I/II, TVLSI, TCASAI, JETCAS, OJCAS, TCAD, DAC, ICCAD, DATE, ASP-DAC, ISCA, MICRO, HPCA, IEEE CAL, FPGA, FCCM, FPL, FPT, TRETS, ISCAS, AICAS, IEEE Access và ICDV.

**Dùng offline:** tải repo (Code → Download ZIP hoặc `git clone`), rồi mở `venue-finder/index.html` bằng trình duyệt. Không cần mạng, không gửi dữ liệu đi đâu. Kết quả tải về được dưới dạng `.md` để dán vào `plan.md`.

**Dùng online:** trên GitHub vào Settings → Pages → *Deploy from a branch* → `main` / `(root)` → Save. Trang sẽ có ở `https://huyatieo.github.io/hw-skills/venue-finder/`.

**Từ terminal hoặc trong skill `hw-plan`:**
```bash
node plugins/hw-skills/skills/hw-plan/scripts/venue_score.js answers.json --md venue-shortlist.md
```

Lưu ý:
- Điểm là mức **phù hợp**, không phải xác suất được nhận.
- Phân nhóm 1/2/3 là hướng dẫn của hw-skills, không phải xếp hạng chính thức.
- Quy định của các venue đổi hằng năm: dữ liệu ghi ngày kiểm tra (`checked`), luôn đọc CFP hiện hành trước khi nộp.
- Muốn thêm hoặc cập nhật venue: sửa `plugins/hw-skills/skills/hw-plan/references/venues-db.js`, ghi nguồn và ngày kiểm tra, rồi chạy `node tests/test_venue_score.js`.

## Human-in-the-loop

Đọc [HITL.md](HITL.md). Tóm tắt:

1. AI chuẩn bị, tác giả quyết định. AI không tick checklist, không ký gate.
2. Không bịa số: mỗi con số có `% SRC:R##` (lần chạy trong `provenance.yaml`) hoặc trích dẫn có vị trí.
3. Không bịa tài liệu: bài chưa đọc nằm ở `refs-candidates.bib` với nhãn `UNVERIFIED`.
4. Chữ do AI viết được đánh dấu `AI-DRAFT`; tác giả viết lại thì đổi thành `AI-REVIEWED`. Danh sách này dùng để viết khai báo AI theo IEEE.
5. Mỗi bước dừng ở gate.
6. Không bao giờ xử lý bài mình đang phản biện cho người khác.

## Cài đặt

### Claude Code (khuyến nghị, chạy được cả script)

Trong một phiên `claude`:

```text
/plugin marketplace add HUYATIEO/hw-skills
/plugin install hw-skills@hw-skills
```

Hoặc từ shell:

```bash
claude plugin marketplace add HUYATIEO/hw-skills
claude plugin install hw-skills@hw-skills
```

Gọi skill bằng `/hw-skills:hw-plan`, `/hw-skills:hw-litreview`, …, hoặc chỉ cần mô tả việc cần làm; Claude tự chọn skill theo mô tả.

Dùng thử từ bản clone, không cần cài:

```bash
git clone https://github.com/HUYATIEO/hw-skills.git
claude --plugin-dir ./hw-skills/plugins/hw-skills
```

### Claude trên web / Desktop

- **Cách 1:** trang Plugins → **Add** → **Add marketplace** → nhập `HUYATIEO/hw-skills`, rồi cài plugin `hw-skills`.
- **Cách 2:** đóng gói từng skill thành ZIP rồi tải lên qua Plugins → **Add** → **Upload plugin**:
  ```bash
  bash scripts/package_skills.sh     # tạo dist/<skill>.zip
  ```
  Bỏ qua `rtl-block-diagram.zip` nếu tài khoản đã có skill cùng tên.

## Cách dùng

Mỗi bài báo là một thư mục riêng. `hw-plan` tạo `STATUS.md` và `plan.md`; các skill sau thêm dần phần còn lại:

```
<bai-bao>/
  STATUS.md            G0–G6, chỉ tác giả tick
  plan.md              bước 0
  lit/sota_table.csv   bước 1
  refs.bib             chỉ bài đã đọc
  refs-candidates.bib  bài tìm được, chưa xác minh
  results/             provenance.yaml, reports/, metrics/, figures/   (bước 3)
  paper/main.tex       khung IEEEtran                                    (bước 2, 4)
  review/              self-review.md, response.md                     (bước 5, 6)
```

Ví dụ câu lệnh:

| Bước | Ví dụ |
|---|---|
| 0 | "Lên kế hoạch bài báo: bộ tăng tốc nhận dạng hoạt động bằng radar FMCW trên FPGA, muốn nộp TCAS-I." |
| 1 | "Dựng bảng SOTA từ 8 bài PDF này, ghi rõ loại đo, chưa chuẩn hóa." |
| 2 | "Viết phần Proposed Architecture. Hỏi tôi lý do thiết kế trước khi viết." |
| 3 | "Trích số từ các report Vivado trong results/reports/R07 và dựng bảng tài nguyên." |
| 4 | "G3 đã ký. Viết Introduction, Conclusion, rồi Abstract." |
| 5 | "Chạy kiểm tra trước khi nộp và tự phản biện theo hồ sơ venue." |
| 6 | "Đây là thư quyết định của TCAS-I, lập bảng nhận xét và nháp thư trả lời." |

## Script đi kèm

| Script | Làm gì |
|---|---|
| `hw-results/scripts/extract_metrics.py` | Trích số từ report Vivado (utilization, timing, power), Quartus (`.fit.summary`, `.sta.rpt`), LibreLane/OpenLane (`metrics.json`). Mỗi số kèm `file:line`. Công suất của Vivado được gắn nhãn *estimate*; Fmax tính từ WNS được gắn nhãn *derived*. |
| `hw-review/scripts/check_paper.py` | Kiểm tra bài LaTeX: `\cite` thiếu hoặc UNVERIFIED, `\TODO` sót, đoạn `AI-DRAFT` chưa duyệt (ERROR); số không có nguồn, `.bib` thiếu DOI, gate chưa ký (WARN); liệt kê phần có AI hỗ trợ để viết khai báo. |

```bash
python3 plugins/hw-skills/skills/hw-results/scripts/extract_metrics.py results/reports/R07/*.rpt --run R07 --json results/metrics/R07.json
python3 plugins/hw-skills/skills/hw-review/scripts/check_paper.py paper/main.tex --status STATUS.md
python3 tests/run_tests.py     # tự kiểm tra các script (gọi cả test venue-finder nếu có Node.js)
```

Chỉ cần Python 3 (và Node.js cho `venue_score.js`), không phụ thuộc thư viện ngoài.

## Skill tham khảo bên ngoài

Không chép vào repo này; cài riêng nếu cần.

| Skill | Nguồn | Giấy phép | Dùng ở bước |
|---|---|---|---|
| Academic Research Skills (ARS): `deep-research`, `/ars-citation-check`, `/ars-revision-coach` | [Imbad0202/academic-research-skills](https://github.com/Imbad0202/academic-research-skills) | CC BY-NC 4.0 | 1, 5, 6 |

Kết quả từ skill ngoài vẫn đi qua gate của hw-skills: bài tìm được vẫn là UNVERIFIED, nhận xét tự phản biện vẫn do tác giả quyết định.

## Cấu trúc repo

```
.claude-plugin/marketplace.json
plugins/hw-skills/
  .claude-plugin/plugin.json
  skills/
    hw-plan/           SKILL.md, checklist.md, assets/ (STATUS.md, plan.md),
                       references/ (venues.md, venues-db.js), scripts/venue_score.js
    hw-litreview/      SKILL.md, checklist.md, assets/sota_table.csv, references/ (normalization, related-work)
    hw-write/          SKILL.md, checklist.md, assets/main.tex (IEEEtran), references/sections.md
    hw-results/        SKILL.md, checklist.md, assets/provenance.yaml, scripts/extract_metrics.py
    hw-review/         SKILL.md, checklist.md, references/ (ieee-policy, rebuttal), scripts/check_paper.py
    rtl-block-diagram/ SKILL.md
venue-finder/index.html  bảng hỏi chọn nơi nộp bài (offline / GitHub Pages)
HITL.md                quy tắc human-in-the-loop và danh sách gate
scripts/package_skills.sh
tests/                 run_tests.py + fixtures
```

## Giấy phép

MIT — xem [LICENSE](LICENSE).
