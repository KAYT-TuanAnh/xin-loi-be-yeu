"use strict";

/* ============================================================================
   1. BẢNG CẤU HÌNH NHANH (CONFIG)
   Bạn chỉ cần chỉnh sửa mọi nội dung ở đây trong 30 giây là xong!
   ============================================================================ */
const CONFIG = {
  // Tên xưng hô
  myName: "Abe",
  loverName: "bé",

  // Tiêu đề tab trình duyệt
  pageTitle: "Gửi bé yêu 🥺",

  // Nội dung màn hình mở đầu (xin lỗi)
  intro: {
    badge: "💌 Thư xin lỗi từ abe iu",
    title: "Gửi bé yêu đang dỗi Abe 🥺",
    message:
      "Abe sai rồi, đầu óc bị lập trình sẵn Dyadia = bé nên tay nhanh hơn não thả tim nhầm mất tiêu... Abe xin lỗi bé nhiều lắm. Bé tha lỗi cho Abe nha?",
    yesText: "Tha lỗi cho Abe ❤️",
    noText: "Còn lâu nha 😤",
    tinyNote: "Thoát trang là hệ thống tự tính tha lỗi cho Abe đó nha 🤭",
    initialMoodTag: "Đang chờ bé iu...",
  },

  // Danh sách câu năn nỉ của nút Từ chối (tăng dần độ dễ thương sau mỗi lần chạm)
  noButtonMessages: [
    "Hong tha thứ cho abe",
    "Từ nay Abe nhìn kỹ tên 10 lần mới thả tim",
    "Đền bé 1000 tim luôn á ❤️",
    "Tại bình thường Dyadia toàn là bé cầm mà 😭",
    "Bé nỡ lòng nào bấm nút này hoài vậy 🥺",
    "Abe bao trà sữa cho ebe nha 🧋",
    "Abe bao bánh bạch tuộc cho ebe nha 🧋",
    "Bấm nút bên kia đi màaaa 💘",
    "Năn nỉ ó, Abe thương bé nhất 🙈",
  ],

  // Dòng trạng thái nhỏ dưới sticker mèo đổi theo từng lần bé bấm từ chối
  moodTags: [
    "Hic, bé vẫn còn giận sao 🥺",
    "Abe chắp tay xin lỗi bé nò...",
    "Mắt rưng rưng sắp khóc tới nơi rồi á 💧",
    "Tay ngố quá, cho Abe đánh cái tay 10 cái nha 😭",
    "Đền hết tim trong game lẫn ngoài đời luôn!",
    "Năn nỉ bé luôn đó, tha lỗi cho Abe điii 💘",
  ],

  // Đường dẫn ảnh / GIF sticker của riêng bạn
  // -> Để trống ("") để dùng bộ mèo hoạt hình SVG dễ thương vẽ sẵn (tự đổi biểu cảm).
  // -> Nếu muốn dùng GIF/ảnh riêng, chỉ cần dán link ảnh vào các mục bên dưới!
  stickers: {
    intro: "",
    pleading: [
      // Ví dụ: "https://media.giphy.com/media/xxx/giphy.gif",
    ],
    accepted: "",
  },

  // Cấu hình nhạc nền
  // -> Dán link file .mp3 (hoặc tên file như "music.mp3" cùng thư mục) vào url.
  // -> Nếu để trống "", trang sẽ tự phát giai điệu hộp nhạc (music box) êm dịu có sẵn!
  music: {
    url: "",
    volume: 0.45,
    autoStartOnFirstTap: true,
    playLabel: "Bật nhạc",
    playingLabel: "Đang phát",
  },

  // Nội dung màn hình kết quả khi bé bấm "Tha lỗi cho Abe ❤️"
  success: {
    badge: "🎉 Bé đã tha lỗi rồi!",
    title: "Yeeyyy! Cảm ơn bé yêu đã tha lỗi cho Abe 💖",
    greeting: "Gửi bé yêu iu iu iu nhất,",
    paragraphs: [
      "Cảm ơn bé đã rộng lượng tha thứ cho cái đầu óc bò của Abe nha! Thật ra trong não Abe mặc định cứ thấy Dyadia là tự động hiện tên bé, nên lúc bé đổi tướng đi test mà tay vẫn bấm theo phản xạ mất tiêu.",
      "Từ ván sau trở đi, Abe xin thề vào trận là nhìn thật kỹ tên bé trước khi thả tim.",
      "Đừng dỗi Abe nữa nha, cười lên một cái cho Abe xem iiiii 🥰",
    ],
    signature: "— Abe bị nhu nhưng iu bé nhất :33 💘",
  },

  // Danh sách Voucher Chuộc Lỗi (bé chạm vào từng phiếu để "Chốt đơn")
  vouchers: [
    {
      icon: "🧋",
      title: "1 ly trà sữa / bánh bạch tuộc",
      desc: "Abe bao trọn gói, bé chỉ cần chọn món và full topping",
      claimText: "Chốt đơn",
      claimedText: "Đã lưu ✓",
    },
    {
      icon: "🛡️",
      title: "Bảo kê toàn trận không cãi nửa lời",
      desc: "Sẵn sàng lao lên đỡ chiêu, nhường bùa, nghe lời bé 100%",
      claimText: "Chốt đơn",
      claimedText: "Đã lưu ✓",
    },
  ],
};

