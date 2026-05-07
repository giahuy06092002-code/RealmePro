gsap.registerPlugin(ScrollTrigger);
 
/* ============================================================
   HELPER: Tạo ScrollTrigger animation nhanh
   ============================================================ */
function fadeUp(selector, options = {}) {
  const defaults = {
    opacity: 0,
    y: 60,
    duration: 0.9,
    ease: "power3.out",
    stagger: options.stagger || 0,
  };
  return gsap.from(selector, {
    ...defaults,
    ...options,
    scrollTrigger: {
      trigger: options.trigger || selector,
      start: "top 85%",
      toggleActions: "play none none none",
      ...(options.scrollTrigger || {}),
    },
  });
}
 
function fadeLeft(selector, options = {}) {
  return gsap.from(selector, {
    opacity: 0,
    x: -80,
    duration: 0.9,
    ease: "power3.out",
    ...options,
    scrollTrigger: {
      trigger: options.trigger || selector,
      start: "top 85%",
      toggleActions: "play none none none",
      ...(options.scrollTrigger || {}),
    },
  });
}
 
function fadeRight(selector, options = {}) {
  return gsap.from(selector, {
    opacity: 0,
    x: 80,
    duration: 0.9,
    ease: "power3.out",
    ...options,
    scrollTrigger: {
      trigger: options.trigger || selector,
      start: "top 85%",
      toggleActions: "play none none none",
      ...(options.scrollTrigger || {}),
    },
  });
}
 
/* ============================================================
   1. BANNER — Hero entrance (không cần scroll)
   ============================================================ */
(function animateBanner() {
  const tl = gsap.timeline({ delay: 0.2 });
 
  // Logo + slogan fade down từ trên xuống
  tl.from(".realme-logo", {
    opacity: 0,
    y: -40,
    duration: 0.8,
    ease: "power3.out",
  })
    .from(
      ".main-slogan",
      {
        opacity: 0,
        y: -20,
        duration: 0.7,
        ease: "power2.out",
      },
      "-=0.4"
    )
    // Tai nghe bay từ phải vào
    .from(
      ".banner-visual img",
      {
        opacity: 0,
        x: 120,
        scale: 0.9,
        duration: 1.1,
        ease: "power3.out",
      },
      "-=0.6"
    )
    // Overlay fade in nhẹ
    .from(
      ".banner-overlay",
      {
        opacity: 0,
        duration: 1,
      },
      0
    );
})();
 
/* ============================================================
   2. FEATURE GRID — Các ô feature xuất hiện lần lượt
   ============================================================ */
(function animateFeatureGrid() {
  // Lấy tất cả feature items theo thứ tự DOM
  const items = gsap.utils.toArray(".feature-item");
 
  items.forEach((item, i) => {
  gsap.from(item, {
  opacity: 0,
  scale: 0.88,
  duration: 0.75,
  ease: "back.out(1.4)",
  clearProps: "scale", 
  scrollTrigger: {
    trigger: item,
    start: "top 90%",
    toggleActions: "play none none none",
  },
  delay: (i % 4) * 0.08,
});
    // Zoom nhẹ ảnh nền khi scroll vào
    gsap.from(item.querySelector("img"), {
      scale: 1.15,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 90%",
        toggleActions: "play none none none",
      },
    });
  });
})();
 
/* ============================================================
   3. NOISE STORY — Chống ồn 35dB
   ============================================================ */
(function animateNoiseStory() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-noise",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });
 
  tl.from(".noise-content h2", { opacity: 0, y: 50, duration: 0.8, ease: "power3.out" })
    .from(".noise-content h3", { opacity: 0, y: 40, duration: 0.7, ease: "power3.out" }, "-=0.4")
    .from(".noise-content p", { opacity: 0, y: 30, duration: 0.7, ease: "power2.out" }, "-=0.4")
    .from(
      ".noise-bg img",
      {
        opacity: 0,
        scale: 1.08,
        duration: 1.4,
        ease: "power2.out",
      },
      0 // đồng thời với h2
    )
    .from(
      ".noise-note",
      { opacity: 0, y: 20, duration: 0.6, ease: "power2.out" },
      "-=0.3"
    );
})();
 
/* ============================================================
   4. TRANSPARENCY STORY — Chế độ transparency
   ============================================================ */
