# Bài 26 - Đăng ký Câu lạc bộ

Bài tập môn CSE122 - Phát triển ứng dụng Web cơ bản.

**Tác giả:** Ta Dinh Duong - MSSV 2551261017 - Lớp CSE122-67TTNT01 - GitHub [tadinhduong-oss](https://github.com/tadinhduong-oss)

## Ảnh chụp kết quả

![Ảnh chụp bài 26](images/screenshot.png)

## Nội dung đã làm

- Dùng Bootstrap 6.0.0-alpha.2 qua CDN, thẻ biểu mẫu rộng tối đa 720px, căn giữa (`mx-auto`)
- Các ô nhập `form-field` chia 2 cột `md:col-6`, có ô email, ô chọn lớp, nút chọn kỹ năng (`radio`) và ô cam kết (`check`)
- Các ô bắt buộc dùng `required`, trình duyệt tự báo lỗi khi bỏ trống
- JavaScript chặn gửi form, đọc dữ liệu và hiện hộp thông báo xanh "Đăng ký thành công" kèm họ tên, mã SV, lớp, kỹ năng
- Bấm "Nhập lại" thì xoá dữ liệu và ẩn thông báo
- Các biến CSS trong `:root` (độ rộng thẻ biểu mẫu)
- JS nạp bằng `defer`, viết bằng arrow function; hiện kết quả bằng `textContent` nên chữ người dùng gõ không chạy thành HTML

## Cấu trúc thư mục

```
ex26/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── screenshot.png
```

## Cách chạy

Mở `index.html` bằng trình duyệt (cần có mạng để tải Bootstrap 6 từ CDN), hoặc ở thư mục gốc repo chạy `npm start` rồi mở `http://localhost:8080/ex26/`.