/* ============================================================================
   2. BỘ MÈO SVG DỄ THƯƠNG (TỰ ĐỔI BIỂU CẢM KHI CHƯA GẮN ẢNH/GIF RIÊNG)
   ============================================================================ */
function createKittySvg(mood = "intro") {
  const expressions = {
    // Mèo mới nhận lỗi, hơi ngại ngùng + giọt mồ hôi
    intro: `
      <ellipse cx="78" cy="108" rx="9" ry="10.5" fill="#462535"/>
      <ellipse cx="122" cy="108" rx="9" ry="10.5" fill="#462535"/>
      <circle cx="75" cy="104" r="3.4" fill="#fff"/>
      <circle cx="119" cy="104" r="3.4" fill="#fff"/>
      <circle cx="81" cy="112" r="1.6" fill="#fff"/>
      <circle cx="125" cy="112" r="1.6" fill="#fff"/>
      <path d="M92 123 Q100 128 108 123" stroke="#5b3246" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- Giọt mồ hôi ngượng -->
      <path d="M148 76 Q155 88 148 94 Q141 88 148 76 Z" fill="#8ad8ff" stroke="#5ab9ee" stroke-width="1.5"/>
      <!-- Hai bàn tay nhỏ cầm trái tim xin lỗi -->
      <ellipse cx="78" cy="154" rx="14" ry="10" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
      <ellipse cx="122" cy="154" rx="14" ry="10" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
      <path d="M100 144 C100 137, 89 135, 89 144 C89 152, 100 158, 100 162 C100 158, 111 152, 111 144 C111 135, 100 137, 100 144 Z" fill="#ff4d8d"/>
    `,
    // Mèo mắt long lanh năn nỉ
    shy: `
      <ellipse cx="78" cy="108" rx="10.5" ry="12" fill="#462535"/>
      <ellipse cx="122" cy="108" rx="10.5" ry="12" fill="#462535"/>
      <circle cx="74" cy="103" r="4.2" fill="#fff"/>
      <circle cx="118" cy="103" r="4.2" fill="#fff"/>
      <circle cx="82" cy="113" r="2.2" fill="#fff"/>
      <circle cx="126" cy="113" r="2.2" fill="#fff"/>
      <path d="M67 92 Q78 86 87 93" stroke="#c884a1" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M133 92 Q122 86 113 93" stroke="#c884a1" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M93 125 Q100 120 107 125" stroke="#5b3246" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="86" cy="154" rx="12" ry="10" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
      <ellipse cx="114" cy="154" rx="12" ry="10" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
    `,
    // Mèo rưng rưng nước mắt
    teary: `
      <ellipse cx="78" cy="109" rx="11" ry="12.5" fill="#462535"/>
      <ellipse cx="122" cy="109" rx="11" ry="12.5" fill="#462535"/>
      <circle cx="74" cy="103" r="4.5" fill="#fff"/>
      <circle cx="118" cy="103" r="4.5" fill="#fff"/>
      <ellipse cx="78" cy="117" rx="7" ry="3.5" fill="#9de1ff" opacity="0.85"/>
      <ellipse cx="122" cy="117" rx="7" ry="3.5" fill="#9de1ff" opacity="0.85"/>
      <path d="M66 93 Q77 86 88 94" stroke="#c884a1" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M134 93 Q123 86 112 94" stroke="#c884a1" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M92 128 Q100 121 108 128" stroke="#5b3246" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="67" cy="126" r="4" fill="#8ad8ff"/>
      <circle cx="133" cy="126" r="4" fill="#8ad8ff"/>
      <ellipse cx="82" cy="153" rx="13" ry="10" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
      <ellipse cx="118" cy="153" rx="13" ry="10" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
    `,
    // Mèo khóc nức nở dễ thương
    cry: `
      <path d="M66 108 Q78 100 89 108" stroke="#462535" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M111 108 Q122 100 134 108" stroke="#462535" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="69" y="111" width="12" height="36" rx="6" fill="#9be0ff" opacity="0.82"/>
      <rect x="119" y="111" width="12" height="36" rx="6" fill="#9be0ff" opacity="0.82"/>
      <ellipse cx="100" cy="128" rx="9" ry="7" fill="#ff8fb3" stroke="#5b3246" stroke-width="2.5"/>
      <ellipse cx="82" cy="154" rx="13" ry="10" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
      <ellipse cx="118" cy="154" rx="13" ry="10" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
    `,
    // Mèo dâng tim siêu to để năn nỉ
    beg: `
      <ellipse cx="78" cy="106" rx="10.5" ry="12" fill="#462535"/>
      <ellipse cx="122" cy="106" rx="10.5" ry="12" fill="#462535"/>
      <circle cx="74" cy="101" r="4.3" fill="#fff"/>
      <circle cx="118" cy="101" r="4.3" fill="#fff"/>
      <circle cx="81" cy="111" r="2.2" fill="#fff"/>
      <circle cx="125" cy="111" r="2.2" fill="#fff"/>
      <path d="M93 123 Q100 119 107 123" stroke="#5b3246" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M100 140 C100 130, 82 128, 82 141 C82 153, 100 163, 100 169 C100 163, 118 153, 118 141 C118 128, 100 130, 100 140 Z" fill="#ff3d7f"/>
      <ellipse cx="76" cy="153" rx="12" ry="9" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
      <ellipse cx="124" cy="153" rx="12" ry="9" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
    `,
    // Mèo hạnh phúc vỡ òa khi bé tha lỗi
    happy: `
      <path d="M67 109 Q78 96 89 109" stroke="#462535" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      <path d="M111 109 Q122 96 133 109" stroke="#462535" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      <path d="M90 122 Q95 129 100 123 Q105 129 110 122" stroke="#5b3246" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <!-- Trái tim bay quanh -->
      <path d="M40 62 C40 56, 31 55, 31 62 C31 68, 40 73, 40 76 C40 73, 49 68, 49 62 C49 55, 40 56, 40 62 Z" fill="#ff5c93"/>
      <path d="M162 56 C162 50, 153 49, 153 56 C153 62, 162 67, 162 70 C162 67, 171 62, 171 56 C171 49, 162 50, 162 56 Z" fill="#ff80ab"/>
      <path d="M100 142 C100 133, 84 131, 84 143 C84 154, 100 163, 100 168 C100 163, 116 154, 116 143 C116 131, 100 133, 100 142 Z" fill="#ff3b7f"/>
      <ellipse cx="77" cy="153" rx="12" ry="9.5" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
      <ellipse cx="123" cy="153" rx="12" ry="9.5" fill="#fff" stroke="#f3bdd2" stroke-width="2.5"/>
    `,
  };

  const face = expressions[mood] || expressions.intro;

  return `
    <svg viewBox="0 0 200 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sticker mèo dễ thương">
      <defs>
        <linearGradient id="kittyFur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#fff3f8"/>
        </linearGradient>
        <linearGradient id="earPink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff9ec4"/>
          <stop offset="100%" stop-color="#ffc5dc"/>
        </linearGradient>
      </defs>

      <!-- Đổ bóng mềm bên dưới -->
      <ellipse cx="100" cy="174" rx="54" ry="10" fill="#f3bfd4" opacity="0.45"/>

      <!-- Tai mèo trái & phải -->
      <path d="M48 86 L42 36 Q42 26 53 31 L88 54 Z" fill="url(#kittyFur)" stroke="#f3bdd2" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M53 74 L50 43 L76 58 Z" fill="url(#earPink)"/>
      <path d="M152 86 L158 36 Q158 26 147 31 L112 54 Z" fill="url(#kittyFur)" stroke="#f3bdd2" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M147 74 L150 43 L124 58 Z" fill="url(#earPink)"/>

      <!-- Thân tròn mềm -->
      <ellipse cx="100" cy="144" rx="48" ry="32" fill="url(#kittyFur)" stroke="#f3bdd2" stroke-width="3.5"/>

      <!-- Đầu mèo tròn mũm mĩm -->
      <ellipse cx="100" cy="104" rx="64" ry="54" fill="url(#kittyFur)" stroke="#f3bdd2" stroke-width="3.5"/>

      <!-- Vạch trán mèo nhỏ xinh -->
      <path d="M93 52 L95 62 M100 50 L100 63 M107 52 L105 62" stroke="#f6bfd4" stroke-width="3" stroke-linecap="round"/>

      <!-- Má hồng -->
      <ellipse cx="58" cy="119" rx="12" ry="7" fill="#ff9cc0" opacity="0.52"/>
      <ellipse cx="142" cy="119" rx="12" ry="7" fill="#ff9cc0" opacity="0.52"/>

      <!-- Râu mèo hai bên -->
      <path d="M32 106 L48 110 M30 118 L47 118 M34 129 L49 125" stroke="#dca8be" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M168 106 L152 110 M170 118 L153 118 M166 129 L151 125" stroke="#dca8be" stroke-width="2.5" stroke-linecap="round"/>

      <!-- Mũi nhỏ hồng -->
      <ellipse cx="100" cy="116" rx="4.2" ry="3" fill="#ff79a8"/>

      ${face}
    </svg>
  `;
}