(function animateTransparency() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-transparency",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });
 
  tl.from(".transparency-content h2", { opacity: 0, x: -60, duration: 0.8, ease: "power3.out" })
    .from(".transparency-content h3", { opacity: 0, x: -50, duration: 0.7, ease: "power3.out" }, "-=0.45")
    .from(".transparency-content p", { opacity: 0, x: -40, duration: 0.7, ease: "power2.out" }, "-=0.4")
    .from(
      ".transparency-bg img",
      { opacity: 0, x: 80, scale: 1.05, duration: 1.2, ease: "power2.out" },
      0
    );
})();
 
/* ============================================================
   5. CHIP STORY — Chip realme S1
   ============================================================ */
(function animateChip() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-chip",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });
 
  tl.from(".chip-content h2", { opacity: 0, y: 50, duration: 0.8, ease: "power3.out" })
    .from(".chip-content h3", { opacity: 0, y: 40, duration: 0.7, ease: "power3.out" }, "-=0.4")
    .from(".chip-content p", { opacity: 0, y: 30, duration: 0.7, ease: "power2.out" }, "-=0.4")
    .from(
      ".chip-bg img",
      { opacity: 0, scale: 0.95, duration: 1.4, ease: "power2.out" },
      0
    );
})();
 
/* ============================================================
   6. ANC STORY — Chống ồn micro kép
   ============================================================ */
(function animateANC() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-anc",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });
 
  tl.from(".anc-content h2", { opacity: 0, y: 50, duration: 0.8, ease: "power3.out" })
    .from(".anc-content h3", { opacity: 0, y: 40, duration: 0.7, ease: "power3.out" }, "-=0.4")
    .from(".anc-content p", { opacity: 0, y: 30, duration: 0.7, ease: "power2.out" }, "-=0.4")
    .from(
      ".anc-bg img",
      { opacity: 0, scale: 1.06, duration: 1.3, ease: "power2.out" },
      0
    );
})();
 
/* ============================================================
   /* ============================================================
   7. BATTERY SECTION — Pin & sạc nhanh (Đã bỏ counter)
   ============================================================ */
(function animateBattery() {
  // 1. Animation cho các tiêu đề (Title, Subtitle, Description)
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-battery",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });

  tl.from(".battery-title", { 
    opacity: 0, 
    y: 60, 
    duration: 0.8, 
    ease: "power3.out" 
  })
    .from(".battery-subtitle", { 
      opacity: 0, 
      y: 50, 
      duration: 0.7, 
      ease: "power3.out" 
    }, "-=0.4")
    .from(".battery-desc", { 
      opacity: 0, 
      y: 40, 
      duration: 0.7, 
      ease: "power2.out" 
    }, "-=0.4");

  
  // Loại bỏ hoàn toàn logic đếm số, chỉ dùng hiệu ứng hiện lên lần lượt
  gsap.from(".battery-item", {
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.15, // Các item hiện cách nhau 0.15 giây
    ease: "back.out(1.4)", // Hiệu ứng nảy nhẹ đặc trưng của realme
    scrollTrigger: {
      trigger: ".battery-features",
      start: "top 88%",
      toggleActions: "play none none none",
    },
  });
})();
 
/* ============================================================
   8. BLUETOOTH STORY — Hiệu ứng sóng và xoay
   ============================================================ */
