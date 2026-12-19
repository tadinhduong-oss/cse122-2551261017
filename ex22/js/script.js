// ===== PHẦN 6: JavaScript (xong thì nhắn "22 xong js") =====

const congGat = document.getElementById('cong-gat');
const trangThai = document.getElementById('trang-thai');

congGat.addEventListener('click', function () {
  // Mẫu: thêm class .toi nếu chưa có, bỏ đi nếu đã có
  // toggle trả về true khi vừa thêm (tức là đang ở chế độ Tối)
  const dangToi = document.body.classList.toggle('toi');

  // Cập nhật nút cho trình đọc màn hình
  congGat.setAttribute('aria-checked', String(dangToi));
  congGat.setAttribute('aria-label', dangToi ? 'Tắt chế độ tối' : 'Bật chế độ tối');

  // Đổi chữ dòng trạng thái
  if (trangThai) {
    trangThai.textContent = dangToi
      ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
      : 'Đây là giao diện ở chế độ SÁNG.';
  }
});