/* ============================================================================
   3. BỘ QUẢN LÝ ÂM THANH (HỖ TRỢ FILE MP3 HOẶC HỘP NHẠC WEB AUDIO CÓ SẴN)
   ============================================================================ */
class GentleAudioManager {
  constructor(audioElement, musicConfig) {
    this.audioEl = audioElement;
    this.config = musicConfig;
    this.isPlaying = false;
    this.userMuted = false;
    this.hasExternalUrl = Boolean(musicConfig.url && musicConfig.url.trim());

    this.audioCtx = null;
    this.noteTimer = null;
    this.noteIndex = 0;

    if (this.hasExternalUrl) {
      this.audioEl.src = musicConfig.url.trim();
      this.audioEl.volume = musicConfig.volume ?? 0.45;
    }
  }

  ensureAudioContext() {
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
      }
    }
    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  // Phát 1 nốt hộp nhạc êm dịu
  playBellNote(freq, duration = 0.85, gainPeak = 0.055) {
    const ctx = this.audioCtx;
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.14, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.04);
    harmonic.stop(now + duration + 0.04);
  }

  // Giai điệu hộp nhạc ngọt ngào (C major / Am7 / Fmaj7 / G6)
  startMusicBox() {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const melody = [
      523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33,
      523.25, 659.25, 783.99, 987.77, 880.0, 783.99, 659.25, 523.25,
      440.0, 523.25, 659.25, 783.99, 698.46, 659.25, 587.33, 523.25,
      587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 493.88, 523.25,
    ];

    if (this.noteTimer) clearInterval(this.noteTimer);

    const step = () => {
      if (!this.isPlaying) return;
      const freq = melody[this.noteIndex % melody.length];
      this.playBellNote(freq, 0.95, 0.048);
      this.noteIndex += 1;
    };

    step();
    this.noteTimer = setInterval(step, 540);
  }

  stopMusicBox() {
    if (this.noteTimer) {
      clearInterval(this.noteTimer);
      this.noteTimer = null;
    }
  }

  async play() {
    if (this.isPlaying) return true;

    if (this.hasExternalUrl) {
      try {
        this.audioEl.volume = this.config.volume ?? 0.45;
        await this.audioEl.play();
        this.isPlaying = true;
        return true;
      } catch {
        // Nếu file MP3 lỗi hoặc bị chặn thì fallback nhẹ sang hộp nhạc
        this.startMusicBox();
        this.isPlaying = true;
        return true;
      }
    } else {
      this.startMusicBox();
      this.isPlaying = true;
      return true;
    }
  }

  pause() {
    this.isPlaying = false;
    if (this.hasExternalUrl) {
      this.audioEl.pause();
    }
    this.stopMusicBox();
  }

  async toggle() {
    if (this.isPlaying) {
      this.userMuted = true;
      this.pause();
    } else {
      this.userMuted = false;
      await this.play();
    }
    return this.isPlaying;
  }

  // Tiếng "tinh" nhẹ khi bé bấm nhận tim bù hoặc chốt đơn voucher
  playHeartPop() {
    if (!this.isPlaying) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const notes = [659.25, 783.99, 880.0, 1046.5];
    const freq = notes[Math.floor(Math.random() * notes.length)];
    this.playBellNote(freq, 0.28, 0.035);
  }

  // Tiếng chùm nốt ăn mừng khi bé tha lỗi
  playCelebrateChime() {
    if (!this.isPlaying) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      setTimeout(() => this.playBellNote(freq, 0.55, 0.055), idx * 95);
    });
  }
}

