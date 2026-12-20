# CSE122 - Phát triển ứng dụng Web cơ bản

Repository chứa các bài tập môn CSE122. Mỗi bài nằm trong một thư mục riêng `exNN`.

## Tác giả

- Họ tên: Ta Dinh Duong
- Mã sinh viên: 2551261017
- Lớp: CSE122-67TTNT01
- GitHub: [tadinhduong-oss](https://github.com/tadinhduong-oss)

## Danh sách bài

| Thư mục | Bài |
|---|---|
| `ex01` | Trang thơ "Bốn mùa" |
| `ex02` | Quảng cáo tour du lịch "Hành trình Trung Hoa" |
| `ex03` | Trang giới thiệu Di sản Vịnh Hạ Long |
| `ex04` | Trang giới thiệu thành phố Đà Nẵng |
| `ex05` | Trang giới thiệu Công ty Hoa tươi Nhân Ái |
| `ex06` | Bảng danh sách "Các món ngon Hà Nội" |
| `ex07` | Trang chương trình khuyến mãi dầu gội Double Rich |
| `ex08` | Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu?" |
| `ex09` | Trang Hồ sơ cá nhân trực tuyến (CV Online) |
| `ex10` | Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) |
| `ex11` | Thư viện ảnh danh thắng Việt Nam (figure / figcaption) |
| `ex12` | Ứng dụng In lịch tờ theo Ngày - Tháng - Năm |
| `ex13` | Đồng hồ số điện tử thời gian thực (setInterval) |
| `ex14` | Trang chuyên đề "6 kỳ quan thiên nhiên Việt Nam" |
| `ex15` | Ứng dụng Máy tính bỏ túi đơn giản (Calculator) |
| `ex16` | Ứng dụng Quản lý danh sách việc cần làm (To-do List) |
| `ex17` | Kiểm tra dữ liệu biểu mẫu đăng ký bằng JavaScript (Form Validation) |
| `ex18` | Trang giới thiệu món ăn "Bông điên điển – Món ngon mùa nước nổi" |
| `ex19` | Trang địa danh "Mũi Né – Huyền bí và quyến rũ" |
| `ex20` | Phòng thí nghiệm hiệu ứng ảnh (CSS filter, transform, mask) |
| `ex21` | Bố cục trang Hệ thống bài tập bằng CSS Grid Areas |
| `ex22` | Chuyển chế độ Tối / Sáng bằng biến CSS và JavaScript |
| `ex23` | Thư viện ảnh với hiệu ứng Hover (zoom & lớp phủ) |
| `ex24` | Bảng giá khoá học 3 gói, làm nổi bật gói Pro |
| `ex25` | Trang du lịch CSE.TLU Travel (Bootstrap 6 Navbar & Grid) |
| `ex26` | Biểu mẫu đăng ký Câu lạc bộ Lập trình Web (Bootstrap 6 Form) |
| `ex27` | Danh lam thắng cảnh: thẻ, hộp thoại & accordion (Bootstrap 6) |
| `ex28` | Khám phá điểm đến: trình chiếu ảnh & tab (Bootstrap 6) |
| `ex29` | Bảng kết quả học tập & Phân trang (Bootstrap 6) |
| `ex30` | Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6) |

## Cấu trúc mỗi bài

```
exNN/
├── index.html
├── css/
│   └── style.css
├── js/            (nếu bài có JavaScript)
│   └── script.js
└── images/        (nếu bài có ảnh)
```

Từ bài 26, mỗi thư mục bài có thêm `README.md` riêng (mô tả, ảnh chụp kết quả `images/screenshot.png`, cấu trúc thư mục).

## Cách chạy

Cách 1 - mở trực tiếp:

1. Tải repository về máy: **Code → Download ZIP**, rồi giải nén.
2. Vào thư mục của bài, ví dụ `ex09`, mở `index.html` bằng trình duyệt.

Cách 2 - dùng dòng lệnh (cần Git và Node.js):

```bash
git clone https://github.com/tadinhduong-oss/cse122-2551261017.git
cd cse122-2551261017
npm start
```

Sau đó mở `http://localhost:8080/ex09/` (đổi `ex09` thành bài cần xem).
Các bài 25–30 nạp Bootstrap 6 từ CDN nên cần có mạng.

## Bài 09 - CV Online

