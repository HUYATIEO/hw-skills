# G3 - Kết quả thực nghiệm

Ký hiệu: **[H]** chỉ tác giả xác nhận · **[AI→H]** AI chuẩn bị bằng chứng, tác giả xác nhận · **⛔** điều kiện dừng

## Điều kiện dừng
- ⛔ Một con số không có mục `R##` trong `results/provenance.yaml` → không đưa vào bài.
- ⛔ Số ước lượng của mình đặt cạnh số đo thực của người khác mà không ghi chú → sửa bảng.
- ⛔ Thiết kế còn slack âm mà vẫn báo tần số bằng ràng buộc → báo Fmax thật sau route.

## Checklist
- [ ] [AI→H] Mỗi lần chạy có mục provenance: commit, phiên bản tool, ràng buộc, lệnh/script, file report, cách đo.
- [ ] [H] Tôi đã tự mở report gốc và đối chiếu các số chính: tài nguyên/diện tích, Fmax, công suất, độ chính xác.
- [ ] [AI→H] Các giá trị `derived` (ví dụ Fmax tính từ chu kỳ và WNS) đã được tôi kiểm tra lại cách tính.
- [ ] [H] Công suất: biết rõ là đo hay ước lượng; nếu đo thì ghi thiết bị và cách đo; có/không gồm công suất tĩnh.
- [ ] [H] Độ chính xác đo trên phần cứng (sau lượng tử hóa), cùng dataset và cách chia với các bài so sánh.
- [ ] [AI→H] Ablation đổi từng yếu tố một, các điều kiện khác giữ nguyên.
- [ ] [AI→H] Mọi hình sinh bằng script từ file dữ liệu; script nằm trong repo.
- [ ] [AI→H] Bảng SOTA dùng đúng phương pháp chuẩn hóa đã chọn ở G1; dòng "This work" có nhãn loại đo.
- [ ] [H] Mọi mục `HYPOTHESIS:` đã được tôi xác nhận, sửa hoặc xóa.
- [ ] [H] Phần Limitations nói thật về điểm yếu.
- [ ] [H] Mã nguồn / script: đã quyết định công khai hay không; nếu có, link trỏ đúng commit.
- [ ] [H] Đã viết lại các đoạn `AI-DRAFT` và đổi nhãn thành `AI-REVIEWED`.

Ký duyệt G3: ____________________  Ngày: __________