/* ============================================================================
   4. HIỆU ỨNG NỀN: CÁNH HOA & TRÁI TIM RƠI NHẸ (CANVAS MƯỢT 60FPS)
   ============================================================================ */
function initFloatingPetalsCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let width = 0;
  let height = 0;
  const particles = [];
  const colors = ["#ff8cb5", "#ffb3ce", "#ff6d9f", "#ffd1dc", "#ff9db8"];
  const count = prefersReduced ? 8 : 22;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnParticle(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20 - Math.random() * 60,
      size: 6 + Math.random() * 8,
      speedY: 0.45 + Math.random() * 0.75,
      swayAmp: 0.4 + Math.random() * 0.85,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.012 + Math.random() * 0.015,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      alpha: 0.28 + Math.random() * 0.36,
      kind: Math.random() > 0.42 ? "heart" : "petal",
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  }

  function drawMiniHeart(x, y, s, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(s * 0.55, -s * 0.35, s * 1.15, s * 0.35, 0, s * 1.1);
    ctx.bezierCurveTo(-s * 1.15, s * 0.35, -s * 0.55, -s * 0.35, 0, s * 0.3);
    ctx.fill();
    ctx.restore();
  }

  function drawPetal(x, y, s, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.72, s * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  resize();
  for (let i = 0; i < count; i++) {
    particles.push(spawnParticle(true));
  }

  window.addEventListener("resize", resize, { passive: true });

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += p.speedY;
      p.swayPhase += p.swaySpeed;
      p.x += Math.sin(p.swayPhase) * p.swayAmp;
      p.rot += p.rotSpeed;

      if (p.y > height + 30) {
        particles[i] = spawnParticle(false);
      }

      if (p.kind === "heart") {
        drawMiniHeart(p.x, p.y, p.size, p.rot, p.color, p.alpha);
      } else {
        drawPetal(p.x, p.y, p.size, p.rot, p.color, p.alpha);
      }
    }
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ============================================================================
   5. HIỆU ỨNG PHÁO HOA & MƯA TRÁI TIM (CONFETTI HEARTS)
   ============================================================================ */
