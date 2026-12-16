const thanhNhap = document.getElementById('thanh-nhap');
const oNhap = document.getElementById('o-nhap');
const danhSach = document.getElementById('danh-sach');
const chanTrang = document.getElementById('chan-trang');

// Mảng trạng thái: mỗi việc là một đối tượng { ten, done }
// Trang luôn vẽ lại từ mảng này, nên chỉ cần sửa mảng rồi gọi veLai()
const congViec = [
  { ten: 'Đọc chương HTML5 cơ bản', done: true },
  { ten: 'Làm bài tập CSS Grid', done: false },
  { ten: 'Quay video OBS nộp bài', done: false }
];

// Tạo một dòng li cho việc ở vị trí viTri
function taoDong(viec, viTri) {
  const li = document.createElement('li');
  if (viec.done) {
    li.classList.add('done');
  }

  // Mẫu: ô vuông và tên việc
  const oKiem = document.createElement('span');
  oKiem.className = 'o-kiem';

  const ten = document.createElement('span');
  ten.className = 'ten-viec';
  ten.textContent = viec.ten;

  li.append(oKiem, ten);

  // Nút xoá bên phải
  const nut = document.createElement('button');
  nut.type = 'button';
  nut.className = 'nut-xoa';
  nut.textContent = 'Xoá';
  nut.setAttribute('aria-label', 'Xoá ' + viec.ten);
  nut.dataset.viTri = viTri;
  li.append(nut);

  // Ghi vị trí lên li để biết bấm vào việc nào
  li.dataset.viTri = viTri;
  return li;
}

// Đếm việc chưa xong rồi ghi xuống chân danh sách
function capNhatDem() {
  const so = congViec.filter(function (v) { return !v.done; }).length;
  chanTrang.textContent = 'Còn ' + so + ' việc chưa hoàn thành';
}

// Xoá danh sách cũ rồi vẽ lại toàn bộ từ mảng
function veLai() {
  danhSach.innerHTML = '';
  congViec.forEach(function (viec, viTri) {
    danhSach.append(taoDong(viec, viTri));
  });
  capNhatDem();
}

// Thêm việc mới khi bấm Thêm hoặc nhấn Enter
thanhNhap.addEventListener('submit', function (suKien) {
  suKien.preventDefault(); // chặn form tải lại trang

  const ten = oNhap.value.trim();
  if (ten === '') {
    return; // không thêm việc trống
  }
  congViec.push({ ten: ten, done: false });
  oNhap.value = '';
  veLai();
  oNhap.focus();
});

// Một sự kiện cho cả danh sách: bấm nút Xoá thì xoá, bấm vào dòng thì đổi trạng thái
danhSach.addEventListener('click', function (suKien) {
  const nutXoa = suKien.target.closest('.nut-xoa');
  const li = suKien.target.closest('li');
  if (!li) {
    return;
  }
  const viTri = Number(li.dataset.viTri);

  if (nutXoa) {
    congViec.splice(viTri, 1);
  } else {
    congViec[viTri].done = !congViec[viTri].done;
  }

  veLai();
});

veLai();
