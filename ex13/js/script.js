// Hiện một số có 2 chữ số bằng 2 ảnh
// Ví dụ: hienSo('gio', 15) đổi ảnh gio-chuc thành 01.gif, gio-don-vi thành 05.gif
function hienSo(ten, n) {
  // Chữ số hàng chục. 15 / 10 = 1.5, Math.floor bỏ phần lẻ còn 1
  const chuc = Math.floor(n / 10);
  document.getElementById(ten + '-chuc').src = `images/0${chuc}.gif`;

  // Chữ số hàng đơn vị: phần dư khi chia cho 10. 15 % 10 = 5
  const donVi = n % 10;
  document.getElementById(ten + '-don-vi').src = `images/0${donVi}.gif`;
}

// Hiện lời chào theo giờ
function hienLoiChao(gio) {
  const loiChao = document.getElementById('loi-chao');

  if (gio < 12) {
    loiChao.textContent = 'Chào buổi sáng';
  } else if (gio < 18) {
    loiChao.textContent = 'Chào buổi chiều';
  } else {
    loiChao.textContent = 'Chào buổi tối';
  }
}

// Lấy giờ hiện tại rồi cập nhật đồng hồ
function capNhat() {
  const bayGio = new Date();

  hienSo('gio', bayGio.getHours());
  hienSo('phut', bayGio.getMinutes());
  hienSo('giay', bayGio.getSeconds());

  hienLoiChao(bayGio.getHours());
}

// Chạy ngay một lần khi mở trang
capNhat();

// Gọi lại capNhat mỗi 1000 mili giây (1 giây)
setInterval(capNhat, 1000);