function createConfettiEngine(canvas) {
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let pieces = [];
  let rafId = null;

  const palette = [
    "#ff4d8d",
    "#ff75a0",
    "#ff9ec4",
    "#ff5a6e",
    "#ffd166",
    "#ff85d0",
    "#ffffff",
  ];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });

  function addBurst(originX, originY, amount, spreadRad, baseAngle, speedMin, speedMax) {
    for (let i = 0; i < amount; i++) {
      const angle = baseAngle + (Math.random() - 0.5) * spreadRad;
      const speed = speedMin + Math.random() * (speedMax - speedMin);
      pieces.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.17 + Math.random() * 0.08,
        drag: 0.985,
        size: 7 + Math.random() * 8,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.16,
        alpha: 1,
        decay: 0.0055 + Math.random() * 0.0045,
        shape: Math.random() > 0.35 ? "heart" : "ribbon",
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }
  }

  function drawPiece(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;

    if (p.shape === "heart") {
      const s = p.size * 0.72;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(s * 0.6, -s * 0.4, s * 1.25, s * 0.35, 0, s * 1.15);
      ctx.bezierCurveTo(-s * 1.25, s * 0.35, -s * 0.6, -s * 0.4, 0, s * 0.3);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size * 0.45, -p.size * 0.22, p.size * 0.9, p.size * 0.44);
    }
    ctx.restore();
  }

  function loop() {
    ctx.clearRect(0, 0, width, height);
    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rotSpeed;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > height + 40) {
        pieces.splice(i, 1);
      } else {
        drawPiece(p);
      }
    }

    if (pieces.length > 0) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, width, height);
    }
  }

  function launchCelebration() {
    // 2 phát pháo hoa từ 2 góc dưới bắn chéo lên giữa
    addBurst(width * 0.14, height * 0.85, 42, 0.9, -Math.PI * 0.36, 7, 14);
    addBurst(width * 0.86, height * 0.85, 42, 0.9, -Math.PI * 0.64, 7, 14);

    // Đợt mưa trái tim từ phía trên sau 240ms
    setTimeout(() => {
      addBurst(width * 0.5, height * 0.25, 46, Math.PI * 1.4, -Math.PI / 2, 3, 9);
      if (!rafId) rafId = requestAnimationFrame(loop);
    }, 240);

    if (!rafId) {
      rafId = requestAnimationFrame(loop);
    }
  }

  return { launchCelebration };
}