(function animateBluetooth() {
  // Chữ fade từ trái
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-bluetooth",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });
 
  tl.from(".bluetooth-content h2", { opacity: 0, x: -60, duration: 0.8, ease: "power3.out" })
    .from(".bluetooth-content h3", { opacity: 0, x: -50, duration: 0.7, ease: "power3.out" }, "-=0.4")
    .from(".bluetooth-content p", { opacity: 0, x: -40, duration: 0.7, ease: "power2.out" }, "-=0.4");
 
  // Cụm tai nghe zoom in
  gsap.from(".bluetooth-bg", {
    opacity: 0,
    scale: 0.7,
    duration: 1.2,
    ease: "back.out(1.3)",
    scrollTrigger: {
      trigger: "#section-bluetooth",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });
 
  // Tai nghe nổi lên sau khi zoom
  gsap.from(".earbuds-container img", {
    opacity: 0,
    y: 40,
    duration: 0.9,
    delay: 0.4,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#section-bluetooth",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });
})();
 
/* ============================================================
   9. LOW LATENCY STORY — Độ trễ 94ms
   ============================================================ */
(function animateLowLatency() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-latency",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });

  // Chữ bay từ trái qua
  tl.from(".low-latency-content h2", { opacity: 0, x: -70, duration: 0.8, ease: "power3.out" })
    .from(".low-latency-content h3", { opacity: 0, x: -55, duration: 0.7, ease: "power3.out" }, "-=0.4")
    .from(".low-latency-content p", { opacity: 0, x: -40, duration: 0.7, ease: "power2.out" }, "-=0.4")
    .from(
      ".low-latency-bg img",
      { 
        opacity: 0, 
        x: 100, 
        scale: 1.1, 
        duration: 1.3, 
        ease: "power2.out",
        clearProps: "transform" // 🔥 Xóa sạch x và scale sau khi hiện ra để không lỗi Parallax
      },
      0
    );

  // Parallax: Chỉ nên chạy khi ảnh đã hiện ra xong hoặc dùng một element bọc ngoài
  gsap.to(".low-latency-bg img", {
    y: 50, // Dùng số pixel cụ thể thay vì yPercent để dễ kiểm soát
    ease: "none",
    scrollTrigger: {
      trigger: "#section-latency",
      start: "top bottom",
      end: "bottom top",
      scrub: 1.5,
    },
  });
})();
 
/* ============================================================
   10. TRANSMIT STORY — Truyền hai kênh
   ============================================================ */
(function animateTransmit() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-transmit",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });
 
  tl.from(".transmit-content h2", { opacity: 0, x: 70, duration: 0.8, ease: "power3.out" })
    .from(".transmit-content h3", { opacity: 0, x: 55, duration: 0.7, ease: "power3.out" }, "-=0.4")
    .from(".transmit-content p", { opacity: 0, x: 40, duration: 0.7, ease: "power2.out" }, "-=0.4")
    .from(
      ".transmit-bg img",
      { opacity: 0, x: -100, duration: 1.2, ease: "power2.out" },
      0
    );
})();
 
/* ============================================================
   11. BASS BOOST STORY — Driver 10mm (Đã sửa lỗi nghiêng ảnh)
   ============================================================ */
(function animateBass() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-bass",
      start: "top 78%",
      toggleActions: "play none none none",
    },
  });

  tl.from(".bass-boost-content h2", { opacity: 0, y: 50, duration: 0.8, ease: "power3.out" })
    .from(".bass-boost-content h3", { opacity: 0, y: 40, duration: 0.7, ease: "power3.out" }, "-=0.4")
    .from(".bass-boost-content p", { opacity: 0, y: 30, duration: 0.7, ease: "power2.out" }, "-=0.4")
    // Ảnh driver hiện ra và tự dọn dẹp thuộc tính để không bị nghiêng/lỗi hover
    .from(
      ".bass-boost-bg img",
      { 
        opacity: 0, 
        rotation: -8, 
        scale: 0.9, 
        duration: 1.3, 
        ease: "back.out(1.2)",
        clearProps: "all" // QUAN TRỌNG: Xóa bỏ rotation và scale sau khi diễn xong
      },
      "-=0.6"
    );
})();
 
/* ============================================================
   12. BASS ENHANCEMENT — Biểu đồ AAC
   ============================================================ */
(function animateBassEnhancement() {
  // Biểu đồ "vẽ" từ trái sang
  gsap.from(".Bass-enhancement-bg img", {
    opacity: 0,
    scaleX: 0,
    transformOrigin: "left center",
    duration: 1.4,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#section-bass-enhance",
      start: "top 78%",
      toggleActions: "play none none none",
    },
  });
 
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-bass-enhance",
      start: "top 78%",
      toggleActions: "play none none none",
    },
  });
 
  tl.from(".Bass-enhancement-content h2", { opacity: 0, y: 50, duration: 0.8, ease: "power3.out", delay: 0.4 })
    .from(".Bass-enhancement-content h3", { opacity: 0, y: 40, duration: 0.7, ease: "power3.out" }, "-=0.4")
    .from(".Bass-enhancement-content p", { opacity: 0, y: 30, duration: 0.6, ease: "power2.out" }, "-=0.4");
})();
 
/* ============================================================
   13. DESIGN STORY — Hộp sạc & slogan chạy
   ============================================================ */
(function animateDesign() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-design",
      start: "top 78%",
      toggleActions: "play none none none",
    },
  });
 
  tl.from(".design-content h2", { opacity: 0, y: 50, duration: 0.8, ease: "power3.out" })
    .from(".design-content h3", { opacity: 0, y: 40, duration: 0.7, ease: "power3.out" }, "-=0.4")
    .from(".design-content p", { opacity: 0, y: 30, duration: 0.7, ease: "power2.out" }, "-=0.4")
    // Hộp sạc drop xuống
    .from(
      ".design-bg img",
      { opacity: 0, y: -80, duration: 1.1, ease: "bounce.out" },
      "-=0.5"
    )
    // Bóng mờ dần
    .from(".case-shadow", { opacity: 0, duration: 0.6, ease: "power2.out" }, "-=0.3")
    // Slogan chữ chạy từ 2 bên
    .from(".slogan-1", { opacity: 0, x: -100, duration: 0.9, ease: "power3.out" }, "-=0.4")
    .from(".slogan-2", { opacity: 0, x: 100, duration: 0.9, ease: "power3.out" }, "-=0.8");
})();
 
