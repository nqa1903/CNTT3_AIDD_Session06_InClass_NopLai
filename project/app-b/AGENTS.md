# Quy ước dự án — Đặt phòng họp

Tham khảo: `docs/design/rooms.png`, `docs/design/my-bookings.png`.

1. Màu chủ đạo của công ty là `#b3121b`. Nút hành động chính (vd. "Đặt phòng", "Đặt phòng này") nền đỏ `#b3121b`, chữ trắng. Mục đang chọn trên thanh điều hướng có chữ đỏ + gạch chân đỏ.
2. Nút "Hủy lịch" là nút phụ: viền đỏ `#b3121b`, nền trắng, chữ đỏ — không tô nền đỏ như nút chính.
3. Ngày hiển thị cho người dùng viết dạng `ngày/tháng/năm` (vd. `14/12/2026`). Dữ liệu gửi lên server và lưu trong DB vẫn giữ dạng `yyyy-mm-dd`.
4. Màn "Phòng họp" và "Lịch của tôi" trình bày danh sách bằng thẻ (card), không dùng bảng.
5. Màn "Phòng họp" có ô chọn ngày (mặc định là hôm nay) để xem phòng trống/đã đặt theo ngày đó.
6. Màn "Phòng họp" chỉ để xem và đặt phòng. Không có chức năng thêm, sửa, hay xóa phòng — phòng do bộ phận hành chính quản lý.
7. Hủy lịch nghĩa là đổi trạng thái lịch sang "Đã hủy", không xóa bản ghi khỏi dữ liệu. Lịch đã hủy vẫn hiển thị trong "Lịch của tôi", có nhãn trạng thái "Đã hủy" (lịch chưa hủy có nhãn "Đã đặt").
8. Trước khi hủy một lịch, phải hiện hộp thoại xác nhận; chỉ hủy sau khi người dùng xác nhận lần thứ hai.
9. Chỉ có một người dùng dùng thử tên "Nam". Không làm màn đăng nhập.
10. Không thêm tên người, ảnh, hay dữ liệu mẫu nào khác ngoài dữ liệu đã có sẵn trong `server/db.js`.
