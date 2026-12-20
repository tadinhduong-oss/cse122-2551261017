# Bài 30 - Admin Dashboard

Bài tập môn CSE122 - Phát triển ứng dụng Web cơ bản.

**Tác giả:** Ta Dinh Duong - MSSV 2551261017 - Lớp CSE122-67TTNT01 - GitHub [tadinhduong-oss](https://github.com/tadinhduong-oss)

## Ảnh chụp kết quả

![Ảnh chụp bài 30](images/screenshot.png)

## Nội dung đã làm

- Dùng Bootstrap 6.0.0-alpha.2 qua CDN, khung `container-fluid px-0 > row g-0 min-vh-100`
- Thanh bên tối `bg-inverse` rộng 230px, mục đang chọn tô xanh `bg-primary`
- 4 thẻ chỉ số `md:col-3`, mỗi thẻ có thanh tiến độ cao 6px (`--bs-progress-height`)
- Danh sách tiến độ theo chương `list-group-flush` kèm huy hiệu màu
- Dưới 768px thanh bên trải hết chiều ngang và nằm trên, các thẻ chỉ số xếp thành 1 cột
- Khối chỉ số và khối tiến độ là `<section>` có `aria-label`, thanh bên có nhãn "Menu quản trị"
- Biến CSS trong `:root` cho độ rộng thanh bên và độ dày thanh tiến độ

## Cấu trúc thư mục

```
ex30/
├── index.html
├── css/
│   └── style.css
└── images/
    └── screenshot.png
```

## Cách chạy

Mở `index.html` bằng trình duyệt (cần có mạng để tải Bootstrap 6 từ CDN), hoặc ở thư mục gốc repo chạy `npm start` rồi mở `http://localhost:8080/ex30/`.
