/**
 * ============================================================
 *  CẤU HÌNH CÁ NHÂN HÓA - WEBSITE CHÚC MỪNG SINH NHẬT
 *  Bạn chỉ cần chỉnh sửa các giá trị bên dưới rồi lưu lại!
 * ============================================================
 */
window.BIRTHDAY_CONFIG = {
  // 1. Tên / Biệt danh bạn gái
  recipientName: "Lan Oanh",

  // 2. Ngày sinh nhật (hiển thị trên nhãn nhỏ của 3 màn hình)
  birthdayDate: "22/12",

  // 3. Tiêu đề tab trình duyệt
  pageTitle: "Chúc Mừng Sinh Nhật Em ✨",

  // 4. Dòng chữ gợi ý dưới hộp quà (Màn hình 1)
  //    {name} sẽ tự động thay bằng recipientName ở trên
  giftHint: "Có một món quà bí mật cho bà chã nè — chạm để mở",

  // 5. Nội dung tấm thiệp lời chúc (Màn hình 2)
  letter: {
    greeting: "Gửi bà chã Lan Oanh,",
    paragraphs: [
      "Chúc mừng sinh nhật yêu dấu đáng yêu của anh. Anh chúc em tuổi mới luôn luôn vui vẻ, khỏe mạnh và hạnh phúc bên gia đình.",
      "Chúc em sự nghiệp sẽ ngày càng phát triển và thành công. Anh cũng biết thời gian qua em có suy nghĩ nhiều về công việc của mình. Nhưng em đừng lo, dù em chọn công việc như nào, thì anh vẫn luôn bên cạnh và hỗ trợ em (nếu có thể).",
      "Anh chúc em tìm được công việc yêu thích (và lương cao) của mình. Dù thế nào đi nữa, anh chỉ mong em luôn luôn bình an, dồi dào sức khỏe và hạnh phúc trong cuộc sống. Anh yêu em nhiều ❤️",
    ],
    signOff: "Người yêu em",
    senderName: "Khoa khấu khỉnh",
    nextButtonText: "Mở điều bất ngờ tiếp theo ✨",
    skipButtonText: "Hiện toàn bộ",
    // Tốc độ hiệu ứng gõ chữ (ms mỗi ký tự; số càng nhỏ gõ càng nhanh)
    typewriterSpeedMs: 28,
  },

  // 6. Nội dung màn hình Chúc Mừng Sinh Nhật & Mưa ảnh (Màn hình 3)
  celebration: {
    headlinePrefix: "Happy Birthday Bà Chã Hơm",
    subtitle: "Chúc em mỗi ngày thức dậy đều hạnh phúc!",
    photoHint: "Em chạm vào ảnh để xem rõ hơn nha ✨",
  },

  // 7. Nhạc nền
  music: {
    enabled: true,
    // Để trống "" nếu chưa có file mp3: web sẽ tự phát giai điệu hộp nhạc
    // "Happy Birthday" êm dịu (không bao giờ báo lỗi 404 trên console).
    // Khi đã chép bài hát vào assets/music.mp3, hãy đổi thành: "assets/music.mp3"
    src: "",
    // Tự chuyển sang giai điệu hộp nhạc nếu src trống hoặc không tải được file mp3
    useMusicBoxFallback: true,
    // Âm lượng từ 0.0 đến 1.0
    volume: 0.65,
  },

  // 8. Danh sách ảnh kỷ niệm (hiển thị dạng mưa ảnh Polaroid ở Màn hình 3)
  photos: [
    { src: "assets/photos/photo-1.jpg" },
    { src: "assets/photos/photo-2.jpg" },
    { src: "assets/photos/photo-3.jpg" },
    { src: "assets/photos/photo-4.jpg" },
    { src: "assets/photos/photo-5.jpg" },
    { src: "assets/photos/photo-6.jpg" },
    { src: "assets/photos/photo-7.jpg" },
    { src: "assets/photos/photo-8.jpg" },
    { src: "assets/photos/photo-9.jpg" },
    { src: "assets/photos/photo-10.jpg" },
    { src: "assets/photos/photo-11.jpg" },
    { src: "assets/photos/photo-12.jpg" },
    { src: "assets/photos/photo-13.jpg" },
    { src: "assets/photos/photo-14.jpg" },
    { src: "assets/photos/photo-15.jpg" },
    { src: "assets/photos/photo-16.jpg" },
    { src: "assets/photos/photo-17.jpg" },
    { src: "assets/photos/photo-18.jpg" },
    { src: "assets/photos/photo-19.jpg" },
  ],
};
