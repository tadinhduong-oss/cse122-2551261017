// Lấy các phần tử cần dùng
const form = document.getElementById('form-lich');
const loiChao = document.getElementById('loi-chao');
const baoLoi = document.getElementById('bao-loi');

// Hiện lời chào theo giờ của máy
function hienLoiChao() {
  const gio = new Date().getHours();

  if (gio < 12) {
    loiChao.textContent = 'Chào buổi sáng!';
  } else if (gio < 18) {
    loiChao.textContent = 'Chào buổi chiều!';
  } else {
    loiChao.textContent = 'Chào buổi tối!';
  }
}

// Đọc ngày, tháng, năm trong biểu mẫu rồi cập nhật tờ lịch
function inLich() {
  // value của ô nhập là chữ, Number() đổi sang số
  const ngay = Number(document.getElementById('ngay').value);
  const thang = Number(document.getElementById('thang').value);
  const nam = Number(document.getElementById('nam').value);

  // Tháng trong JavaScript đếm từ 0 (tháng 1 là 0, tháng 12 là 11)
  const date = new Date(nam, thang - 1, ngay);

  // Date tự chuyển ngày không có thật (ví dụ 31/2) sang tháng sau,
  // nên getDate() khác ngay nghĩa là người dùng nhập sai
  if (date.getDate() !== ngay) {
    baoLoi.textContent = `Ngày ${ngay}/${thang}/${nam} không tồn tại.`;
    return;
  }
  baoLoi.textContent = '';

  // Lấy thứ trong tuần bằng tiếng Việt
  const thu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);

  // Ghi 4 giá trị vào tờ lịch
  document.querySelector('.nam').textContent = nam;
  document.querySelector('.thang').textContent = `Tháng ${thang}`;
  document.querySelector('.ngay').textContent = ngay;
  document.querySelector('.thu').textContent = thu;
}

// Bấm "In lịch": cập nhật mà không tải lại trang
form.addEventListener('submit', function (event) {
  event.preventDefault();
  hienLoiChao();
  inLich();
});

// Đang sửa ô nhập thì xóa thông báo lỗi cũ
form.addEventListener('input', function () {
  baoLoi.textContent = '';
});

// Khi mở trang: chỉ in nếu các ô hợp lệ (tải lại trang có thể giữ giá trị sai)
hienLoiChao();
if (form.checkValidity()) {
  inLich();
}
