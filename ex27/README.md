# Bài 27 - Danh lam thắng cảnh

Bài tập môn CSE122 - Phát triển ứng dụng Web cơ bản.

**Tác giả:** Ta Dinh Duong - MSSV 2551261017 - Lớp CSE122-67TTNT01 - GitHub [tadinhduong-oss](https://github.com/tadinhduong-oss)

## Ảnh chụp kết quả

![Ảnh chụp bài 27](images/screenshot.png)

## Nội dung đã làm

- Dùng Bootstrap 6.0.0-alpha.2 qua CDN, 3 thẻ địa danh `sm:col-6 lg:col-4`, ảnh cao 175px
- Nút "Chi tiết" mở hộp thoại (`dialog`) dùng chung cho cả 3 thẻ
- JavaScript bắt sự kiện `show.bs.dialog`, lấy tên và thông tin từ `data-title`, `data-info` của nút vừa bấm để điền vào hộp thoại
- Khung hỏi đáp dạng accordion bằng `<details name="ac">`: mở mục này thì mục kia tự đóng
- Mỗi thẻ địa danh là một `<article>`, nút "Chi tiết" có `aria-haspopup="dialog"`
- Biến CSS trong `:root` cho chiều cao ảnh

## Cấu trúc thư mục

```
ex27/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── screenshot.png
```

## Cách chạy

Mở `index.html` bằng trình duyệt (cần có mạng để tải Bootstrap 6 từ CDN), hoặc ở thư mục gốc repo chạy `npm start` rồi mở `http://localhost:8080/ex27/`.
