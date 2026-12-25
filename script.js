/* =========================================================
   VŨ KHÁNH — PORTFOLIO 2026 INTERACTIVE SCRIPT
   Animated Photo Reel, Lightbox, Bilingual VI/EN, Parallax,
   Twinkling Stardust Canvas, Custom Lens Cursor & Reveals
   ========================================================= */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- MASTER PORTFOLIO MEDIA CATALOG ---------- */
  const GALLERY_ITEMS = [
    // Portrait
    {
      id: "portrait-vk",
      src: "assets/images/portrait-vk.jpg",
      cat: "ABOUT",
      title_vi: "Vũ Khánh — Nhiếp ảnh gia & Thiết kế",
      title_en: "Vu Khanh — Photographer & Designer",
      desc_vi: "Chân dung lifestyle street-style tại Đà Nẵng.",
      desc_en: "Street-style lifestyle portrait in Da Nang."
    },
    // Dana Elite Packaging
    {
      id: "dana-pkg-forest",
      src: "assets/images/dana-pkg-forest.jpg",
      cat: "PACKAGING",
      title_vi: "Dana Elite · Bộ sưu tập Rừng Xanh (Tâm)",
      title_en: "Dana Elite · Forest Collection (Tam)",
      desc_vi: "Thiết kế bao bì trầm hương xanh rêu hòa quyện thiên nhiên nguyên bản.",
      desc_en: "Moss-green agarwood incense packaging immersed in lush forest ferns."
    },
    {
      id: "dana-pkg-dragon",
      src: "assets/images/dana-pkg-dragon.jpg",
      cat: "PACKAGING",
      title_vi: "Dana Elite · Phiên bản Cầu Rồng (Thuần)",
      title_en: "Dana Elite · Dragon Bridge Edition (Thuan)",
      desc_vi: "Tông cam ấm mang biểu tượng văn hóa Cầu Rồng Đà Nẵng.",
      desc_en: "Warm amber packaging framed by Da Nang's iconic Dragon Bridge."
    },
    {
      id: "dana-pkg-beach",
      src: "assets/images/dana-pkg-beach.jpg",
      cat: "PACKAGING",
      title_vi: "Dana Elite · Bộ sưu tập Biển Xanh (Tĩnh)",
      title_en: "Dana Elite · Coastal Blue Collection (Tinh)",
      desc_vi: "Bao bì Aloeswood sắc xanh biển khơi với họa tiết sóng vàng tinh tế.",
      desc_en: "Deep coastal blue aloeswood line adorned with golden wave geometry."
    },
    // KA Camera Store Branding
    {
      id: "ka-logo-grid",
      src: "assets/images/ka-logo-grid.jpg",
      cat: "BRANDING",
      title_vi: "KA Camera Store · Lưới tỉ lệ Logo",
      title_en: "KA Camera Store · Logo Construction Grid",
      desc_vi: "Hệ lưới chuẩn 24.5X × 26X với đường cong lấy cảm hứng từ cửa trập máy ảnh.",
      desc_en: "24.5X × 26X grid system featuring a shutter-blade curved leg."
    },
    {
      id: "ka-sign-cube",
      src: "assets/images/ka-sign-cube.jpg",
      cat: "BRANDING",
      title_vi: "KA Camera Store · Biển hiệu hộp 3D",
      title_en: "KA Camera Store · 3D Cube Signage",
      desc_vi: "Ứng dụng nhận diện thương hiệu trên mặt tiền kiến trúc bê tông.",
      desc_en: "Outdoor architectural cube signage mockup on textured stone facade."
    },
    {
      id: "ka-sign-brass",
      src: "assets/images/ka-sign-brass.jpg",
      cat: "BRANDING",
      title_vi: "KA Camera Store · Bảng treo viền đồng",
      title_en: "KA Camera Store · Hanging Brass Lightbox",
      desc_vi: "Bảng hiệu đèn hộp khung đồng sang trọng nhấn mạnh sắc cam thương hiệu.",
      desc_en: "Warm brass-framed illuminated shopfront hanging sign."
    },
    {
      id: "ka-stationery-flatlay",
      src: "assets/images/ka-stationery-flatlay.jpg",
      cat: "BRANDING",
      title_vi: "KA Camera Store · Bộ ấn phẩm nhận diện",
      title_en: "KA Camera Store · Stationery & Camera Flatlay",
      desc_vi: "Đồng bộ bao bì hộp, ly giấy, danh thiếp, sổ tay và thiết bị máy ảnh.",
      desc_en: "Cohesive black-and-orange brand touchpoints photographed with camera gear."
    },
    // Dana Elite Workshop
    {
      id: "dana-workshop-ritual",
      src: "assets/images/dana-workshop-ritual.jpg",
      cat: "WORKSHOP",
      title_vi: "Dana Elite · Nghi thức thưởng trầm",
      title_en: "Dana Elite · Brass Incense Ritual",
      desc_vi: "Khung hình cận cảnh đôi tay chế tác bột trầm bằng bộ dụng cụ đồng.",
      desc_en: "Macro study of hands shaping incense powder inside a brass burner."
    },
    {
      id: "dana-workshop-carving",
      src: "assets/images/dana-workshop-carving.jpg",
      cat: "WORKSHOP",
      title_vi: "Dana Elite · Nghệ nhân chế tác trầm",
      title_en: "Dana Elite · Artisan Wood Carving",
      desc_vi: "Ánh sáng tự nhiên tôn lên sự tập trung của người nghệ nhân tại xưởng.",
      desc_en: "Natural window light capturing artisan focus over carved agarwood pieces."
    },
    {
      id: "dana-workshop-table",
      src: "assets/images/dana-workshop-table.jpg",
      cat: "WORKSHOP",
      title_vi: "Dana Elite · Không gian Workshop",
      title_en: "Dana Elite · Interactive Workshop Session",
      desc_vi: "Buổi trò chuyện và trải nghiệm mùi hương trầm cùng khách tham dự.",
      desc_en: "Intimate wooden-table workshop introducing guests to raw agarwood."
    },
    // Dana Elite Products & Jewelry
    {
      id: "dana-prod-box-closed",
      src: "assets/images/dana-prod-box-closed.jpg",
      cat: "PRODUCT",
      title_vi: "Dana Elite · Hộp trầm gỗ khắc hoa văn",
      title_en: "Dana Elite · Carved Wooden Incense Box",
      desc_vi: "Bố cục phẳng tối giản tôn vân gỗ tự nhiên và logo khắc laser.",
      desc_en: "Clean overhead composition highlighting carved wood grain and engraved logo."
    },
    {
      id: "dana-prod-box-open",
      src: "assets/images/dana-prod-box-open.jpg",
      cat: "PRODUCT",
      title_vi: "Dana Elite · Chi tiết hộp & ống nhang",
      title_en: "Dana Elite · Open Box & Stick Detail",
      desc_vi: "Chụp cận chi tiết nắp trượt tinh xảo cùng bó nhang trầm không tăm.",
      desc_en: "Detail shot showing laser-cut filigree lid and pure incense sticks."
    },
    {
      id: "dana-jewelry-set",
      src: "assets/images/dana-jewelry-set.jpg",
      cat: "JEWELRY",
      title_vi: "Dana Elite · Chuỗi hạt & vòng tay trầm",
      title_en: "Dana Elite · Agarwood Necklace & Bracelet Set",
      desc_vi: "Sắc ấm ánh vàng hài hòa cùng chất liệu gỗ trầm cao cấp.",
      desc_en: "Warm studio lighting accentuating handcrafted agarwood jewelry."
    },
    {
      id: "dana-jewelry-blue",
      src: "assets/images/dana-jewelry-blue.jpg",
      cat: "JEWELRY",
      title_vi: "Dana Elite · Vòng trầm phối đá xanh",
      title_en: "Dana Elite · Agarwood & Blue Gemstone Necklace",
      desc_vi: "Mặt dây chạm sen tinh xảo kết hợp hài hòa giữa đá tự nhiên và trầm.",
      desc_en: "Carved lotus pendant paired with natural agarwood and soft blue stones."
    },
    // Duy Sport Badminton Tournament
    {
      id: "badminton-jump-smash",
      src: "assets/images/badminton-jump-smash.jpg",
      cat: "SPORTS",
      title_vi: "Duy Sport · Cú bật nhảy đập cầu",
      title_en: "Duy Sport · Signature Jump Smash",
      desc_vi: "Bắt trọn khoảnh khắc bùng nổ năng lượng giữa không trung tại giải đấu.",
      desc_en: "Freezing peak vertical airtime during the Duy Sport Badminton Tournament."
    },
    {
      id: "badminton-women-smash",
      src: "assets/images/badminton-women-smash.jpg",
      cat: "SPORTS",
      title_vi: "Duy Sport · Pha phông cầu tấn công",
      title_en: "Duy Sport · Overhead Attack Smash",
      desc_vi: "Thế đánh uyển chuyển, mạnh mẽ dưới sự theo dõi của huấn luyện viên.",
      desc_en: "Dynamic airborne strike under attentive coaching on court."
    },
    {
      id: "badminton-women-dig",
      src: "assets/images/badminton-women-dig.jpg",
      cat: "SPORTS",
      title_vi: "Duy Sport · Cú rướn cứu cầu sân xanh",
      title_en: "Duy Sport · Low Court Defensive Lunge",
      desc_vi: "Khoảnh khắc bám sân quyết liệt với tông màu xanh-đỏ tương phản.",
      desc_en: "Full-extension defensive dig contrasting against vibrant blue flooring."
    },
    {
      id: "badminton-lunge-front",
      src: "assets/images/badminton-lunge-front.jpg",
      cat: "SPORTS",
      title_vi: "Duy Sport · Pha phòng thủ tốc độ",
      title_en: "Duy Sport · Low Forward Reach",
      desc_vi: "Góc máy thấp nhấn mạnh sự tập trung cao độ trong từng đường cầu.",
      desc_en: "Low-angle action shot capturing razor-sharp focus and agility."
    },
    {
      id: "badminton-overhead-blur",
      src: "assets/images/badminton-overhead-blur.jpg",
      cat: "SPORTS",
      title_vi: "Duy Sport · Pha vung vợt cuối sân",
      title_en: "Duy Sport · Backcourt Drive Motion",
      desc_vi: "Hiệu ứng tiền cảnh mờ tạo chiều sâu điện ảnh cho ảnh thể thao.",
      desc_en: "Foreground blur depth framing an explosive backcourt return."
    },
    {
      id: "badminton-team-walk",
      src: "assets/images/badminton-team-walk.jpg",
      cat: "SPORTS",
      title_vi: "Duy Sport · Tinh thần đồng đội",
      title_en: "Duy Sport · Team Focus Between Rallies",
      desc_vi: "Khoảng nghỉ ngắn giữa hiệp đấu của các vận động viên đội tuyển.",
      desc_en: "Quiet mid-match camaraderie capturing jersey branding and focus."
    },
    {
      id: "badminton-ready-back",
      src: "assets/images/badminton-ready-back.jpg",
      cat: "SPORTS",
      title_vi: "Duy Sport · Tư thế sẵn sàng",
      title_en: "Duy Sport · Court Ready Stance",
      desc_vi: "Đợi giao cầu với bố cục cân đối hướng thẳng về lưới.",
      desc_en: "Balanced rear framing showcasing team uniform facing the net."
    },
    {
      id: "badminton-side-stance",
      src: "assets/images/badminton-side-stance.jpg",
      cat: "SPORTS",
      title_vi: "Duy Sport · Bước di chuyển chiến thuật",
      title_en: "Duy Sport · Side Court Footwork",
      desc_vi: "Theo sát từng nhịp di chuyển trên sân thi đấu.",
      desc_en: "Anticipatory movement tracking the shuttle trajectory."
    },
    {
      id: "badminton-serve-back",
      src: "assets/images/badminton-serve-back.jpg",
      cat: "SPORTS",
      title_vi: "Duy Sport · Nhịp phát cầu tập trung",
      title_en: "Duy Sport · Service Preparation",
      desc_vi: "Góc chụp hậu cảnh khán đài mang không khí giải đấu chân thực.",
      desc_en: "Atmospheric match-day service frame with packed spectators."
    },
    {
      id: "badminton-swing-rally",
      src: "assets/images/badminton-swing-rally.jpg",
      cat: "SPORTS",
      title_vi: "Duy Sport · Pha đôi công cận lưới",
      title_en: "Duy Sport · Fast Net Rally",
      desc_vi: "Tốc độ màn trập nhanh đóng băng từng chuyển động của quả cầu.",
      desc_en: "High shutter speed freezing rapid net play mid-rally."
    }
  ];

  const GALLERY_BY_ID = Object.fromEntries(GALLERY_ITEMS.map((item, idx) => [item.id, { ...item, index: idx }]));

  /* ---------- BILINGUAL DICTIONARY ---------- */
  const I18N = {
    vi: {
      nav_about: "Giới thiệu",
      nav_dana: "Dana Elite",
      nav_ka: "KA Store",
      nav_photo: "Nhiếp ảnh",
      nav_contact: "Liên hệ",
      nav_index: "02 · Mục lục",
      btn_reel: "Xem Reel",
      btn_reel_full: "▶ Phát toàn bộ ảnh động (Slideshow)",
      btn_reel_play: "▶ Phát Slideshow Portfolio",
      btn_back_top: "↑ Về đầu trang",
      scroll_explore: "Cuộn để khám phá",
      about_bio:
        "Một nhiếp ảnh gia & nhà thiết kế đam mê lưu giữ những khoảnh khắc chân thật nhất của cuộc sống. Tôi chuyên về nhiếp ảnh lifestyle & sản phẩm, kết hợp tư duy sáng tạo và nghệ thuật kể chuyện bằng hình ảnh. Mỗi khung hình đều là sự giao thoa giữa tính chân thực, thẩm mỹ và cảm xúc.",
      edu_school: "VietNam–Korea University of Information and Communication Technology",
      edu_major: "Chuyên ngành Thiết kế Mỹ thuật số (Digital Art)",
      idx_dana_sub: "Packaging • Bao bì Trầm Hương",
      idx_ka_sub: "Logo & Brand Identity",
      idx_dana_photo_sub: "Agarwood • Jewelry • Workshop",
      idx_badminton_sub: "Badminton Tournament",
      dana_about:
        "Dana Elite, được biết đến với thương hiệu <strong>Dana Trầm Hương</strong>, là doanh nghiệp hoạt động trong lĩnh vực sản xuất, chế biến và kinh doanh các sản phẩm từ trầm hương và thảo mộc tại Việt Nam.",
      pillar_tam_label: "Insight",
      pillar_thuan_label: "Insight",
      pillar_tinh_label: "Insight",
      pillar_tam_desc:
        "Dòng Rừng Xanh — Khởi nguồn từ tâm sáng, gắn kết cùng thiên nhiên nguyên bản và hương thảo mộc tĩnh tại.",
      pillar_thuan_desc:
        "Dòng Cầu Rồng Đà Nẵng — Tinh hoa trầm hương thuần khiết mang dấu ấn văn hóa và năng lượng ấm áp miền Trung.",
      pillar_tinh_desc:
        "Dòng Biển Xanh — Khoảng lặng bình yên bên bờ sóng, đưa hơi thở trầm dịu lan tỏa vào không gian sống.",
      pkg_forest_title: "Bộ sưu tập Rừng Xanh",
      pkg_dragon_title: "Phiên bản Cầu Rồng Đà Nẵng",
      pkg_beach_title: "Bộ sưu tập Biển Xanh (Aloeswood)",
      ka_about:
        "Từ tình yêu dành cho nhiếp ảnh và mong muốn lưu giữ những khoảnh khắc ấy, <strong>KA Camera Store</strong> được hình thành như một điểm chạm dành cho những tâm hồn yêu thích khám phá thế giới qua ống kính. <em>KA – Nơi đam mê bắt đầu, nơi khoảnh khắc được lưu giữ và những câu chuyện được kể bằng hình ảnh.</em>",
      btn_shutter_replay: "Phát hiệu ứng cửa trập K°",
      ka_branding_sub: "♦ &nbsp;Logo & Brand Identity – KA Camera Store&nbsp; ♦",
      ka_cap_grid: "Lưới tỉ lệ xây dựng Logo",
      ka_cap_cube: "Biển hiệu hộp 3D mặt tiền",
      ka_cap_brass: "Bảng treo đèn hộp viền đồng",
      ka_flatlay_cap: "Ấn phẩm nhận diện đồng bộ · Stationery Flatlay",
      flt_all: "Tất cả (17)",
      flt_products: "Trầm & Trang Sức (4)",
      flt_badminton: "Cầu Lông (10)",
      copied: "Đã sao chép: "
    },
    en: {
      nav_about: "About",
      nav_dana: "Dana Elite",
      nav_ka: "KA Store",
      nav_photo: "Photography",
      nav_contact: "Contact",
      nav_index: "02 · Content Index",
      btn_reel: "Play Reel",
      btn_reel_full: "▶ Play Full Animated Reel (Slideshow)",
      btn_reel_play: "▶ Play Portfolio Slideshow",
      btn_back_top: "↑ Back to Top",
      scroll_explore: "Scroll to explore",
      about_bio:
        "A passionate photographer & designer dedicated to capturing life’s most genuine moments. I specialize in lifestyle and product photography, blending creativity and storytelling to create images that resonate. Every shot I take reflects my commitment to authenticity, artistry, and emotion.",
      edu_school: "VietNam–Korea University of Information and Communication Technology",
      edu_major: "Major in Digital Art",
      idx_dana_sub: "Packaging Design",
      idx_ka_sub: "Logo & Brand Identity",
      idx_dana_photo_sub: "Agarwood • Jewelry • Workshop",
      idx_badminton_sub: "Badminton Tournament",
      dana_about:
        "Dana Elite, known under the brand <strong>Dana Trầm Hương</strong>, produces, crafts, and distributes authentic Vietnamese agarwood and herbal lifestyle products.",
      pillar_tam_label: "Insight",
      pillar_thuan_label: "Insight",
      pillar_tinh_label: "Insight",
      pillar_tam_desc:
        "Forest Green Edition — Grounded in pure intention, deeply connected to raw botanical heritage and calm living.",
      pillar_thuan_desc:
        "Dragon Bridge Edition — Pure Vietnamese agarwood celebrating Da Nang culture and warm radiant energy.",
      pillar_tinh_desc:
        "Coastal Blue Edition — Stillness beside ocean waves, carrying gentle incense warmth into everyday spaces.",
      pkg_forest_title: "Forest Green Collection",
      pkg_dragon_title: "Dragon Bridge Edition",
      pkg_beach_title: "Coastal Blue Collection (Aloeswood)",
      ka_about:
        "Born from a love for photography and preserving fleeting memories, <strong>KA Camera Store</strong> is a creative destination for souls exploring the world through a lens. <em>KA — Where passion begins, where moments are preserved, and stories are told through images.</em>",
      btn_shutter_replay: "Replay K° Shutter Animation",
      ka_branding_sub: "♦ &nbsp;Logo & Brand Identity – KA Camera Store&nbsp; ♦",
      ka_cap_grid: "Logo Construction Grid",
      ka_cap_cube: "3D Facade Cube Signage",
      ka_cap_brass: "Hanging Brass Lightbox Sign",
      ka_flatlay_cap: "Stationery & Camera Brand Flatlay",
      flt_all: "All (17)",
      flt_products: "Agarwood & Jewelry (4)",
      flt_badminton: "Badminton (10)",
      copied: "Copied: "
    }
  };

  let currentLang = "vi";

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key]) el.innerHTML = I18N[lang][key];
    });
    document.querySelectorAll(".lang-opt").forEach((opt) => {
      opt.classList.toggle("active", opt.dataset.lang === lang);
    });
    if (lightbox.classList.contains("open")) {
      updateLightboxCaption();
    }
  }

  /* ---------- PRELOADER ---------- */
  window.addEventListener("load", () => {
    setTimeout(() => {
      const pre = document.getElementById("preloader");
      if (pre) pre.classList.add("done");
    }, prefersReducedMotion ? 100 : 520);
  });

  /* ---------- GENERATE EXACT DANA ELITE 36-RAY SQUARE SUNBURST SVG ---------- */
  function buildSunburst() {
    const group = document.getElementById("sunburst-rays");
    if (!group) return;
    const ns = "http://www.w3.org/2000/svg";
    const total = 36;
    const cx = 160, cy = 160, halfBox = 148, rIn = 18;
    const hwIn = 3.1, hwOut = 1.25; // Tapered rays matching PDF Page 5
    for (let i = 0; i < total; i++) {
      const deg = 2.6 + i * (360 / total);
      const angle = (deg * Math.PI) / 180;
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      const px = -dy;
      const py = dx;
      const maxDim = Math.max(Math.abs(dx), Math.abs(dy));
      const rOut = halfBox / maxDim;

      const x1a = cx + dx * rIn + px * hwIn;
      const y1a = cy + dy * rIn + py * hwIn;
      const x1b = cx + dx * rIn - px * hwIn;
      const y1b = cy + dy * rIn - py * hwIn;
      const x2b = cx + dx * rOut - px * hwOut;
      const y2b = cy + dy * rOut - py * hwOut;
      const x2a = cx + dx * rOut + px * hwOut;
      const y2a = cy + dy * rOut + py * hwOut;

      const poly = document.createElementNS(ns, "polygon");
      poly.setAttribute(
        "points",
        `${x1a.toFixed(1)},${y1a.toFixed(1)} ${x1b.toFixed(1)},${y1b.toFixed(1)} ${x2b.toFixed(1)},${y2b.toFixed(1)} ${x2a.toFixed(1)},${y2a.toFixed(1)}`
      );
      poly.classList.add("sunburst-ray");
      poly.style.transitionDelay = `${(i % 9) * 35}ms`;
      group.appendChild(poly);
    }
  }
  buildSunburst();

  /* ---------- POPULATE KINETIC INFINITE PHOTO REEL ---------- */
  function buildKineticReel() {
    const row1Ids = [
      "dana-pkg-forest", "dana-workshop-ritual", "badminton-jump-smash",
      "ka-stationery-flatlay", "dana-prod-box-open", "dana-pkg-beach",
      "badminton-women-smash", "dana-jewelry-set"
    ];
    const row2Ids = [
      "dana-workshop-carving", "badminton-lunge-front", "ka-sign-cube",
      "dana-jewelry-blue", "dana-pkg-dragon", "badminton-women-dig",
      "dana-workshop-table", "ka-sign-brass", "badminton-overhead-blur"
    ];

    const populate = (elId, ids) => {
      const container = document.getElementById(elId);
      if (!container) return;
      // Duplicate list twice for seamless infinite CSS scroll
      const list = [...ids, ...ids];
      list.forEach((id) => {
        const item = GALLERY_BY_ID[id];
        if (!item) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "reel-thumb";
        btn.setAttribute("aria-label", item.title_vi);
        btn.dataset.lightboxId = id;
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.title_en;
        img.loading = "lazy";
        btn.appendChild(img);
        btn.addEventListener("click", () => openLightboxById(id));
        container.appendChild(btn);
      });
    };

    populate("reel-row-1", row1Ids);
    populate("reel-row-2", row2Ids);
  }
  buildKineticReel();

  /* ---------- AMBIENT TWINKLING STARDUST CANVAS ---------- */
  function initSparkleCanvas() {
    const canvas = document.getElementById("sparkle-canvas");
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    const stars = [];
    const STAR_COUNT = 26;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 2.2 + Math.random() * 8.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.018,
        driftY: (Math.random() - 0.5) * 0.14,
        driftX: (Math.random() - 0.5) * 0.08,
        isDiamond: Math.random() > 0.35
      });
    }

    function drawFourPointStar(x, y, size, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(255, 248, 240, ${alpha.toFixed(3)})`;
      ctx.shadowColor = "rgba(255, 224, 198, 0.9)";
      ctx.shadowBlur = size * 1.4;
      ctx.beginPath();
      const inner = size * 0.18;
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? size : inner;
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.phase += s.speed;
        s.x += s.driftX;
        s.y += s.driftY;
        if (s.x < -20) s.x = w + 20;
        if (s.x > w + 20) s.x = -20;
        if (s.y < -20) s.y = h + 20;
        if (s.y > h + 20) s.y = -20;
        const alpha = 0.22 + 0.68 * (0.5 + 0.5 * Math.sin(s.phase));
        if (s.isDiamond) {
          drawFourPointStar(s.x, s.y, s.r * (0.85 + 0.25 * Math.sin(s.phase)), alpha);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, Math.max(1, s.r * 0.2), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 242, 228, ${(alpha * 0.7).toFixed(3)})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  initSparkleCanvas();

  /* ---------- CUSTOM MAGNETIC LENS CURSOR ---------- */
  function initCustomCursor() {
    if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    let mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
      document.body.classList.add("cursor-active");
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-active");
    });

    function animate() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);

    document.addEventListener("mouseover", (e) => {
      const target = e.target;
      const isPhoto = target.closest(".lightbox-trigger, .reel-thumb");
      const isInteractive = target.closest("a, button, .pillar-item");
      document.body.classList.toggle("cursor-view", Boolean(isPhoto));
      document.body.classList.toggle("cursor-hover", Boolean(isInteractive && !isPhoto));
    });
  }
  initCustomCursor();

  /* ---------- INTERSECTION REVEAL & LOGO ANIMATIONS ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal-up, .reveal-right").forEach((el) => revealObserver.observe(el));

  // Trigger Dana Elite Sunburst bloom & KA Shutter snap when scrolled into view
  const sunburstEl = document.getElementById("dana-sunburst");
  const kaLogoEl = document.getElementById("ka-logo-svg");

  const logoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target === sunburstEl) entry.target.classList.add("bloom");
          if (entry.target === kaLogoEl) entry.target.classList.add("snapped");
        }
      });
    },
    { threshold: 0.35 }
  );
  if (sunburstEl) logoObserver.observe(sunburstEl);
  if (kaLogoEl) logoObserver.observe(kaLogoEl);

  // Replay KA Shutter button
  document.getElementById("replay-ka-btn")?.addEventListener("click", () => {
    if (!kaLogoEl) return;
    kaLogoEl.classList.remove("snapped");
    void kaLogoEl.offsetWidth; // trigger reflow
    setTimeout(() => kaLogoEl.classList.add("snapped"), 90);
  });

  /* ---------- SCROLL PROGRESS, STICKY HEADER, CHAPTER DOTS & PARALLAX ---------- */
  const progressBar = document.getElementById("scroll-progress-bar");
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const dotItems = Array.from(document.querySelectorAll(".dot-item"));
  const sections = Array.from(document.querySelectorAll("section[data-section]"));
  const parallaxNodes = Array.from(document.querySelectorAll("[data-parallax]"));

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
    if (header) header.classList.toggle("scrolled", scrollTop > 40);

    // Highlight active section
    let activeId = "hero";
    const pivot = scrollTop + window.innerHeight * 0.38;
    for (const sec of sections) {
      if (sec.offsetTop <= pivot) activeId = sec.dataset.section;
    }
    dotItems.forEach((d) => d.classList.toggle("active", d.dataset.target === activeId));
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${activeId}`));

    // Gentle scroll parallax
    if (!prefersReducedMotion) {
      const vh = window.innerHeight;
      parallaxNodes.forEach((node) => {
        const speed = parseFloat(node.dataset.parallax || "0");
        const rect = node.getBoundingClientRect();
        const centerDelta = (rect.top + rect.height / 2 - vh / 2) / vh;
        const y = centerDelta * speed;
        if (node.classList.contains("portrait-card")) {
          // Preserve tilt offset via CSS variable
          node.style.setProperty("--py", `${y.toFixed(1)}px`);
          if (node.classList.contains("portrait-back")) {
            node.style.transform = `translate(-38%, calc(-12% + ${y.toFixed(1)}px)) rotate(4.5deg) scale(0.86)`;
          } else {
            node.style.transform = `translate(26%, calc(10% + ${y.toFixed(1)}px)) rotate(-3deg)`;
          }
        } else {
          node.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        }
      });
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- SUBTLE 3D TILT ON ABOUT PORTRAITS ---------- */
  const portraitStage = document.getElementById("portrait-stage");
  if (portraitStage && !prefersReducedMotion) {
    portraitStage.addEventListener("mousemove", (e) => {
      const r = portraitStage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      const front = portraitStage.querySelector(".portrait-front");
      const back = portraitStage.querySelector(".portrait-back");
      if (front) {
        front.style.transform = `translate(calc(26% + ${nx * 14}px), calc(10% + ${ny * 12}px)) rotate(${(-3 + nx * 5).toFixed(2)}deg) rotateY(${(nx * 10).toFixed(2)}deg)`;
      }
      if (back) {
        back.style.transform = `translate(calc(-38% - ${nx * 12}px), calc(-12% - ${ny * 10}px)) rotate(${(4.5 - nx * 4).toFixed(2)}deg) scale(0.86)`;
      }
    });
    portraitStage.addEventListener("mouseleave", onScroll);
  }

  /* ---------- DANA ELITE INTERACTIVE PILLARS ---------- */
  const pillarBtns = Array.from(document.querySelectorAll(".pillar-item"));
  const pkgCards = Array.from(document.querySelectorAll("[data-pillar-card]"));
  let activePillar = 0;

  function setPillar(idx) {
    activePillar = ((idx % pillarBtns.length) + pillarBtns.length) % pillarBtns.length;
    pillarBtns.forEach((b, i) => {
      b.classList.toggle("active", i === activePillar);
      b.setAttribute("aria-selected", String(i === activePillar));
    });
    pkgCards.forEach((c) => {
      const match = Number(c.dataset.pillarCard) === activePillar;
      c.classList.toggle("active", match);
      c.classList.toggle("dimmed", !match);
    });
  }

  pillarBtns.forEach((btn, i) => {
    btn.addEventListener("click", () => setPillar(i));
  });
  document.getElementById("dana-next-btn")?.addEventListener("click", () => {
    setPillar(activePillar + 1);
  });

  /* ---------- PHOTOGRAPHY FILTER PILLS ---------- */
  const filterBtns = Array.from(document.querySelectorAll(".filter-pill"));
  const photoGroups = Array.from(document.querySelectorAll(".photo-group"));
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      photoGroups.forEach((grp) => {
        const show = filter === "all" || grp.dataset.group === filter;
        grp.classList.toggle("hidden-group", !show);
        if (show) {
          grp.querySelectorAll(".reveal-up").forEach((el) => el.classList.add("in-view"));
        }
      });
    });
  });

  /* ---------- MOBILE DRAWER ---------- */
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  function closeDrawer() {
    drawer?.classList.remove("open");
    drawer?.setAttribute("aria-hidden", "true");
    menuToggle?.setAttribute("aria-expanded", "false");
  }
  menuToggle?.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    drawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".drawer-link").forEach((a) => a.addEventListener("click", closeDrawer));

  /* ---------- COPY TO CLIPBOARD & TOAST ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.dataset.copy;
      if (!text) return;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast(`${I18N[currentLang].copied}${text}`),
          () => showToast(text)
        );
      } else {
        showToast(text);
      }
    });
  });

  /* ---------- LANGUAGE TOGGLE ---------- */
  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLanguage(currentLang === "vi" ? "en" : "vi");
  });

  /* ---------- CINEMA LIGHTBOX & AUTO-PLAY SLIDESHOW REEL ---------- */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCounter = document.getElementById("lb-counter");
  const lbCat = document.getElementById("lb-cat");
  const lbTitle = document.getElementById("lb-title");
  const lbDesc = document.getElementById("lb-desc");
  const lbThumbs = document.getElementById("lb-thumbs");
  const lbAutoBtn = document.getElementById("lb-autoplay");
  const lbPlayLabel = document.getElementById("lb-play-label");
  const lbTimerBar = document.getElementById("lb-timer-bar");

  let lbIndex = 0;
  let isPlaying = false;
  let slideTimer = null;
  let timerRaf = null;
  let slideStart = 0;
  const SLIDE_MS = 3800;

  // Build thumbnail strip once
  GALLERY_ITEMS.forEach((item, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "lb-thumb";
    b.setAttribute("aria-label", item.title_en);
    const im = document.createElement("img");
    im.src = item.src;
    im.alt = "";
    im.loading = "lazy";
    b.appendChild(im);
    b.addEventListener("click", () => {
      goToSlide(idx);
      if (isPlaying) restartTimer();
    });
    lbThumbs.appendChild(b);
  });

  function updateLightboxCaption() {
    const item = GALLERY_ITEMS[lbIndex];
    lbCounter.textContent = `${String(lbIndex + 1).padStart(2, "0")} / ${String(GALLERY_ITEMS.length).padStart(2, "0")}`;
    lbCat.textContent = item.cat;
    lbTitle.textContent = currentLang === "vi" ? item.title_vi : item.title_en;
    lbDesc.textContent = currentLang === "vi" ? item.desc_vi : item.desc_en;
  }

  function goToSlide(idx) {
    lbIndex = ((idx % GALLERY_ITEMS.length) + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[lbIndex];
    lbImg.classList.add("swap");
    setTimeout(() => {
      lbImg.src = item.src;
      lbImg.alt = item.title_en;
      lbImg.classList.remove("swap");
    }, 150);
    updateLightboxCaption();
    Array.from(lbThumbs.children).forEach((t, i) => {
      const act = i === lbIndex;
      t.classList.toggle("active", act);
      if (act) t.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
  }

  function tickTimer() {
    if (!isPlaying) return;
    const elapsed = performance.now() - slideStart;
    const pct = Math.min(100, (elapsed / SLIDE_MS) * 100);
    lbTimerBar.style.width = `${pct}%`;
    if (elapsed >= SLIDE_MS) {
      goToSlide(lbIndex + 1);
      slideStart = performance.now();
    }
    timerRaf = requestAnimationFrame(tickTimer);
  }

  function restartTimer() {
    cancelAnimationFrame(timerRaf);
    slideStart = performance.now();
    lbTimerBar.style.width = "0%";
    timerRaf = requestAnimationFrame(tickTimer);
  }

  function setAutoPlay(on) {
    isPlaying = on;
    lbAutoBtn.classList.toggle("playing", on);
    lbPlayLabel.textContent = on ? "Pause" : "Auto Play";
    clearTimeout(slideTimer);
    cancelAnimationFrame(timerRaf);
    if (on) {
      restartTimer();
    } else {
      lbTimerBar.style.width = "0%";
    }
  }

  function openLightboxById(id, autoPlay = false) {
    const entry = GALLERY_BY_ID[id];
    const startIdx = entry ? entry.index : 0;
    closeDrawer();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lbImg.src = GALLERY_ITEMS[startIdx].src;
    goToSlide(startIdx);
    setAutoPlay(autoPlay);
  }

  function closeLightbox() {
    setAutoPlay(false);
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".lightbox-trigger").forEach((el) => {
    el.addEventListener("click", () => {
      const id = el.dataset.lightboxId;
      if (id) openLightboxById(id, false);
    });
  });

  document.querySelectorAll(".reel-trigger").forEach((btn) => {
    btn.addEventListener("click", () => openLightboxById("dana-pkg-forest", true));
  });

  document.getElementById("lb-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lb-prev")?.addEventListener("click", () => {
    goToSlide(lbIndex - 1);
    if (isPlaying) restartTimer();
  });
  document.getElementById("lb-next")?.addEventListener("click", () => {
    goToSlide(lbIndex + 1);
    if (isPlaying) restartTimer();
  });
  lbAutoBtn?.addEventListener("click", () => setAutoPlay(!isPlaying));
  lightbox.querySelector(".lightbox-backdrop")?.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") {
      goToSlide(lbIndex + 1);
      if (isPlaying) restartTimer();
    } else if (e.key === "ArrowLeft") {
      goToSlide(lbIndex - 1);
      if (isPlaying) restartTimer();
    } else if (e.key === " ") {
      e.preventDefault();
      setAutoPlay(!isPlaying);
    }
  });

  // Touch swipe in Lightbox
  let touchStartX = 0;
  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 48) {
      goToSlide(lbIndex + (dx < 0 ? 1 : -1));
      if (isPlaying) restartTimer();
    }
  }, { passive: true });
})();