/* ============================================================
   14. WEIGHT STORY — Nhẹ 5g
   ============================================================ */
(function animateWeight() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-weight",
      start: "top 78%",
      toggleActions: "play none none none",
    },
  });
 
  tl.from(".internet-content h2", { opacity: 0, x: -60, duration: 0.8, ease: "power3.out" })
    .from(".internet-content h3", { opacity: 0, x: -50, duration: 0.7, ease: "power3.out" }, "-=0.4")
    .from(".internet-content p", { opacity: 0, x: -40, duration: 0.7, ease: "power2.out" }, "-=0.4")
    // Tai nghe lơ lửng vào từ phải
    .from(
      ".internet-bg img",
      {
        opacity: 0,
        x: 80,
        y: -30,
        duration: 1.2,
        ease: "power2.out",
      },
      "-=0.6"
    )
    .from(
      ".internet-bg .img-caption",
      { opacity: 0, y: 20, duration: 0.6, ease: "power2.out" },
      "-=0.2"
    );
})();
 
/* ============================================================
   15. FAST PAIRING — Mở nắp tự động kết nối
   ============================================================ */
(function animateFastPairing() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-fastpair",
      start: "top 78%",
      toggleActions: "play none none none",
    },
  });
 
  tl.from(".fast-pairing-content h3", { opacity: 0, x: -70, duration: 0.9, ease: "power3.out" })
    .from(".fast-pairing-content p", { opacity: 0, x: -50, duration: 0.7, ease: "power2.out" }, "-=0.4")
    // Điện thoại trượt vào từ phải
    .from(
      ".fast-pairing-phone",
      { opacity: 0, x: 100, duration: 1, ease: "power3.out" },
      "-=0.5"
    )
    // Tai nghe trượt vào từ trái
    .from(
      ".fast-pairing-earbuds",
      { opacity: 0, x: -100, duration: 1, ease: "power3.out" },
      "-=0.8"
    )
    // Bóng phản chiếu
    .from(
      ".reflect-img",
      { opacity: 0, duration: 0.8, ease: "power2.out" },
      "-=0.4"
    );
})();
 
/* ============================================================
   16. SMART SENSOR — Cảm ứng thông minh khi đeo
   ============================================================ */
(function animateSmartSensor() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-sensor",
      start: "top 78%",
      toggleActions: "play none none none",
    },
  });
 
  // Ảnh slide từ trái
  tl.from(".smart-sensor-banner", {
    opacity: 0,
    x: -80,
    duration: 1,
    ease: "power3.out",
  })
    .from(".smart-sensor-content h2", { opacity: 0, y: 40, duration: 0.8, ease: "power3.out" }, "-=0.5")
    .from(".smart-sensor-content p", { opacity: 0, y: 30, duration: 0.7, ease: "power2.out" }, "-=0.4");
 
  // Khối nền xám scale vào
  gsap.from(".smart-bg", {
    scaleX: 0,
    transformOrigin: "right center",
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#section-sensor",
      start: "top 78%",
      toggleActions: "play none none none",
    },
  });
})();
 
/* ============================================================
   17. SMART ASSISTANT — Điều khiển cảm ứng & Google Assistant
   ============================================================ */
(function animateSmartAssistant() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-assistant",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });
 
  tl.from(".smart-assistant-bg img", {
    opacity: 0,
    scale: 1.12,
    duration: 1.6,
    ease: "power2.out",
  })
    .from(
      ".smart-assistant-content .content-box h2",
      { opacity: 0, x: -60, duration: 0.9, ease: "power3.out" },
      "-=1"
    )
    .from(
      ".smart-assistant-content .content-box p",
      { opacity: 0, x: -50, duration: 0.7, ease: "power2.out" },
      "-=0.5"
    )
    .from(
      ".content-link-image",
      { opacity: 0, y: 30, duration: 0.7, ease: "back.out(1.5)" },
      "-=0.4"
    );
})();
 
/* ============================================================
  /* ============================================================
   18. WATER RESISTANCE — Kháng nước IPX4 (Đã bỏ counter)
   ============================================================ */
