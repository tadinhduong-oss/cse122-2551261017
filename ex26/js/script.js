// Form đăng ký CLB: gửi thì hiện thông báo thành công, bấm "Nhập lại" thì ẩn đi
const frm = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');

frm.addEventListener('submit', function (e) {
  // Chặn tải lại trang
  e.preventDefault();

  // Còn ô bắt buộc bỏ trống hoặc sai dạng thì không báo thành công
  if (!frm.checkValidity()) {
    ketQua.classList.add('d-none');
    frm.reportValidity();
    return;
  }

  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = document.getElementById('lop').value;
  const kyNang = frm.querySelector('input[name="kn"]:checked').value;

  // Dùng textContent để chữ người dùng gõ chỉ hiện ra như chữ, không chạy thành HTML
  ketQua.textContent = 'Đăng ký thành công: ' + hoTen + ' (' + maSv + ' - ' + lop + ') | Kỹ năng: ' + kyNang;
  ketQua.classList.remove('d-none');
});

frm.addEventListener('reset', function () {
  ketQua.classList.add('d-none');
});
