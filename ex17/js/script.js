const formDk = document.getElementById('form-dk');
const hoTen = document.getElementById('ho-ten');
const email = document.getElementById('email');
const matKhau = document.getElementById('mat-khau');
const xacNhan = document.getElementById('xac-nhan');

// Đổi giao diện một ô theo kết quả kiểm tra
// loi là chuỗi rỗng nếu hợp lệ, ngược lại là lý do sai
function hienKetQua(o, loi) {
  const tb = document.getElementById('tb-' + o.id);
  const hopLe = loi === '';

  o.classList.toggle('ok', hopLe);
  o.classList.toggle('loi', !hopLe);
  tb.classList.toggle('ok', hopLe);
  tb.classList.toggle('loi', !hopLe);
  tb.textContent = hopLe ? '✓ Hợp lệ' : '✗ ' + loi;

  // Báo cho trình đọc màn hình biết ô đang sai
  o.setAttribute('aria-invalid', String(!hopLe));
  return hopLe;
}

// Mỗi hàm kiểm tra một ô, trả về chuỗi lỗi ('' nếu hợp lệ)

// Mẫu: kiểm tra họ tên
function loiHoTen() {
  const giaTri = hoTen.value.trim();
  if (giaTri === '') {
    return 'Họ tên không được để trống';
  }
  if (giaTri.length < 2) {
    return 'Họ tên phải có ít nhất 2 ký tự';
  }
  return '';
}

function loiEmail() {
  const giaTri = email.value.trim();
  if (giaTri === '') {
    return 'Email không được để trống';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(giaTri)) {
    return 'Email không hợp lệ (thiếu tên miền)';
  }
  return '';
}

function loiMatKhau() {
  if (matKhau.value.length < 6) {
    return 'Mật khẩu phải có ít nhất 6 ký tự';
  }
  return '';
}

function loiXacNhan() {
  if (xacNhan.value === '') {
    return 'Vui lòng nhập lại mật khẩu';
  }
  if (xacNhan.value !== matKhau.value) {
    return 'Mật khẩu xác nhận không khớp';
  }
  return '';
}

// Ghép mỗi ô với hàm kiểm tra của nó
const danhSachO = [
  [hoTen, loiHoTen],
  [email, loiEmail],
  [matKhau, loiMatKhau],
  [xacNhan, loiXacNhan]
];

// Kiểm tra ngay khi gõ (sự kiện input)
danhSachO.forEach(function ([o, kiemTra]) {
  o.addEventListener('input', function () {
    hienKetQua(o, kiemTra());

    // Sửa Mật khẩu thì kiểm tra lại ô Xác nhận (nếu đã có chữ)
    if (o === matKhau && xacNhan.value !== '') {
      hienKetQua(xacNhan, loiXacNhan());
    }
  });
});

// Kiểm tra tất cả khi bấm Đăng ký
formDk.addEventListener('submit', function (suKien) {
  suKien.preventDefault();

  // Kiểm tra đủ cả 4 ô để hiện mọi lỗi cùng lúc
  let soHopLe = 0;
  let oSaiDau = null;
  danhSachO.forEach(function ([o, kiemTra]) {
    if (hienKetQua(o, kiemTra())) {
      soHopLe++;
    } else if (!oSaiDau) {
      oSaiDau = o;
    }
  });

  if (soHopLe === danhSachO.length) {
    alert('Đăng ký thành công!');
  } else {
    oSaiDau.focus();
  }
});
