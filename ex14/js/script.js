// Mảng dữ liệu: mỗi kỳ quan là một đối tượng có ten, anh, moTa
const kyQuan = [
  {
    ten: 'Vịnh Hạ Long',
    anh: 'images/1-vinh-ha-long.jpg',
    moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
  },
  {
    ten: 'Hang Sơn Đoòng',
    anh: 'images/2-son-doong.jpg',
    moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
  },
  {
    ten: 'Thác Bản Giốc',
    anh: 'images/3-thac-ban-gioc.jpg',
    moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
  },
  {
    ten: 'Fansipan',
    anh: 'images/4-fansipan.jpg',
    moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
  },
  {
    ten: 'Đồng bằng sông Cửu Long',
    anh: 'images/5-mekong.jpg',
    moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
  },
  {
    ten: 'Động Phong Nha',
    anh: 'images/6-phong-nha.jpg',
    moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
  }
];

// Tạo một thẻ article từ một kỳ quan
// viTri là vị trí trong mảng, đếm từ 0
function taoThe(kq, viTri) {
  const the = document.createElement('article');
  the.className = 'the';

  // Ảnh
  const anh = document.createElement('img');
  anh.src = kq.anh;
  anh.alt = kq.ten;
  the.append(anh);

  // Tiêu đề đánh số: viTri đếm từ 0 nên phải cộng 1
  const tieuDe = document.createElement('h2');
  tieuDe.textContent = `${viTri + 1}. ${kq.ten}`;
  the.append(tieuDe);

  // Mô tả
  const moTa = document.createElement('p');
  moTa.textContent = kq.moTa;
  the.append(moTa);

  return the;
}

const luoi = document.getElementById('luoi');

// Đưa cả 6 kỳ quan lên trang
kyQuan.forEach(function (kq, viTri) {
  luoi.append(taoThe(kq, viTri));
});
