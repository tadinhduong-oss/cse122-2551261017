# Bài 28 - Khám phá điểm đến

Bài tập môn CSE122 - Phát triển ứng dụng Web cơ bản.

**Tác giả:** Ta Dinh Duong - MSSV 2551261017 - Lớp CSE122-67TTNT01 - GitHub [tadinhduong-oss](https://github.com/tadinhduong-oss)

## Ảnh chụp kết quả

![Ảnh chụp bài 28](images/screenshot.png)

## Nội dung đã làm

- Dùng Bootstrap 6.0.0-alpha.2 qua CDN, nội dung rộng tối đa 900px
- Trình chiếu `carousel carousel-overlay` 3 ảnh tự chạy, có chấm chỉ vị trí và nút trước/sau
- Ảnh cao 360px cắt vừa khung (màn hình dưới 576px còn 220px), chú thích nằm trên nền đen mờ ở đáy ảnh
- 3 tab dạng `nav-pills` (Giới thiệu, Lịch trình, Chi phí), bấm tab nào hiện nội dung tab đó
- Biến CSS trong `:root` cho độ rộng trang và chiều cao ảnh; màn hình nhỏ chỉ cần đổi biến

## Cấu trúc thư mục

```
ex28/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    └── screenshot.png
```

## Cách chạy

Mở `index.html` bằng trình duyệt (cần có mạng để tải Bootstrap 6 từ CDN), hoặc ở thư mục gốc repo chạy `npm start` rồi mở `http://localhost:8080/ex28/`.
