# G2 và G4 - Viết bài

Ký hiệu: **[H]** chỉ tác giả xác nhận · **[AI→H]** AI chuẩn bị bằng chứng, tác giả xác nhận · **⛔** điều kiện dừng

## G2 - Background, Proposed Architecture, Implementation

### Điều kiện dừng
- ⛔ Hình kiến trúc có khối không tồn tại trong RTL (hoặc RTL có khối điều phối mà hình không vẽ) → sửa hình hoặc RTL trước.
- ⛔ Phần "Design rationale" có lý do mà tôi không thực sự dùng khi thiết kế → xóa, viết lại lý do thật.

### Checklist
- [ ] [H] Hình kiến trúc khớp 1–1 với module RTL (vẽ bằng rtl-block-diagram, đủ khối điều phối, đường dữ liệu chính trái → phải).
- [ ] [H] Lý do thiết kế là lý do thật của tôi: phương án đã cân nhắc và đánh đổi quyết định lựa chọn.
- [ ] [AI→H] Phần phân tích (độ phức tạp, bộ nhớ, băng thông, đường tới hạn) có công thức; tôi đã kiểm tra lại từng công thức.
- [ ] [H] Mã giả khớp với hiện thực RTL.
- [ ] [H] Background vừa đủ cho người ngoài lĩnh vực hẹp, không dạy lại kiến thức cơ bản.
- [ ] [AI→H] Thông số hiện thực (thiết bị/node, phiên bản tool, xung nhịp, độ rộng bit) đầy đủ và có `% SRC`.
- [ ] [H] Đã viết lại các đoạn `AI-DRAFT` và đổi nhãn thành `AI-REVIEWED`.

Ký duyệt G2: ____________________  Ngày: __________

## G4 - Abstract, Introduction, Conclusion (viết sau cùng)

### Điều kiện dừng
- ⛔ G3 (kết quả) chưa được duyệt → chưa viết Abstract.
- ⛔ Một con số trong Abstract khác với bảng kết quả → sửa trước.

### Checklist
- [ ] [AI→H] Mọi con số trong Abstract / Introduction / Conclusion khớp bảng kết quả (cùng `SRC`).
- [ ] [H] Câu đóng góp trong Introduction khớp G0, hoặc đã cập nhật có chủ ý và ghi vào nhật ký STATUS.md.
- [ ] [H] Mỗi đóng góp liệt kê đều có bằng chứng tương ứng ở phần Results.
- [ ] [H] Không có chữ "first", "best", "state-of-the-art" nếu tôi chưa kiểm tra kỹ là đúng.
- [ ] [H] Abstract đứng độc lập: vấn đề → phương pháp → số → ý nghĩa; đúng giới hạn từ của venue.
- [ ] [H] Index Terms phù hợp venue.
- [ ] [H] Đã viết lại các đoạn `AI-DRAFT` và đổi nhãn thành `AI-REVIEWED`.

Ký duyệt G4: ____________________  Ngày: __________
