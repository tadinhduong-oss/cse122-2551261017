# CSE122 - Phát triển ứng dụng Web cơ bản

Repository chứa các bài tập môn CSE122. Mỗi bài nằm trong một thư mục riêng `exNN`.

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

## Cấu trúc mỗi bài

```
exNN/
├── index.html
├── css/
│   └── style.css
└── images/        (nếu bài có ảnh)
```

## Cách chạy

1. Tải repository về máy: **Code → Download ZIP**, rồi giải nén.
2. Vào thư mục của bài, ví dụ `ex09`.
3. Mở `index.html` bằng trình duyệt.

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

## Công nghệ

HTML5, CSS3

## Tác giả

- Họ tên: Ta Dinh Duong
- Mã sinh viên: 2551261017
- Lớp: CSE122-67TTNT01
