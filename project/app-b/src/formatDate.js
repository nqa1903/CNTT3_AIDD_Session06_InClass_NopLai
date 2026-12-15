// Hiển thị ngày cho người dùng dạng ngày/tháng/năm. Dữ liệu gửi/lưu vẫn giữ yyyy-mm-dd.
export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

export function today() {
  return new Date().toISOString().slice(0, 10);
}
