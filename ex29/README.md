# Bài 29 - Bảng kết quả học tập

Bài tập môn CSE122 - Phát triển ứng dụng Web cơ bản.

**Tác giả:** Ta Dinh Duong - MSSV 2551261017 - Lớp CSE122-67TTNT01 - GitHub [tadinhduong-oss](https://github.com/tadinhduong-oss)

## Ảnh chụp kết quả

![Ảnh chụp bài 29](images/screenshot.png)

## Nội dung đã làm

- Dùng Bootstrap 6.0.0-alpha.2 qua CDN, JS nạp dạng module
- Bảng 5 sinh viên `table table-striped table-hover align-middle`, đầu bảng tối bằng `data-bs-theme="dark"`
- Huy hiệu trạng thái `badge theme-success` (Đạt) và `theme-warning` (Thi lại)
- Màn hình hẹp: bảng cuộn ngang trong `.table-responsive` (mỗi ô giữ trên một dòng)
- Thanh phân trang: bấm trang 1, 2, 3 hoặc Trước / Sau thì lớp `.active` chuyển sang trang đó; ở trang đầu khoá "Trước", trang cuối khoá "Sau"
- JS chặn `href="#"` kéo trang lên đầu khi bấm phân trang

## Cấu trúc thư mục

```
ex29/
├── index.html
├── css/
│   └── style.css
└── images/
    └── screenshot.png
```

## Cách chạy

Mở `index.html` bằng trình duyệt (cần có mạng để tải Bootstrap 6 từ CDN), hoặc ở thư mục gốc repo chạy `npm start` rồi mở `http://localhost:8080/ex29/`.