(function animateWaterResistance() {
  // 1. Animation cho tiêu đề và nội dung chữ
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#section-water",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });

  tl.from(".water-resistance-content .content-box h2", {
    opacity: 0,
    y: 60,
    duration: 0.9,
    ease: "power3.out",
  })
    .from(
      ".water-resistance-content .content-box p",
      { opacity: 0, y: 40, duration: 0.7, ease: "power2.out" },
      "-=0.4"
    );

  // 2. Ảnh tai nghe rớt xuống nhẹ nhàng
  gsap.from(".water-resistance-bg img", {
    opacity: 0,
    y: -60,
    duration: 1.4,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#section-water",
      start: "top 75%",
      toggleActions: "play none none none",
    },
  });

  // 3. Các thông số kỹ thuật (Durability Items) xuất hiện lần lượt (stagger)
  // Không còn chạy số, chỉ hiện lên bình thường
  gsap.from(".durability-item", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.15, // Mỗi cái hiện cách nhau 0.15s
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".durability-list",
      start: "top 88%",
      toggleActions: "play none none none",
    },
  });
})();
 
/* ============================================================
   19. REALME LINK — App & QR
   ============================================================ */
(function animateRealmeLink() {
  // 1. Reset/Set vị trí chuẩn trước khi chạy để tránh nhảy layout
  gsap.set(".realme-link-bg img", { 
    xPercent: -50, 
    yPercent: -50,
    left: "50%",
    top: "60%" // Khớp với CSS ban đầu của bạn
  });

  // 2. Animation cho điện thoại
  gsap.from(".realme-link-bg img", {
    opacity: 0,
    y: 100, // Trôi lên 100px so với vị trí gốc
    duration: 1.3,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".realme-link-bg", // Đổi trigger về đúng container chứa ảnh
      start: "top 80%",
      toggleActions: "play none none none",
    },
  });

  // 3. Timeline cho nội dung
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".realme-link-content",
      start: "top 85%",
      toggleActions: "play none none none",
    },
  });

  tl.from(".realme-link-content h2", { 
    opacity: 0, 
    x: -60, 
    duration: 0.9, 
    ease: "power3.out" 
  })
    .from(".realme-link-content p", { 
      opacity: 0, 
      x: -50, 
      duration: 0.7, 
      ease: "power2.out" 
    }, "-=0.4")
    .from(".app-detail-box", { 
      opacity: 0, 
      y: 30, 
      duration: 0.8, 
      ease: "back.out(1.4)" 
    }, "-=0.3");
})();
 
/* ============================================================
   20. SPECS SECTION — Thông số kỹ thuật
   ============================================================ */
(function animateSpecs() {
  gsap.from(".specs-title", {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#section-specs",
      start: "top 82%",
      toggleActions: "play none none none",
    },
  });
 
  // Card trắng slide lên
  gsap.from(".specs-container", {
    opacity: 0,
    y: 80,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".specs-container",
      start: "top 85%",
      toggleActions: "play none none none",
    },
  });
 
  // Từng dòng thông số xuất hiện stagger
  gsap.utils.toArray(".specs-item").forEach((item, i) => {
    gsap.from(item, {
      opacity: 0,
      y: 20,
      duration: 0.55,
      delay: i * 0.07,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".specs-grid",
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  });
 
  // Lưu ý fade in
  gsap.from(".specs-disclaimer", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".specs-disclaimer",
      start: "top 90%",
      toggleActions: "play none none none",
    },
  });
})();
 
/* ============================================================
   21. PARALLAX SCROLL CHUNG — Ảnh nền dịch chuyển nhẹ khi scroll
   ============================================================ */
(function parallaxBgs() {
  const parallaxSections = [
    { bg: ".noise-bg img", section: "#section-noise" },
    { bg: ".anc-bg img", section: "#section-anc" },
    { bg: ".transmit-bg img", section: "#section-transmit" },
    { bg: ".chip-bg img", section: "#section-chip" },
    { bg: ".smart-assistant-bg img", section: "#section-assistant" },
  ];
 
  parallaxSections.forEach(({ bg, section }) => {
    if (document.querySelector(bg)) {
      gsap.to(bg, {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
    }
  });
})();
 
/* ============================================================
   22. SMOOTH REFRESH — Đảm bảo ScrollTrigger tính lại khi resize
   ============================================================ */
window.addEventListener("resize", () => {
  ScrollTrigger.refresh();
});
 
console.log(
  "%c🎧 Realme Buds Air Pro — GSAP Animations Loaded",
  "background:#f5a623;color:#000;font-weight:bold;padding:4px 8px;border-radius:4px;"
);
