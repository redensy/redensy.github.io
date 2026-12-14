/*
 * SİTE İÇERİĞİ — sadece bu dosyayı düzenlemen yeterli.
 * Her metnin "en" (İngilizce, varsayılan) ve "tr" (Türkçe) hali var.
 * Sadece tek dilde yazarsan (ör. title: "allwrap") iki dilde de aynısı görünür.
 *
 * Yeni proje / başarı / ilgi alanı eklemek: ilgili listede bir bloğu kopyala-yapıştır, düzenle.
 *   image -> src/ klasörüne koyduğun resmin yolu (yoksa satırı sil)
 *   links -> [{ label: "GitHub", url: "..." }]  (yoksa satırı sil)
 *   tags  -> kısa etiketler
 *   role  -> projedeki rolün (kartta tarihle birlikte görünür)
 *   start / end -> "YYYY-MM" (zaman çizelgesi için; end yoksa devam ediyor)
 */
window.SITE = {
  name: "Ömer Elikalfa",
  handle: "redensy",

  role: {
    en: "Electrical & Electronics Engineering student",
    tr: "Elektrik-Elektronik Mühendisliği öğrencisi",
  },
  // Üniversiteye başlangıç (sınıf her Eylül'de otomatik artar)
  studyStart: "2025-09",

  // Başlık bloğundaki kısa bilgiler
  facts: [
    { key: { en: "University", tr: "Üniversite" }, value: { en: "Sakarya University of Applied Sciences", tr: "Sakarya Uygulamalı Bilimler Üniversitesi" } },
    { key: { en: "Focus", tr: "Odak" }, value: { en: "Embedded · Autonomy · Computer vision", tr: "Gömülü · Otonomi · Bilgisayarlı görü" } },
    { key: { en: "Based in", tr: "Konum" }, value: "Sakarya, TR" },
  ],

  about: {
    en: "I'm Ömer, an Electrical & Electronics Engineering student at Sakarya University of Applied Sciences, originally from Zonguldak. From 2022 to 2026 I competed on TEKNOFEST teams, working on electric vehicles, autonomous cars and UAVs, mostly on the electronics and embedded side. Outside of competitions I work on my own hardware and software projects.",
    tr: "Ben Ömer; Zonguldaklıyım, Sakarya Uygulamalı Bilimler Üniversitesi'nde Elektrik-Elektronik Mühendisliği okuyorum. 2022–2026 yılları arasında TEKNOFEST takımlarında elektrikli araçlar, otonom araçlar ve İHA'lar üzerinde, çoğunlukla elektronik ve gömülü sistemler tarafında çalıştım. Yarışmalar dışında da kendi donanım ve yazılım projelerimi geliştiriyorum.",
  },

  projects: [
    {
      title: { en: "TOLGA — Autonomous UAV", tr: "TOLGA — Otonom İHA" },
      subtitle: "Tam Otonom Lokalizasyon ve Güdüm Altyapısı",
      role: { en: "Flight controller board & firmware · mission software · route algorithms", tr: "Uçuş kontrol kartı ve yazılımı · görev yazılımı · rota algoritmaları" },
      start: "2023-09",
      // Zaman çizelgesinde sürekli çubuk yerine sadece bu dönemler gösterilir
      events: [
        { label: "DEÜ EFES-2026", from: "2026-05-16", to: "2026-05-21" },
      ],
      description: {
        en: "Fully autonomous UAV that navigates with camera and AI alone — no GPS, GNSS or RF. I designed the flight controller board and firmware, and worked on the mission software and route algorithms. TÜBİTAK 2204-A: 1st in Ankara, 2nd in Turkey (2024); revised for EFES-2026.",
        tr: "GPS, GNSS ve RF olmadan yalnızca kamera ve yapay zekâ ile seyrüsefer yapan tam otonom İHA. Uçuş kontrol kartını ve yazılımını tasarladım; görev yazılımı ve rota algoritmalarında çalıştım. TÜBİTAK 2204-A Ankara 1.'si, Türkiye 2.'si (2024); EFES-2026 için revize edildi.",
      },
      image: "src/mission_planner.png",
      tags: ["ESP32", "OpenCV", "YOLO", "Jetson AGX Xavier", "Isaac Sim"],
      links: [
        { label: { en: "Test video", tr: "Test videosu" }, url: "https://youtu.be/Yv0EbvH2kHQ" },
        { label: { en: "Pre-flight test", tr: "Uçuş öncesi test" }, url: "https://www.youtube.com/watch?v=t9N1vGA8gYg" },
      ],
    },
    {
      title: { en: "THE GACA — Efficiency Challenge EV", tr: "THE GACA — Efficiency Challenge elektrikli aracı" },
      role: { en: "Electronics & power distribution · embedded software · telemetry · driver", tr: "Elektronik altyapı ve güç dağıtımı · gömülü yazılım · telemetri · pilot" },
      start: "2022-01", end: "2026-09",
      description: {
        en: "I built the vehicle's electronics infrastructure — power distribution, wiring harness and PCBs — plus its embedded software and telemetry system, with a Teensy 4.1 and an ESP32 working together. I was also the team's driver in 2023, 2025 and 2026. Four-time finalist with four special awards.",
        tr: "Aracın elektronik altyapısını (güç dağıtımı, tesisat, PCB'ler), gömülü yazılımını ve telemetri sistemini yaptım; Teensy 4.1 ve ESP32 bir arada çalışıyor. 2023, 2025 ve 2026'da takımın pilotuydum. 4 kez finalist, 4 özel ödül.",
      },
      image: "src/gacakart.jpg",
      tags: ["Teensy 4.1", "ESP32", "PCB", { en: "Telemetry", tr: "Telemetri" }],
    },
    {
      title: { en: "O GACA — Robotaxi", tr: "O GACA — Robotaksi" },
      image: "src/o_gaca_robotaksi.jpg",
      role: { en: "Embedded software · PCB · lane tracking", tr: "Gömülü yazılım · PCB · şerit takibi" },
      start: "2022-01", end: "2026-09",
      description: {
        en: "Original autonomous car: I did the embedded software and PCB design on ESP32, plus the lane tracking and decision-making algorithms. Five-time finalist as a high school team competing against universities; Best Team Spirit Award in 2026.",
        tr: "Özgün otonom araç: ESP32 ile gömülü yazılımı ve PCB tasarımını, şerit takibi ve karar algoritmasını yaptım. Üniversitelerle yarışan bir lise takımı olarak 5 kez finalist; 2026'da En İyi Takım Ruhu Ödülü.",
      },
      tags: ["ESP32", "PCB", "OpenCV", { en: "Lane tracking", tr: "Şerit takibi" }, "Isaac Sim"],
    },
    {
      title: { en: "SUBÜ EBABİL — Swarm UAV", tr: "SUBÜ EBABİL — Sürü İHA" },
      role: { en: "Embedded Linux · mesh networking · avionics", tr: "Gömülü Linux · mesh ağ · aviyonik" },
      start: "2025-09", end: "2026-09",
      description: {
        en: "Swarm UAV team. Encrypted Linux mesh networking (B.A.T.M.A.N. Advanced) between drones, avionics and power distribution, and Pixhawk–companion computer integration over MAVLink. TEKNOFEST 2026 Swarm UAV finalist.",
        tr: "Sürü İHA takımı. Dronlar arası şifreli Linux mesh ağı (B.A.T.M.A.N. Advanced), aviyonik ve güç dağıtımı, MAVLink ile Pixhawk–yardımcı bilgisayar entegrasyonu. TEKNOFEST 2026 Sürü İHA finalisti.",
      },
      tags: ["B.A.T.M.A.N.", "MAVLink", "Pixhawk", "Raspberry Pi 5", "ROS 2"],
    },
    {
      title: { en: "ARTEK GUIDO — Robotics in Industry", tr: "ARTEK GUIDO — Sanayide Robotik Uygulamalar" },
      role: { en: "Embedded software (STM32) · electronics", tr: "Gömülü yazılım (STM32) · elektronik altyapı" },
      start: "2025-09", end: "2026-09",
      description: {
        en: "Industrial robotics team. I built the STM32 embedded software and the robot's electronics infrastructure. TEKNOFEST 2026 Robotics in Industry finalist.",
        tr: "Endüstriyel robotik takımı. STM32 ile gömülü yazılımı ve robotun elektronik altyapısını yaptım. TEKNOFEST 2026 Sanayide Robotik Uygulamalar finalisti.",
      },
      tags: ["STM32", { en: "Embedded C", tr: "Gömülü C" }, { en: "Electronics", tr: "Elektronik" }],
    },
    {
      title: "allwrap",
      image: "src/allwrap.webp",
      role: { en: "Solo developer", tr: "Tek geliştirici" },
      start: "2026-12",
      description: {
        en: "A music statistics platform like stats.fm, but across platforms — YouTube Music, YouTube and Spotify — with very detailed stats.",
        tr: "stats.fm benzeri ama farklı platformları (YouTube Music, YouTube, Spotify) destekleyen, çok ayrıntılı istatistikler sunan müzik istatistik platformu.",
      },
      tags: ["JavaScript", "Python", "PWA"],
      links: [
        { label: { en: "Live", tr: "Canlı" }, url: "https://allwrap.duckdns.org" },
        { label: "GitHub", url: "https://github.com/redensy/allwrap" },
      ],
    },
  ],

  // Takım geçmişi (HLTV tarzı profil sayfasında kullanılır)
  // start/end: YYYY-MM (end yoksa hâlâ takımdasın)
  // names: aynı ekibin farklı yarışmalardaki adları (başarılardaki team alanı bunlardan biri olabilir)
  // logo: src/ içindeki görsel (yoksa baş harfler gösterilir)
  teams: [
    { name: "THE GACA", names: ["THE GACA", "O GACA"], display: "THE GACA / O GACA", logo: "src/gaca_logo.jpg", start: "2022-01", end: "2026-09", period: "2022 – 2026", role: { en: "Electronics & embedded software · driver", tr: "Elektronik altyapı ve gömülü yazılım · pilot" } },
    { name: "SUBÜ EBABİL", logo: "src/ebabil_logo.png", start: "2025-09", end: "2026-09", period: "2025 – 2026", role: { en: "Embedded Linux, mesh networking & avionics", tr: "Gömülü Linux, mesh ağ ve aviyonik" } },
    { name: "ARTEK GUIDO", logo: "src/artek_logo.jpg", start: "2025-09", end: "2026-09", period: "2025 – 2026", role: { en: "Embedded software (STM32) · electronics", tr: "Gömülü yazılım (STM32) · elektronik altyapı" } },
  ],

  // Eskiden yeniye sıralı; yeni başarıyı en alta ekle.
  // team: hangi takımla (isteğe bağlı) · certificates: sertifika PDF'leri (src/certs/ içinde)
  // project: takım dışı başarılar için ilgili proje (çizelgede o projenin satırında görünür)
  // series: zaman çizelgesinde aynı satıra düşecek yarışma (robotaxi, ec, ...)
  // events: her yılın finali — final: [ilk gün, son gün]
  // date: ödülün tarihi (çizelgedeki altın kupa) · her ödül ayrı satır, aynı yarışmanın finalistlikleri tek satır
  achievements: [
    {
      year: "2022",
      title: { en: "TEKNOFEST Agricultural Unmanned Ground Vehicle", tr: "TEKNOFEST Tarımsal İnsansız Kara Aracı" },
      result: { en: "Finalist", tr: "Finalist" },
      team: "THE GACA",
      certificates: [{ year: "2022", file: "src/certs/29047489262940.pdf" }],
    },
    {
      year: "2022",
      title: { en: "TEKNOFEST Efficiency Challenge", tr: "TEKNOFEST Efficiency Challenge" },
      result: { en: "Promotion & Dissemination Award", tr: "Tanıtım ve Yaygınlaştırma Ödülü" },
      team: "THE GACA",
      series: "ec",
      date: "2022-07-24",
    },
    {
      year: "2022–26",
      title: { en: "TEKNOFEST Robotaxi — Original Vehicle", tr: "TEKNOFEST Robotaksi — Özgün Araç" },
      result: { en: "Finalist 2022, 2023, 2024, 2025, 2026 · high school team", tr: "Finalist 2022, 2023, 2024, 2025, 2026 · lise takımı" },
      team: "O GACA",
      certificates: [{ year: "2022", file: "src/certs/97496562345003.pdf" }, { year: "2023", file: "src/certs/28403671176936.pdf" }, { year: "2024", file: "src/certs/85344722890278.pdf" }, { year: "2025", file: "src/certs/44187485356206.pdf" }, { year: "2026", file: "src/certs/43656500981449.pdf" }],
      series: "robotaxi",
      events: [
        { year: "2022", final: ["2022-07-25", "2022-07-29"] },
        { year: "2023", final: ["2023-04-10", "2023-04-13"] },
        { year: "2024", final: ["2024-08-20", "2024-08-23"] },
        { year: "2025", final: ["2025-08-10", "2025-08-13"] },
        { year: "2026", final: ["2026-08-23", "2026-08-26"] },
      ],
    },
    {
      year: "2022–25",
      title: { en: "TEKNOFEST Efficiency Challenge (High School)", tr: "TEKNOFEST Liseler Arası Efficiency Challenge" },
      result: { en: "Finalist 2022, 2023, 2025 · driver in 2023 and 2025", tr: "Finalist 2022, 2023, 2025 · 2023 ve 2025'te pilot" },
      team: "THE GACA",
      certificates: [{ year: "2022", file: "src/certs/35933091973806.pdf" }, { year: "2023", file: "src/certs/00620066922512.pdf" }, { year: "2025", file: "src/certs/40794956974703.pdf" }],
      series: "ec",
      events: [
        { year: "2022", final: ["2022-07-19", "2022-07-24"] },
        { year: "2023", final: ["2023-04-25", "2023-04-29"] },
        { year: "2025", final: ["2025-08-24", "2025-08-31"] },
      ],
    },
    {
      year: "2024",
      title: { en: "TÜBİTAK 2204-A — Ankara Regional Exhibition", tr: "TÜBİTAK 2204-A — Ankara Bölge Sergisi" },
      result: { en: "1st in Ankara region · Technological Design", tr: "Ankara Bölge 1.'si · Teknolojik Tasarım" },
      project: "TOLGA",
      date: "2024-03-07",
    },
    {
      year: "2024",
      title: { en: "TÜBİTAK 2204-A — National Final", tr: "TÜBİTAK 2204-A — Türkiye Finali" },
      result: { en: "2nd in Turkey · Technological Design", tr: "Türkiye 2.'si · Teknolojik Tasarım" },
      certificates: [{ year: "2024", file: "src/certs/tubitak_2204a_2024.pdf" }],
      project: "TOLGA",
      events: [{ year: "2024", final: ["2024-05-26", "2024-05-30"] }],
      date: "2024-05-30",
    },
    {
      year: "2025",
      title: { en: "TEKNOFEST Efficiency Challenge", tr: "TEKNOFEST Efficiency Challenge" },
      result: { en: "ADAS Function Development Award", tr: "ADAS Fonksiyon Geliştirme Ödülü" },
      team: "THE GACA",
      series: "ec",
      date: "2025-08-31",
    },
    {
      year: "2025",
      title: { en: "TEKNOFEST Efficiency Challenge", tr: "TEKNOFEST Efficiency Challenge" },
      result: { en: "Domestic Product Incentive Award", tr: "Yerli Ürün Teşvik Ödülü" },
      team: "THE GACA",
      series: "ec",
      date: "2025-08-31",
    },
    {
      year: "2025",
      title: { en: "TEKNOFEST Efficiency Challenge", tr: "TEKNOFEST Efficiency Challenge" },
      result: { en: "Special Jury Award", tr: "Kurul Özel Ödülü" },
      team: "THE GACA",
      series: "ec",
      date: "2025-08-31",
    },
    {
      year: "2026",
      title: { en: "TEKNOFEST Robotaxi", tr: "TEKNOFEST Robotaksi" },
      result: { en: "Best Team Spirit Award", tr: "En İyi Takım Ruhu Ödülü" },
      team: "O GACA",
      series: "robotaxi",
      date: "2026-08-26",
    },
    {
      year: "2026",
      title: { en: "TEKNOFEST Robotics in Industry", tr: "TEKNOFEST Sanayide Robotik Uygulamalar" },
      result: { en: "Finalist", tr: "Finalist" },
      team: "ARTEK GUIDO",
      certificates: [{ year: "2026", file: "src/certs/91784046355810.pdf" }],
      series: "robotics",
      events: [
        { year: "2026", final: ["2026-09-18", "2026-09-20"] },
      ],
    },
    {
      year: "2026",
      title: { en: "TEKNOFEST Swarm UAV", tr: "TEKNOFEST Sürü İHA" },
      result: { en: "Finalist", tr: "Finalist" },
      team: "SUBÜ EBABİL",
      certificates: [{ year: "2026", file: "src/certs/29574572451228.pdf" }],
      series: "swarm",
      events: [
        { year: "2026", final: ["2026-09-07", "2026-09-11"] },
      ],
    },
    {
      year: "2026",
      title: { en: "TEKNOFEST International EV Races — Electromobile", tr: "TEKNOFEST Uluslararası Elektrikli Araç Yarışları — Elektromobil" },
      note: { en: "From 2026 the Efficiency Challenge high school and international categories were merged into this race.", tr: "2026'dan itibaren Efficiency Challenge'ın lise ve uluslararası kategorileri bu yarışta birleşti." },
      result: { en: "Finalist · driver", tr: "Finalist · pilot" },
      team: "THE GACA",
      certificates: [{ year: "2026", file: "src/certs/65088703645506.pdf" }],
      series: "ec",
      events: [
        { year: "2026", final: ["2026-08-31", "2026-09-06"] },
      ],
    },
  ],

  interests: [
    { en: "Embedded systems & PCB design", tr: "Gömülü sistemler ve PCB tasarımı" },
    { en: "Autonomous vehicles & UAVs", tr: "Otonom araçlar ve İHA'lar" },
    { en: "Computer vision & GPS-free navigation", tr: "Bilgisayarlı görü ve GPS'siz seyrüsefer" },
    { en: "Power electronics & e-mobility", tr: "Güç elektroniği ve elektrikli mobilite" },
  ],

  // Sadece CV'de (cv.html) kullanılır
  cv: {
    summary: {
      en: "Electrical & Electronics Engineering student focused on embedded systems, PCB design and autonomous vehicles. Competed on TEKNOFEST teams from 2022 to 2026 — electric vehicles, autonomous cars and UAVs — building the electronics and embedded software.",
      tr: "Gömülü sistemler, PCB tasarımı ve otonom araçlara odaklanan Elektrik-Elektronik Mühendisliği öğrencisi. 2022–2026 yılları arasında TEKNOFEST takımlarında elektrikli araç, otonom araç ve İHA projelerinin elektroniğini ve gömülü yazılımını geliştirdim.",
    },
    education: [
      { period: "2025 –", title: { en: "B.Sc. Electrical & Electronics Engineering", tr: "Elektrik-Elektronik Mühendisliği (Lisans)" }, place: { en: "Sakarya University of Applied Sciences", tr: "Sakarya Uygulamalı Bilimler Üniversitesi" } },
      { period: "2021 – 2025", title: { en: "High school (science & mathematics)", tr: "Lise (sayısal)" }, place: "Zonguldak Borsa İstanbul Anadolu Lisesi" },
    ],
  },

  // Sertifikalar ve lisanslar (yarışma sertifikaları hariç). Belge PDF'i koyma: kişisel bilgi içeriyor.
  certifications: [
    {
      year: "2026",
      title: { en: "UAV Pilot License — İHA-1", tr: "İHA-1 Pilot Lisansı" },
      detail: { en: "Sport / Amateur · DGCA Türkiye (SHGM)", tr: "Sportif / Amatör · SHGM" },
    },
    {
      year: "2026",
      title: "IELTS Academic",
      detail: { en: "Overall 7.5 (CEFR C1) · Listening 8.5 · Reading 8.0 · Writing 7.0 · Speaking 7.0", tr: "Genel 7.5 (CEFR C1) · Dinleme 8.5 · Okuma 8.0 · Yazma 7.0 · Konuşma 7.0" },
    },
  ],

  skills: [
    { group: { en: "Programming", tr: "Programlama" }, items: "C, C++, Python, MATLAB, Bash" },
    { group: { en: "Embedded", tr: "Gömülü" }, items: "STM32 (HAL), ESP32, Teensy, Arduino, Pixhawk / MAVLink" },
    { group: { en: "Robotics & AI", tr: "Robotik ve yapay zekâ" }, items: "ROS 2, Isaac Sim, OpenCV, YOLO, PyTorch, Jetson" },
    { group: { en: "Electronics", tr: "Elektronik" }, items: "KiCad, EasyEDA, LTspice, Proteus" },
    { group: { en: "Systems", tr: "Sistem" }, items: "Linux, Git, Qt, SSH, B.A.T.M.A.N. mesh" },
    { group: { en: "Languages", tr: "Diller" }, items: { en: "Turkish (native), English (C1 · IELTS 7.5), German (A1)", tr: "Türkçe (ana dil), İngilizce (C1 · IELTS 7.5), Almanca (A1)" } },
  ],

  links: [
    { label: "GitHub", url: "https://github.com/redensy" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/omerelikalfa" },
    { label: "omerelikalfa078@gmail.com", url: "mailto:omerelikalfa078@gmail.com" },
    { label: { en: "CV (PDF)", tr: "Özgeçmiş (PDF)" }, url: { en: "src/cv/Omer_Elikalfa_CV.pdf", tr: "src/cv/Omer_Elikalfa_CV_TR.pdf" } },
  ],

  // Gizli söz — sayfada görünmez, sadece seçilince belli olur.
  footer: "Soruyor \"İyi misin?\" Ayıpsın, fevkaladeyim!",
};