- Thẻ hồ sơ 2 cột bằng CSS Grid (`280px 1fr`)
- Ảnh đại diện chữ viết tắt hình tròn, vẽ bằng CSS
- Danh sách kỹ năng dạng viên thuốc
- Tự chuyển thành 1 cột trên màn hình nhỏ hơn 600px

## Bài 10 - Biểu mẫu liên hệ

- Form có đủ các ô `text`, `email`, `tel`, `select`, `textarea`, `checkbox`
- Mỗi nhãn `label` nối với ô nhập bằng `for` và `id`
- Trình duyệt báo lỗi khi bỏ trống ô bắt buộc hoặc nhập sai dạng email
- Các ô ngắn xếp 2 cột, chuyển thành 1 cột trên màn hình nhỏ

## Bài 11 - Thư viện ảnh

- Mỗi ảnh đặt trong `figure`, chú thích bằng `figcaption`
- Lưới 3 cột, còn 2 cột rồi 1 cột trên màn hình nhỏ
- Các ảnh cao bằng nhau nhờ `object-fit: cover`
- Ảnh cắt từ hình minh họa trong đề bài

## Bài 12 - In lịch tờ

- Nhập ngày, tháng, năm rồi bấm "In lịch", tờ lịch cập nhật mà không tải lại trang
- Tự tính thứ trong tuần bằng `Date` và `Intl.DateTimeFormat`
- Lời chào đổi theo giờ của máy (sáng, chiều, tối)
- Báo lỗi khi nhập ngày không có thật, ví dụ 31/2
- Ảnh nền lặp `Nen.gif`, tạo bằng script Python

## Bài 13 - Đồng hồ số

- Hiện giờ, phút, giây bằng ảnh số `00.gif` đến `09.gif`
- Tách hàng chục bằng `Math.floor(n / 10)`, hàng đơn vị bằng `n % 10`
- Tự cập nhật mỗi giây bằng `setInterval`
- Lời chào đổi theo giờ của máy
- Ảnh số kiểu LED 7 thanh, tạo bằng script Python

## Bài 14 - 6 kỳ quan thiên nhiên

- Dữ liệu 6 kỳ quan lưu trong mảng đối tượng JavaScript
- Các thẻ `article` được tạo từ mảng bằng `forEach` và `createElement`, tự đánh số 1 đến 6
- Lưới 3 cột, còn 2 cột rồi 1 cột trên màn hình nhỏ
- Ảnh cao 150px nhờ `object-fit: cover`, có viền xanh lá dưới chân ảnh

## Bài 15 - Máy tính bỏ túi

- Bàn phím lưới 4 cột × 5 hàng bằng CSS Grid, nút `0` chiếm 2 cột
- Màn hình 2 dòng: phép tính đang nhập và kết quả
- Chỉ tính khi biểu thức gồm số, dấu chấm, ngoặc và `+ - * /`
- Báo "Lỗi" khi phép tính sai hoặc chia cho 0

## Bài 16 - Danh sách việc cần làm

- Danh sách việc lưu trong mảng đối tượng `{ ten, done }`, trang vẽ lại từ mảng sau mỗi thao tác
- Thêm việc bằng nút Thêm hoặc phím Enter (dùng `form` và sự kiện `submit`), không thêm việc rỗng
- Bấm vào dòng để đánh dấu hoàn thành, bấm Xoá để xoá việc
- Tự đếm "Còn X việc chưa hoàn thành", có `aria-live` cho trình đọc màn hình
- Màu dùng biến CSS trong `:root`, thanh nhập xếp dọc trên màn hình nhỏ

## Bài 17 - Kiểm tra biểu mẫu đăng ký

- Form 4 ô: Họ và tên, Email, Mật khẩu, Xác nhận mật khẩu (`novalidate` để JavaScript tự kiểm tra)
- Mỗi ô có một hàm kiểm tra riêng, trả về lý do sai hoặc chuỗi rỗng nếu hợp lệ
- Kiểm tra ngay khi gõ (sự kiện `input`) và kiểm tra cả 4 ô khi bấm Đăng ký
- Ô sai: viền đỏ, nền hồng, thông báo "✗ lý do"; ô đúng: viền xanh, thông báo "✓ Hợp lệ"
- Có `aria-invalid`, `aria-describedby`, `aria-live`; con trỏ nhảy về ô sai đầu tiên

## Bài 18 - Bông điên điển

