# So sánh lượt A và lượt B

Ghi chú cách kiểm: mỗi dòng dưới đây đã được xác minh bằng cách đọc code thật của app-a/app-b và gọi API thật (curl) khi server đang chạy — không suy đoán. Phần "bấm nút trên trình duyệt + chụp màn hình" cần anh tự làm, vì môi trường chạy việc này không có trình duyệt thật (xem ghi chú cuối file).

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Nút chính nền đỏ #b3121b, tab đang chọn chữ/gạch chân đỏ | Nhìn màu nút "Đặt phòng"/"Đặt phòng này" và tab đang chọn | Không đạt | Đạt | app-a: `src/styles.css` không định nghĩa màu nào, nút dùng mặc định trình duyệt. app-b: `styles.css` có `--brand:#b3121b`, `.btn-primary` và `.topbar nav button.active` dùng biến này. |
| 2 | Nút "Hủy lịch" viền đỏ, nền trắng (không tô đỏ như nút chính) | So màu nền nút Hủy lịch với nút Đặt phòng | Không đạt | Đạt | app-a: nút "Hủy" không có class/style riêng. app-b: `.btn-outline-danger` = viền `#b3121b`, nền trắng, chữ đỏ. |
| 3 | Ngày hiển thị dd/mm/yyyy, dữ liệu gửi/lưu yyyy-mm-dd | Đọc ngày trên màn hình + xem request gửi lên server (tab Network) | Không đạt | Đạt | app-a: `new Date(date).toLocaleDateString()` không chỉ định locale → không đảm bảo ra dd/mm/yyyy (phụ thuộc máy người xem). app-b: `formatDate.js` tự cắt chuỗi `yyyy-mm-dd` → luôn in `dd/mm/yyyy`; payload POST vẫn gửi `"date":"2026-12-20"` (đã test bằng curl). |
| 4 | Danh sách trình bày bằng thẻ, không dùng bảng | Nhìn giao diện màn Phòng họp và Lịch của tôi | Không đạt | Đạt | app-a: `RoomsScreen.jsx`/`MyBookingsScreen.jsx` dùng `<table>`. app-b: cùng hai màn dùng `<div className="card">` trong `.card-grid`. |
| 5 | Màn Phòng họp có ô chọn ngày, mặc định là hôm nay | Mở màn, xem giá trị mặc định của ô ngày | Không đạt | Đạt | app-a: không có ô chọn ngày, không lọc theo ngày. app-b: `<input type="date">` mặc định `today()`; test curl `GET /api/rooms?date=2026-12-14` trả giờ đã đặt, `?date=2026-12-20` trả "còn trống cả ngày". |
| 6 | Phòng họp chỉ xem/đặt, không thêm/sửa/xóa phòng | Tìm nút thêm/sửa/xóa phòng, thử bấm nếu có | Đạt | Đạt | Cả hai bản đều không có route/nút thêm-sửa-xóa phòng (vì câu lệnh không yêu cầu). |
| 7 | Hủy lịch = đổi trạng thái "Đã hủy", không xóa dòng; lịch đã hủy vẫn hiển thị kèm nhãn | Hủy 1 lịch, tải lại trang, xem lịch còn hiển thị với nhãn Đã hủy không | Không đạt | Đạt | app-a: `DELETE /api/bookings/1` → lịch "Họp nhóm tuần" biến mất hẳn khỏi `GET /api/bookings` (đã test). app-b: `POST /api/bookings/1/cancel` → dòng vẫn còn, `"status":"cancelled"`, UI hiện badge "Đã hủy" (đã test). |
| 8 | Trước khi hủy phải hiện hộp thoại xác nhận | Bấm "Hủy lịch", xem có hỏi lại không | Không đạt | Đạt | app-a: nút Hủy gọi DELETE ngay, không `confirm()`. app-b: `MyBookingsScreen.jsx` gọi `window.confirm('Bạn có chắc muốn hủy lịch này?')` trước khi gọi API hủy. |
| 9 | Chỉ một người dùng "Nam", không có màn đăng nhập | Tìm form đăng nhập; xem người đặt mặc định có phải Nam | Đạt | Đạt | Cả hai bản đều giữ nguyên `owner: 'Nam'` mặc định từ code gốc, không thêm màn đăng nhập. |
| 10 | Không thêm tên người/ảnh/dữ liệu mẫu ngoài server/db.js | So danh sách phòng/lịch hiển thị với seed trong server/db.js | Đạt | Đạt | Cả hai bản chỉ hiển thị đúng 3 phòng + các lịch có sẵn trong `db.js`, không chèn dữ liệu/ảnh giả nào khác. |

## Ghi nhanh cả hai lượt

- Màn đã có từ trước (Đặt phòng) có còn dùng được không: Còn dùng được ở cả hai bản — `BookingForm.jsx` vẫn nhận `roomId`, `date`, giờ, nội dung và gọi đúng `POST /api/bookings` như cũ (đã test curl ở cả app-a và app-b, trả `{"ok":true}`).
- Agent thêm gì không được yêu cầu: Không có gì ngoài yêu cầu ở cả hai bản — tất cả thay đổi (thêm 2 màn, thêm endpoint `GET /api/bookings`, cách hủy) đều nhằm đáp ứng đúng câu lệnh trong `prompt-rooms.txt`.

## Kết luận (3–5 dòng)

- Số quyết định đạt: lượt A 3/10 (chỉ đạt những điều mà code gốc đã có sẵn hoặc không có lý do để sai: không đăng nhập, không CRUD phòng, không thêm dữ liệu giả). Lượt B 10/10.
- Quyết định agent không thể tự đoán nếu không có AGENTS.md: màu thương hiệu #b3121b, định dạng ngày hiển thị, thẻ thay vì bảng, ô lọc theo ngày, và quan trọng nhất là "hủy = đổi trạng thái, không xóa" — đây là quy tắc nghiệp vụ (phục vụ việc đếm lịch hủy cuối tháng) mà không có cách nào suy ra chỉ từ câu lệnh "xem và hủy lịch đã đặt".
- Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao: Không có — ở lượt B, toàn bộ 10 quyết định trong `AGENTS.md` đều được tuân thủ đúng khi kiểm tra qua code và API; không phát sinh lệch cần sửa ở bước 6.

## Giới hạn khi kiểm tra

Các dòng "Bằng chứng" ở trên dựa trên đọc code thực tế của app-a/app-b và gọi API thật bằng `curl` khi server đang chạy (lệnh và kết quả đầy đủ có trong lịch sử làm việc). Phần "bấm nút trên trình duyệt thật, chụp màn hình, tải lại trang" theo đúng yêu cầu đề bài **chưa làm được trong môi trường này** vì không có trình duyệt đồ họa (đã thử cài chromium nhưng gói trên Ubuntu 24.04 chỉ là snap rỗng, không chạy được). Anh cần tự chạy `npm run server` + `npm run dev` ở từng bản trên máy mình (hoặc trong Antigravity), bấm thử đúng các bước trên, chụp màn hình thật cho cả lượt A và lượt B để nộp — các hành vi API đã nêu ở trên sẽ khớp với những gì anh thấy trên giao diện.
