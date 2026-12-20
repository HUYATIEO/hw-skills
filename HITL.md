# Human-in-the-loop trong hw-skills

AI làm phần chuẩn bị: tìm, trích, sắp xếp, soạn nháp, kiểm tra chéo. **Tác giả quyết định và chịu trách nhiệm.** Mọi skill trong bộ này dừng ở một gate, và chỉ tác giả được ký gate đó.

## 6 nguyên tắc chung (skill nào cũng tuân theo)

1. **AI chuẩn bị, tác giả quyết định.** AI không bao giờ tick checklist, không ký gate, không đánh dấu xong trong `STATUS.md`. AI chỉ được ghi `READY FOR REVIEW`.
2. **Không bịa số.** Số của mình phải có mục `R##` trong `results/provenance.yaml`; số của người khác phải có vị trí trong bài gốc (`[key, Tab. III]`). Thiếu nguồn thì ghi `\TODO{source?}`, không đoán.
3. **Không bịa tài liệu.** `refs.bib` chỉ chứa bài tác giả đã đọc. Bài AI tìm được nằm ở `refs-candidates.bib` với `note = {UNVERIFIED}` cho đến khi tác giả xác nhận.
4. **Đánh dấu chữ do AI viết.** AI bọc đoạn nó soạn trong `% AI-DRAFT(<skill>)` … `% END-AI`. Tác giả viết lại rồi đổi thành `% AI-REVIEWED(<skill>)`. Danh sách này dùng để viết khai báo AI theo IEEE.
5. **Dừng ở gate.** Mỗi bước kết thúc bằng checklist; skill không tự chạy sang bước sau.
6. **Không xử lý bài mình đang phản biện cho người khác.** IEEE coi việc đưa bản thảo đang phản biện lên nền tảng AI công cộng là vi phạm bảo mật.

## Ký hiệu trong checklist

| Ký hiệu | Nghĩa |
|---|---|
| **[H]** | Chỉ tác giả xác nhận. AI không được tự đánh giá mục này. |
| **[AI→H]** | AI chuẩn bị bằng chứng (bảng, báo cáo, kết quả script), tác giả xem và xác nhận. |
| **⛔** | Điều kiện dừng: gặp là không được đi tiếp. |

## Quy ước đánh dấu

| Đánh dấu | Đặt ở đâu | Ý nghĩa |
|---|---|---|
| `% AI-DRAFT(<skill>)` … `% END-AI` | LaTeX, dòng riêng | Đoạn AI soạn, chưa được viết lại. `check_paper.py` báo ERROR. |
| `% AI-REVIEWED(<skill>)` … `% END-AI` | LaTeX, dòng riêng | Tác giả đã viết lại. Được liệt kê để khai báo AI. |
| `% SRC:R07` | Cuối dòng có số | Số lấy từ lần chạy R07 trong `provenance.yaml`. |
| `% CITE:[key, Tab. II]` | Cuối dòng có số | Số lấy từ bài khác (dùng cho hàng trong bảng SOTA). |
| `note = {UNVERIFIED}` | `.bib` | Bài chưa được tác giả xác nhận là có thật và đã đọc. |
| `HYPOTHESIS:` | Discussion | Giải thích do AI đề xuất, chờ tác giả xác nhận. |
| `confirmed_by_author: true` | `provenance.yaml` | Chỉ tác giả được đặt. |

## Vòng đời một gate

```
AI chuẩn bị  →  READY FOR REVIEW  →  tác giả kiểm tra theo checklist
     ↑                                         │
     └──────── sửa (nếu có mục chưa đạt) ──────┤
                                               ↓
                             tác giả tick [x], ký tên, ghi ngày trong STATUS.md
                                               ↓
                                         bước tiếp theo
```

## Các gate

| Gate | Bước | Skill | Checklist |
|---|---|---|---|
| G0 | Kế hoạch, venue, câu đóng góp | hw-plan | [hw-plan/checklist.md](plugins/hw-skills/skills/hw-plan/checklist.md) |
| G1 | Related Work + bảng SOTA | hw-litreview | [hw-litreview/checklist.md](plugins/hw-skills/skills/hw-litreview/checklist.md) |
| G2 | Background, Architecture, Implementation | hw-write + rtl-block-diagram | [hw-write/checklist.md](plugins/hw-skills/skills/hw-write/checklist.md) |
| G3 | Experimental Results | hw-results | [hw-results/checklist.md](plugins/hw-skills/skills/hw-results/checklist.md) |
| G4 | Abstract, Introduction, Conclusion | hw-write | [hw-write/checklist.md](plugins/hw-skills/skills/hw-write/checklist.md) |
| G5 | Kiểm tra trước khi nộp | hw-review | [hw-review/checklist.md](plugins/hw-skills/skills/hw-review/checklist.md) |
| G6 | Trả lời phản biện | hw-review | [hw-review/checklist.md](plugins/hw-skills/skills/hw-review/checklist.md) |

## Những việc AI không bao giờ làm thay tác giả

- Ký gate, tick checklist, đặt `confirmed_by_author: true`.
- Chạy thí nghiệm, đo công suất, đo chip "thay" tác giả, hay điền số khi chưa có report.
- Đưa bài vào `refs.bib` khi tác giả chưa đọc.
- Viết lý do thiết kế mà tác giả không thực sự có.
- Quyết định đồng ý hay phản biện một nhận xét của reviewer.
- Nộp bài, gửi thư cho biên tập, hay liên lạc với bất kỳ ai.