- Màu dùng chung khai báo bằng biến CSS: cam `#E65100`, xanh lá `#2E7D32`
- Bố cục 2 cột bằng CSS Grid (`2fr 1fr`): chữ bên trái, ảnh bo góc bên phải
- Chữ cái đầu đoạn văn đầu tiên thả lớn (`::first-letter`, `float: left`), màu cam, đậm, cỡ 3rem
- Hộp phụ "Hương vị miền Nam" viền xanh lá, nền xanh nhạt, danh sách đặc sản chia 2 cột (`columns: 2`)
- Màn hình nhỏ dưới 600px: bố cục và danh sách dồn về 1 cột

## Bài 19 - Trang địa danh Mũi Né

- Bố cục 2 cột bằng CSS Grid: ảnh 300px bên trái, nội dung bên phải (`300px 1fr`)
- Ảnh bo góc 8px, có `box-shadow`
- Tiêu đề màu vàng đồng `#C9A227` với `text-shadow` kép tạo khối nổi
- Khung nội dung viền nét đứt `2px dashed #E07B00`, tô đỏ các địa danh Phan Thiết, Hòn Rơm
- Màn hình nhỏ dưới 600px dồn về 1 cột

## Bài 20 - Phòng thí nghiệm hiệu ứng ảnh

- Ảnh hoa hồng trong khung nền tối, chữ "Special For You" ánh kim vàng (`background-clip: text`)
- 13 nút hiệu ứng xếp bằng Flexbox, tự xuống dòng khi hết chỗ
- Mỗi hiệu ứng là một lớp CSS: Gray, Xray, Invert, Blur dùng `filter`; Glow, Shadow, Bold Shadow, DropShadow dùng `drop-shadow`; Alpha dùng `opacity`
- FlipH, FlipV lật ảnh bằng `transform: scaleX(-1)` / `scaleY(-1)`; Wave dùng bộ lọc SVG `#song`; Mask dùng `mask-image` hình tròn mờ dần ra mép
- JavaScript đổi lớp hiệu ứng của ảnh theo nút bấm, tô xanh nút đang chọn và cập nhật `aria-pressed`
- Ảnh đổi hiệu ứng mượt nhờ `transition`

## Bài 21 - Hệ thống bài tập Lập trình Web

- Bố cục 4 vùng bằng `grid-template-areas`: banner trải 3 cột, hàng dưới là menu (200px), nội dung, quảng cáo (160px)
- Banner xếp logo và tiêu đề nằm ngang, nền đỏ kèm ảnh nền `Nen_banner.jpg`
- Menu dọc nền đỏ chuyển sang đỏ đậm, cả dòng bấm được, sáng lên khi rê chuột
- Nội dung chính có hộp vàng 3 mục bài tập nằm ngang (Flexbox) và hộp trắng với 2 dòng chào căn giữa
- Cột quảng cáo xếp 2 ảnh theo chiều dọc
- Màn hình dưới 700px: 4 vùng xếp chồng thành 1 cột

## Bài 22 - Chế độ Tối / Sáng

- Màu nền, chữ, thẻ, viền khai báo bằng biến CSS trong `:root`
- Chế độ Tối chỉ ghi đè giá trị biến trong `body.toi`, mọi chỗ dùng biến tự đổi màu
- Công tắc 64×32 có chấm tròn trượt sang phải khi bật (`translateX`)
- JavaScript bật/tắt lớp `toi`, cập nhật `aria-checked`, nhãn đọc màn hình và dòng trạng thái
- Chuyển màu mượt bằng `transition`

## Bài 23 - Thư viện ảnh hiệu ứng Hover

- Lưới 6 ảnh danh thắng, 3 cột đều nhau bằng CSS Grid
- Ô ảnh bo góc 12px, đổ bóng mềm, `overflow: hidden` cắt phần ảnh tràn ra
- Ảnh cao 180px cắt vừa khung bằng `object-fit: cover`
- Rê chuột vào ô thì ảnh phóng to mượt (`transform: scale(1.12)`, `transition` 0.4s)
- Tên địa danh nằm ở đáy ô trên lớp phủ chuyển từ trong suốt sang đen mờ (`linear-gradient`)

## Bài 24 - Bảng giá khoá học