/* ============================================================================
   6. KHỞI TẠO ỨNG DỤNG & LUỒNG TƯƠNG TÁC CHÍNH
   ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  // Lấy các phần tử DOM
  const bgPetalsCanvas = document.getElementById("bg-petals-canvas");
  const confettiCanvas = document.getElementById("confetti-canvas");
  const fxLayer = document.getElementById("floating-fx-layer");

  const bgMusicEl = document.getElementById("bg-music");
  const musicToggleBtn = document.getElementById("music-toggle");
  const musicLabelEl = document.getElementById("music-label");

  const introScreen = document.getElementById("intro-screen");
  const successScreen = document.getElementById("success-screen");

  const introBadgeEl = document.getElementById("intro-badge");
  const introStickerEl = document.getElementById("intro-sticker");
  const moodTagEl = document.getElementById("mood-tag");
  const introTitleEl = document.getElementById("intro-title");
  const introMessageEl = document.getElementById("intro-message");
  const introNoteEl = document.getElementById("intro-note");

  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");

  const successBadgeEl = document.getElementById("success-badge");
  const successStickerEl = document.getElementById("success-sticker");
  const successTitleEl = document.getElementById("success-title");
  const letterGreetingEl = document.getElementById("letter-greeting");
  const letterBodyEl = document.getElementById("letter-body");
  const letterSignEl = document.getElementById("letter-sign");
  const voucherListEl = document.getElementById("voucher-list");
  const btnReplayConfetti = document.getElementById("btn-replay-confetti");

  // Khởi chạy canvas hiệu ứng
  initFloatingPetalsCanvas(bgPetalsCanvas);
  const confetti = createConfettiEngine(confettiCanvas);

  // Khởi tạo nhạc nền
  const audioManager = new GentleAudioManager(bgMusicEl, CONFIG.music);

  function syncMusicButtonUI() {
    musicToggleBtn.classList.toggle("is-playing", audioManager.isPlaying);
    musicToggleBtn.setAttribute("aria-pressed", String(audioManager.isPlaying));
    musicLabelEl.textContent = audioManager.isPlaying
      ? CONFIG.music.playingLabel
      : CONFIG.music.playLabel;
  }

  musicToggleBtn.addEventListener("click", async (e) => {
    e.stopPropagation();
    await audioManager.toggle();
    syncMusicButtonUI();
  });

  // Kích hoạt nhạc nền mượt mà ở lần chạm đầu tiên (tránh lỗi autoplay iOS/Android)
  function unlockAudioOnFirstInteraction() {
    if (
      CONFIG.music.autoStartOnFirstTap &&
      !audioManager.isPlaying &&
      !audioManager.userMuted
    ) {
      audioManager.play().then(syncMusicButtonUI);
    }
    window.removeEventListener("pointerdown", unlockAudioOnFirstInteraction);
  }
  window.addEventListener("pointerdown", unlockAudioOnFirstInteraction, {
    passive: true,
  });

  // --------------------------------------------------------------------------
  // Đổ toàn bộ nội dung từ CONFIG lên giao diện
  // --------------------------------------------------------------------------
  document.title = CONFIG.pageTitle;
  introBadgeEl.textContent = CONFIG.intro.badge;
  introTitleEl.textContent = CONFIG.intro.title;
  introMessageEl.textContent = CONFIG.intro.message;
  introNoteEl.textContent = CONFIG.intro.tinyNote;
  moodTagEl.textContent = CONFIG.intro.initialMoodTag;
  btnYes.querySelector(".btn__text").textContent = CONFIG.intro.yesText;
  btnNo.querySelector(".btn__text").textContent = CONFIG.intro.noText;

  successBadgeEl.textContent = CONFIG.success.badge;
  successTitleEl.textContent = CONFIG.success.title;
  letterGreetingEl.textContent = CONFIG.success.greeting;
  letterSignEl.textContent = CONFIG.success.signature;

  letterBodyEl.innerHTML = "";
  CONFIG.success.paragraphs.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    letterBodyEl.appendChild(p);
  });

  // Render Sticker (ưu tiên ảnh/GIF trong CONFIG, nếu trống sẽ vẽ mèo SVG)
  function renderSticker(container, imageUrl, fallbackMood) {
    container.classList.remove("is-popping");
    void container.offsetWidth; // reset animation

    if (imageUrl && imageUrl.trim()) {
      container.innerHTML = `<img src="${imageUrl.trim()}" alt="Sticker dễ thương" loading="eager" />`;
    } else {
      container.innerHTML = createKittySvg(fallbackMood);
    }

    container.classList.add("is-popping");
  }

  renderSticker(introStickerEl, CONFIG.stickers.intro, "intro");
  renderSticker(successStickerEl, CONFIG.stickers.accepted, "happy");

  // --------------------------------------------------------------------------
  // Hiệu ứng bắn các trái tim nhỏ từ 1 tọa độ trên màn hình
  // --------------------------------------------------------------------------
  function spawnFloatingHearts(originX, originY, count = 6, emojis = ["❤️", "💖", "💗", "💕"]) {
    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "burst-heart";
      span.textContent = emojis[Math.floor(Math.random() * emojis.length)];

      const spreadX = (Math.random() - 0.5) * 140;
      const riseY = -(75 + Math.random() * 115);
      const startX = originX + (Math.random() - 0.5) * 28;
      const startY = originY + (Math.random() - 0.5) * 14;
      const size = 15 + Math.random() * 14;
      const dur = 0.85 + Math.random() * 0.55;
      const rot = (Math.random() - 0.5) * 44;

      span.style.fontSize = `${size}px`;
      span.style.setProperty("--x0", `${startX}px`);
      span.style.setProperty("--y0", `${startY}px`);
      span.style.setProperty("--x1", `${startX + spreadX}px`);
      span.style.setProperty("--y1", `${startY + riseY}px`);
      span.style.setProperty("--rot", `${rot}deg`);
      span.style.setProperty("--s1", (1.1 + Math.random() * 0.5).toFixed(2));
      span.style.setProperty("--dur", `${dur.toFixed(2)}s`);

      fxLayer.appendChild(span);
      setTimeout(() => span.remove(), dur * 1000 + 80);
    }
  }

  // --------------------------------------------------------------------------
  // Tương tác nút "Còn lâu nha 😤" — Né mượt trong viewport & không đè nút Yes
  // --------------------------------------------------------------------------
  let noCount = 0;
  let isNoDodging = false;
  let lastNoTriggerTime = 0;
  let currentNoPos = { x: 0, y: 0 };

  const pleadingMoods = ["shy", "teary", "cry", "beg", "teary", "beg"];

  function getViewportSize() {
    const vv = window.visualViewport;
    return {
      width: vv ? vv.width : window.innerWidth,
      height: vv ? vv.height : window.innerHeight,
    };
  }

  function rectsOverlap(a, b) {
    return !(
      a.right <= b.left ||
      a.left >= b.right ||
      a.bottom <= b.top ||
      a.top >= b.bottom
    );
  }

  function expandRect(rect, pad) {
    return {
      left: rect.left - pad,
      top: rect.top - pad,
      right: rect.right + pad,
      bottom: rect.bottom + pad,
    };
  }

  // Tính tọa độ an toàn nhất để nút Từ chối không bao giờ bay ra ngoài màn hình hay đè nút Đồng ý
  function computeSafeNoPosition(btnW, btnH) {
    const { width: vw, height: vh } = getViewportSize();
    const padX = 14;
    const padTop = 68; // chừa chỗ cho nút nhạc góc trên
    const padBottom = 18;

    const minX = padX;
    const maxX = Math.max(padX, vw - btnW - padX);
    const minY = padTop;
    const maxY = Math.max(padTop, vh - btnH - padBottom);

    const forbidden = [
      expandRect(btnYes.getBoundingClientRect(), 26),
      expandRect(musicToggleBtn.getBoundingClientRect(), 14),
    ];

    const isSafe = (x, y) => {
      const candidate = { left: x, top: y, right: x + btnW, bottom: y + btnH };
      return !forbidden.some((zone) => rectsOverlap(candidate, zone));
    };

    // Bước 1: Thử ngẫu nhiên 45 vị trí trong vùng an toàn, ưu tiên cách vị trí cũ >= 65px
    for (let i = 0; i < 45; i++) {
      const rx = minX + Math.random() * (maxX - minX);
      const ry = minY + Math.random() * (maxY - minY);
      const dist = Math.hypot(rx - currentNoPos.x, ry - currentNoPos.y);
      if (isSafe(rx, ry) && (dist >= 65 || i > 28)) {
        return { x: rx, y: ry };
      }
    }

    // Bước 2: Nếu màn hình hẹp, quét lưới đều để chọn điểm không đè nút Yes và xa nút Yes nhất
    const yesRect = btnYes.getBoundingClientRect();
    const yesCx = yesRect.left + yesRect.width / 2;
    const yesCy = yesRect.top + yesRect.height / 2;
    let best = null;
    let bestScore = -1;

    const cols = 5;
    const rows = 6;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const gx = minX + ((maxX - minX) * c) / (cols - 1);
        const gy = minY + ((maxY - minY) * r) / (rows - 1);
        if (isSafe(gx, gy)) {
          const dYes = Math.hypot(gx + btnW / 2 - yesCx, gy + btnH / 2 - yesCy);
          const dPrev = Math.hypot(gx - currentNoPos.x, gy - currentNoPos.y);
          const score = dYes + dPrev * 0.5;
          if (score > bestScore) {
            bestScore = score;
            best = { x: gx, y: gy };
          }
        }
      }
    }

    if (best) return best;

    // Fallback cuối: đặt ở góc trên hoặc dưới xa nút Yes nhất nhưng luôn nằm gọn trong màn hình
    const fallbackY = yesCy > vh / 2 ? minY : maxY;
    const fallbackX = yesCx > vw / 2 ? minX : maxX;
    return { x: fallbackX, y: fallbackY };
  }

  function growYesButton(step) {
    const fontSize = Math.min(16 + step * 2.0, 26);
    const padY = Math.min(14 + step * 1.4, 22);
    const padX = Math.min(24 + step * 3.0, 40);

    btnYes.style.fontSize = `${fontSize}px`;
    btnYes.style.padding = `${padY}px ${padX}px`;
    btnYes.style.boxShadow = `0 ${12 + step}px ${26 + step * 2}px rgba(255, 59, 127, ${Math.min(
      0.38 + step * 0.04,
      0.6
    )}), inset 0 2px 0 rgba(255, 255, 255, 0.4)`;

    if (step >= 2) {
      btnYes.classList.add("is-pulsing");
    }
  }

  function handleNoInteraction(event) {
    // Chặn double-trigger liên tiếp trong 240ms
    const now = Date.now();
    if (now - lastNoTriggerTime < 240) return;
    lastNoTriggerTime = now;

    if (event) {
      event.preventDefault();
    }

    noCount += 1;

    // 1. Phóng to nút Đồng ý an toàn (không bao giờ tràn ngang)
    growYesButton(noCount);

    // 2. Đổi sticker mèo và trạng thái năn nỉ
    const pleadingList = CONFIG.stickers.pleading || [];
    const customImg =
      pleadingList.length > 0
        ? pleadingList[(noCount - 1) % pleadingList.length]
        : "";
    const fallbackMood =
      pleadingMoods[(noCount - 1) % pleadingMoods.length];
    renderSticker(introStickerEl, customImg, fallbackMood);

    const moodText =
      CONFIG.moodTags[Math.min(noCount - 1, CONFIG.moodTags.length - 1)];
    moodTagEl.textContent = moodText;

    // 3. Tách nút Từ chối ra body để position: fixed không bị kẹt bởi backdrop-filter/transform của thẻ card
    if (!isNoDodging) {
      const startRect = btnNo.getBoundingClientRect();
      currentNoPos = { x: startRect.left, y: startRect.top };
      document.body.appendChild(btnNo);
      btnNo.classList.add("is-dodging");
      btnNo.style.left = `${startRect.left}px`;
      btnNo.style.top = `${startRect.top}px`;
      void btnNo.offsetWidth; // ép reflow để transition mượt từ điểm ban đầu
      isNoDodging = true;
    }

    // 4. Cập nhật nội dung câu năn nỉ mới + thu nhỏ nhẹ dần (giữ mức dễ đọc >= 0.80)
    const msgIdx = Math.min(noCount - 1, CONFIG.noButtonMessages.length - 1);
    btnNo.querySelector(".btn__text").textContent =
      CONFIG.noButtonMessages[msgIdx];

    const nextScale = Math.max(0.8, 1 - noCount * 0.032);
    btnNo.style.setProperty("--no-scale", nextScale.toFixed(3));
    btnNo.style.transform = `scale(${nextScale.toFixed(3)})`;

    // 5. Đo kích thước đích thực tế sau khi đổi chữ & scale rồi tính tọa độ né an toàn
    const targetW = btnNo.offsetWidth * nextScale;
    const targetH = btnNo.offsetHeight * nextScale;
    const safePos = computeSafeNoPosition(targetW, targetH);
    currentNoPos = safePos;

    btnNo.style.left = `${safePos.x}px`;
    btnNo.style.top = `${safePos.y}px`;

    // Bắn vài icon năn nỉ tại chỗ nút vừa đứng
    spawnFloatingHearts(
      safePos.x + targetW / 2,
      safePos.y,
      3,
      ["🥺", "💧", "💔"]
    );
  }

  // Click / chạm hoạt động mượt trên cả Mobile & Desktop
  btnNo.addEventListener("click", handleNoInteraction);

  // Trên máy tính có chuột thật (không phải màn hình cảm ứng), di chuột vào cũng tự né
  const hasFineMouse = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;
  if (hasFineMouse) {
    btnNo.addEventListener("mouseenter", (e) => {
      handleNoInteraction(e);
    });
  }

  // Giữ nút Từ chối luôn trong màn hình khi xoay điện thoại hoặc thanh địa chỉ Messenger co giãn
  function keepNoButtonInViewport() {
    if (!isNoDodging || btnNo.style.display === "none") return;
    const rect = btnNo.getBoundingClientRect();
    const safe = computeSafeNoPosition(rect.width, rect.height);
    currentNoPos = safe;
    btnNo.style.left = `${safe.x}px`;
    btnNo.style.top = `${safe.y}px`;
  }

  window.addEventListener("resize", keepNoButtonInViewport, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", keepNoButtonInViewport, {
      passive: true,
    });
  }

  // --------------------------------------------------------------------------
  // Tương tác nút "Tha lỗi cho Abe ❤️" -> Chuyển sang màn hình Kết quả
  // --------------------------------------------------------------------------
  btnYes.addEventListener("click", () => {
    // Ẩn nút Từ chối đang bay (nếu có)
    btnNo.style.display = "none";

    // Bắn tim ngay tại nút Đồng ý
    const yesRect = btnYes.getBoundingClientRect();
    spawnFloatingHearts(
      yesRect.left + yesRect.width / 2,
      yesRect.top + yesRect.height / 2,
      10
    );

    // Chuyển màn hình mượt mà
    introScreen.classList.remove("screen--active");
    introScreen.classList.add("screen--hidden");

    successScreen.classList.remove("screen--hidden");
    successScreen.classList.add("screen--active");

    window.scrollTo({ top: 0, behavior: "smooth" });

    // Bắn pháo hoa trái tim & phát hợp âm chúc mừng
    confetti.launchCelebration();
    audioManager.playCelebrateChime();
  });

  // --------------------------------------------------------------------------
  // Render danh sách Voucher Chuộc Lỗi (có thể bấm để "Chốt đơn")
  // --------------------------------------------------------------------------
  function renderVouchers() {
    voucherListEl.innerHTML = "";

    CONFIG.vouchers.forEach((voucher) => {
      const ticket = document.createElement("button");
      ticket.type = "button";
      ticket.className = "voucher-ticket";
      ticket.setAttribute("aria-pressed", "false");

      ticket.innerHTML = `
        <span class="voucher-ticket__icon" aria-hidden="true">${voucher.icon}</span>
        <span class="voucher-ticket__info">
          <span class="voucher-ticket__title">${voucher.title}</span>
          <span class="voucher-ticket__desc">${voucher.desc}</span>
        </span>
        <span class="voucher-ticket__stamp">${voucher.claimText}</span>
      `;

      ticket.addEventListener("click", () => {
        const claimed = ticket.classList.toggle("is-claimed");
        ticket.setAttribute("aria-pressed", String(claimed));
        const stamp = ticket.querySelector(".voucher-ticket__stamp");
        stamp.textContent = claimed ? voucher.claimedText : voucher.claimText;

        if (claimed) {
          const rect = ticket.getBoundingClientRect();
          spawnFloatingHearts(
            rect.right - 44,
            rect.top + rect.height / 2,
            6,
            ["💖", "✨", "🎁"]
          );
          audioManager.playHeartPop();
        }
      });

      voucherListEl.appendChild(ticket);
    });
  }

  renderVouchers();

  // Nút bắn lại pháo hoa trái tim
  if (btnReplayConfetti) {
    btnReplayConfetti.addEventListener("click", () => {
      confetti.launchCelebration();
      audioManager.playCelebrateChime();
    });
  }
});
