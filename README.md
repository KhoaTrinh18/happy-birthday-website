# Website Chúc Mừng Sinh Nhật 🎀

Website chúc mừng sinh nhật single-page lãng mạn, tông **hồng pastel & kem ấm áp**, tối ưu mượt mà trên cả điện thoại lẫn máy tính. Toàn bộ mã nguồn dùng **HTML5, CSS3 và JavaScript thuần**, không cần cài đặt hay build phức tạp.

## 📁 Cấu trúc thư mục

```text
happy-birthday-website/
├── index.html          # Cấu trúc 3 màn hình trải nghiệm
├── style.css           # Giao diện pastel, hiệu ứng 60fps & responsive
├── script.js           # Logic chuyển cảnh, pháo giấy, gõ chữ, mưa ảnh & nhạc
├── config.js           # 👈 File DUY NHẤT bạn cần chỉnh sửa nội dung
├── README.md           # Hướng dẫn sử dụng & deploy
└── assets/
    ├── photos/         # Chứa ảnh kỷ niệm (có sẵn 8 ảnh SVG mẫu để chạy thử)
    │   ├── photo-1.svg
    │   └── ... photo-8.svg
    └── music.mp3       # (Tùy chọn) Chép file nhạc nền của bạn vào đây
```

## ✨ 1. Cá nhân hóa lời chúc trong `config.js`

Mở file `config.js` bằng bất kỳ trình soạn thảo nào (VS Code, Notepad...) và sửa:

- `recipientName`: Tên hoặc biệt danh bạn gái (ví dụ: `"Minh Anh"` hoặc `"Bé Mèo"`).
- `birthdayDate`: Ngày sinh nhật (ví dụ: `"20/12"`).
- `pageTitle`: Tiêu đề hiển thị trên tab trình duyệt.
- `giftHint`: Dòng chữ dưới hộp quà ở Màn hình 1 (`{name}` sẽ tự thay bằng tên).
- `letter.greeting`, `letter.paragraphs`, `letter.signOff`, `letter.senderName`: Nội dung lá thư ở Màn hình 2 (có thể thêm/bớt đoạn văn tùy thích).
- `letter.typewriterSpeedMs`: Tốc độ gõ chữ (số càng nhỏ gõ càng nhanh).
- `celebration.subtitle`: Dòng chúc ngắn phía dưới chữ **Happy Birthday** ở Màn hình 3.

## 📸 2. Thay ảnh kỷ niệm thật

1. Chép ảnh thật của bạn (định dạng `.jpg`, `.jpeg`, `.png`, hoặc `.webp`, nên dùng ảnh vuông hoặc gần vuông dung lượng vừa phải) vào thư mục `assets/photos/`.
2. Mở `config.js`, tìm mảng `photos` và sửa `src`, `caption`, `date` tương ứng:

```js
photos: [
  {
    src: "assets/photos/anh-1.jpg",
    caption: "Chuyến đi đầu tiên của hai đứa",
    date: "12/05/2025",
  },
  // Thêm hoặc xóa bớt các ảnh khác tại đây...
];
```

> **Mẹo:** Bạn có thể xóa các file `photo-1.svg` … `photo-8.svg` sau khi đã thay bằng ảnh thật.

## 🎵 3. Thêm nhạc nền `assets/music.mp3`

- **Mặc định (chưa cần làm gì):** Web được tích hợp sẵn giai điệu hộp nhạc _"Happy Birthday"_ êm dịu bằng Web Audio API để khi mở hộp quà là có nhạc ngay và **không bao giờ báo lỗi console**.
- **Khi muốn dùng bài hát riêng:**
  1. Chép file nhạc vào đúng đường dẫn `assets/music.mp3`.
  2. Mở `config.js`, tìm mục `music` và đổi:
     ```js
     src: "assets/music.mp3",
     ```
  3. Lưu lại và tải lại trang.

## 👀 4. Xem thử trên máy tính

Cách đơn giản nhất: **mở trực tiếp file `index.html`** bằng Chrome / Edge / Safari (không cần server vẫn chạy đủ ảnh, chữ, hiệu ứng và nhạc).

Hoặc dùng tiện ích **Live Server** trong VS Code để tự động tải lại mỗi khi sửa `config.js`.

## 🚀 5. Đưa website lên mạng miễn phí

### Cách 1: Netlify Drop (nhanh nhất — khoảng 1 phút)

1. Truy cập [app.netlify.com/drop](https://app.netlify.com/drop).
2. Kéo thả toàn bộ thư mục `happy-birthday-website` vào trang.
3. Nhận ngay đường link HTTPS để gửi cho bạn gái!

### Cách 2: GitHub Pages

1. Tạo một repository mới trên GitHub và tải toàn bộ các file trong thư mục này lên.
2. Vào **Settings → Pages**.
3. Ở mục **Source**, chọn nhánh `main` và thư mục `/ (root)` → bấm **Save**.
4. Chờ vài chục giây, GitHub sẽ cấp link `https://<ten-cua-ban>.github.io/<ten-repo>/`.

### Cách 3: Vercel

1. Đưa dự án lên GitHub.
2. Đăng nhập [vercel.com](https://vercel.com), chọn **Add New → Project**, chọn repository vừa tạo.
3. Giữ nguyên cài đặt mặc định (Framework Preset: `Other`) và bấm **Deploy**.

Chúc hai bạn có một ngày sinh nhật thật ngọt ngào và đáng nhớ! 💖
