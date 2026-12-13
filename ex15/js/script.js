const oPhepTinh = document.getElementById('phep-tinh');
const oKetQua = document.getElementById('ket-qua');
const banPhim = document.getElementById('ban-phim');

// Phép tính đang nhập, lưu dạng chuỗi, ví dụ '12+8×3'
let bieuThuc = '';

// true khi vừa bấm =: phím tiếp theo sẽ bắt đầu phép tính mới
let vuaBamBang = false;

// Nút ( ) dùng chung: trả về dấu ngoặc phù hợp để thêm vào phép tính
function chonNgoac() {
  const soMo = bieuThuc.split('(').length - 1;
  const soDong = bieuThuc.split(')').length - 1;

  if (/[0-9.%)]$/.test(bieuThuc)) {
    // Còn ngoặc chưa đóng thì đóng lại, hết rồi thì hiểu 2( là 2×(
    return soMo > soDong ? ')' : '×(';
  }

  return '(';
}

// Thêm dấu + − × ÷, không để hai dấu đứng liền nhau
function themPhepTinh(dau) {
  // Cho phép số âm sau dấu nhân, chia: 5×−3
  if (dau === '−' && /[×÷]$/.test(bieuThuc)) {
    bieuThuc += dau;
    return;
  }

  // Bấm nhầm dấu thì dấu mới thay dấu cũ
  bieuThuc = bieuThuc.replace(/[+−×÷]+$/, '');

  // Đầu phép tính hoặc ngay sau dấu ( chỉ được nhập dấu − của số âm
  if (dau === '−' || /[^(]$/.test(bieuThuc)) {
    bieuThuc += dau;
  }
}

// Thêm chữ số hoặc dấu chấm
function themSo(so) {
  // Một số chỉ có một dấu chấm
  if (so === '.' && /\.[0-9]*$/.test(bieuThuc)) {
    return;
  }

  // Số đứng ngay sau ) hoặc % thì hiểu là nhân: (2+3)4 là (2+3)×4
  bieuThuc += /[%)]$/.test(bieuThuc) ? '×' + so : so;
}

// Tính giá trị của phép tính, trả về một số
function tinh(chuoi) {
  const bieuThucJs = chuoi
    .replaceAll('×', '*')
    .replaceAll('÷', '/')
    .replaceAll('−', '-')
    // Bỏ số 0 thừa ở đầu, vì JavaScript hiểu 010 là số hệ 8
    .replace(/(^|[^0-9.])0+(?=[0-9])/g, '$1')
    // Phần trăm: bọc trong ngoặc để 100÷10% ra 1000
    .replace(/(\([^()]*\))%/g, '($1/100)')
    .replace(/([0-9.]+(e[+-][0-9]+)?)%/g, '($1/100)');

  // An toàn: chỉ cho phép số, dấu chấm, ngoặc và + - * / trước khi tính
  // Chữ e chỉ được nằm trong số dạng 1e-7, là cách JavaScript viết số rất nhỏ hoặc rất lớn
  if (!/^([0-9.()+\-*/]|[0-9]e[+-][0-9])+$/.test(bieuThucJs)) {
    throw new Error('Phép tính không hợp lệ');
  }

  const ketQua = Function('return ' + bieuThucJs)();

  // Chia cho 0 ra Infinity hoặc NaN
  if (!Number.isFinite(ketQua)) {
    throw new Error('Không chia được cho 0');
  }

  // Làm tròn để 0.1+0.2 ra 0.3
  return Number(ketQua.toFixed(10));
}

// Thêm khoảng trắng quanh dấu phép tính cho dễ đọc: 12+8×3 thành 12 + 8 × 3
function dinhDang(chuoi) {
  return chuoi.replace(/([0-9.%)])([+−×÷])/g, '$1 $2 ');
}

// Xử lý một lần bấm phím
function bamPhim(phim) {
  const laPhepTinh = /^[+−×÷]$/.test(phim);

  // Sau dấu =: bấm phép tính thì tính tiếp từ kết quả, bấm số thì nhập phép tính mới
  if (vuaBamBang && phim !== '=') {
    const tinhTiep = (laPhepTinh || phim === '%') && oKetQua.textContent !== 'Lỗi';
    bieuThuc = tinhTiep ? oKetQua.textContent : '';
    oKetQua.textContent = '0';
    vuaBamBang = false;
  }

  if (phim === 'C') {
    bieuThuc = '';
    oKetQua.textContent = '0';
  } else if (phim === '=') {
    if (bieuThuc === '') {
      return;
    }
    vuaBamBang = true;
    try {
      oKetQua.textContent = String(tinh(bieuThuc)).replaceAll('-', '−');
    } catch (loi) {
      oKetQua.textContent = 'Lỗi';
    }
  } else if (phim === '()') {
    bieuThuc += chonNgoac();
  } else if (laPhepTinh) {
    themPhepTinh(phim);
  } else if (phim === '%') {
    bieuThuc += phim;
  } else {
    themSo(phim);
  }

  oPhepTinh.textContent = dinhDang(bieuThuc);
}

// Nghe chung cả bàn phím thay vì gắn sự kiện cho từng nút
banPhim.addEventListener('click', function (suKien) {
  const nut = suKien.target.closest('button');
  if (nut) {
    bamPhim(nut.dataset.phim);
  }
});