- 3 thẻ gói (Starter, Pro, Team) trên lưới 3 cột, các thẻ cao bằng nhau
- Mỗi thẻ là Flexbox xếp dọc, danh sách quyền lợi `flex: 1` đẩy nút xuống đáy nên các nút thẳng hàng
- Rê chuột thì thẻ nhích lên và đổ bóng
- Gói Pro ở giữa viền tím, nhấc cao 10px, bóng tím, nút nền tím chữ trắng
- Màn hình từ 768px trở xuống: 3 gói xếp 1 cột, gói Pro không nhấc cao nữa

## Bài 25 - CSE.TLU Travel

- Dùng Bootstrap 6.0.0-alpha.2 qua CDN, JS nạp dạng module
- Thanh điều hướng `navbar lg:navbar-expand` nền xanh; màn hình hẹp hiện nút mở menu ngăn kéo (`drawer`)
- Lưới 12 cột: 3 thẻ địa danh `md:col-4`, màn hình nhỏ tự xếp 1 cột
- Thẻ `card h-100` cao bằng nhau, ảnh cao 180px cắt vừa khung bằng `object-fit: cover`
- Chân trang nền tối căn giữa

## Bài 26 - Đăng ký Câu lạc bộ

- Dùng Bootstrap 6.0.0-alpha.2 qua CDN, thẻ biểu mẫu rộng tối đa 720px, căn giữa (`mx-auto`)
- Các ô nhập `form-field` chia 2 cột `md:col-6`, có ô email, ô chọn lớp, nút chọn kỹ năng (`radio`) và ô cam kết (`check`)
- Các ô bắt buộc dùng `required`, trình duyệt tự báo lỗi khi bỏ trống
- JavaScript chặn gửi form, đọc dữ liệu và hiện hộp thông báo xanh "Đăng ký thành công" kèm họ tên, mã SV, lớp, kỹ năng
- Bấm "Nhập lại" thì xoá dữ liệu và ẩn thông báo

## Bài 27 - Danh lam thắng cảnh

- Dùng Bootstrap 6.0.0-alpha.2 qua CDN, 3 thẻ địa danh `sm:col-6 lg:col-4`, ảnh cao 175px
- Nút "Chi tiết" mở hộp thoại (`dialog`) dùng chung cho cả 3 thẻ
- JavaScript bắt sự kiện `show.bs.dialog`, lấy tên và thông tin từ `data-title`, `data-info` của nút vừa bấm để điền vào hộp thoại
- Khung hỏi đáp dạng accordion bằng `<details name="ac">`: mở mục này thì mục kia tự đóng

## Bài 28 - Khám phá điểm đến

- Dùng Bootstrap 6.0.0-alpha.2 qua CDN, nội dung rộng tối đa 900px
- Trình chiếu `carousel carousel-overlay` 3 ảnh tự chạy, có chấm chỉ vị trí và nút trước/sau
- Ảnh cao 360px cắt vừa khung (màn hình dưới 576px còn 220px), chú thích nằm trên nền đen mờ ở đáy ảnh
- 3 tab dạng `nav-pills` (Giới thiệu, Lịch trình, Chi phí), bấm tab nào hiện nội dung tab đó

## Bài 29 - Bảng kết quả học tập

- Dùng Bootstrap 6.0.0-alpha.2 qua CDN, JS nạp dạng module
- Bảng 5 sinh viên `table table-striped table-hover align-middle`, đầu bảng tối bằng `data-bs-theme="dark"`
- Huy hiệu trạng thái `badge theme-success` (Đạt) và `theme-warning` (Thi lại)
- Màn hình hẹp: bảng cuộn ngang trong `.table-responsive` (mỗi ô giữ trên một dòng)
- Thanh phân trang: bấm trang 1, 2, 3 hoặc Trước / Sau thì lớp `.active` chuyển sang trang đó; ở trang đầu khoá "Trước", trang cuối khoá "Sau"

## Bài 30 - Admin Dashboard

- Dùng Bootstrap 6.0.0-alpha.2 qua CDN, khung `container-fluid px-0 > row g-0 min-vh-100`
- Thanh bên tối `bg-inverse` rộng 230px, mục đang chọn tô xanh `bg-primary`
- 4 thẻ chỉ số `md:col-3`, mỗi thẻ có thanh tiến độ cao 6px (`--bs-progress-height`)
- Danh sách tiến độ theo chương `list-group-flush` kèm huy hiệu màu
- Dưới 768px thanh bên trải hết chiều ngang và nằm trên, các thẻ chỉ số xếp thành 1 cột

## Công nghệ

HTML5, CSS3, JavaScript, Bootstrap 6
