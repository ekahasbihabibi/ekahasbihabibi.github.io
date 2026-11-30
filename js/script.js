 <script>
    // Urutan pasangan terjemahan: [bahasa Inggris, bahasa Indonesia].
    const translations = [
      ["Certification", "Sertifikasi"],
      ["About", "Tentang"],
      ["Projects", "Proyek"],
      ["Skills", "Keahlian"],
      ["Experience", "Pengalaman"],
      ["Experiences", "Pengalaman"],
      ["Education", "Pendidikan"],
      ["Resume", "Resume"],
      ["Contact", "Kontak"],
      ["👋 Hi, There!", "👋 Halo!"],
      ["I'm Eka", "Saya Eka"],
      ["Information System Student · Web Developer · UI/UX · Data Analyst", "Lulusan Sistem Informasi · Web Developer · UI/UX · Analis Data"],
      ["Information Systems graduate with hands-on experience in web application development, system analysis, and project documentation. I am passionate about building reliable, user-focused digital solutions through structured problem-solving, clean interfaces, and data-driven thinking.", "Lulusan Sistem Informasi dengan pengalaman langsung dalam pengembangan aplikasi web, analisis sistem, dan dokumentasi proyek. Saya antusias membangun solusi digital yang andal dan berorientasi pada pengguna melalui pemecahan masalah yang terstruktur, antarmuka yang bersih, dan pemikiran berbasis data."],
      ["Get in Touch →", "Hubungi Saya →"],
      ["↓ Download CV", "↓ Unduh CV"],
      ["Languages and technologies", "Bahasa dan teknologi"],
      ["Design and productivity", "Desain dan produktivitas"],
      ["Selected public projects", "Beberapa proyek publik"],
      ["📍 Decision Support System", "📍 Decision Support System"],
      ["Developed a web-based decision support system integrated with a Geographic Information System (GIS) to recommend cafés and the most affordable menu items in Medan Timur. Key features include café location mapping, geographic data visualization on interactive digital maps, and shortest-path routing using Dijkstra’s algorithm.", "Mengembangkan sistem pendukung keputusan berbasis web yang terintegrasi dengan Sistem Informasi Geografis (GIS) untuk merekomendasikan kafe dan menu termurah di wilayah Medan Timur. Fitur utama meliputi pemetaan lokasi kafe, visualisasi data geografis pada peta digital interaktif, serta pencarian rute terpendek menggunakan algoritma Dijkstra."],
      ["🌐 Team Project", "🌐 Team Project"],
      ["Collaborative web development project built with a team as part of foundational web programming coursework.", "Proyek pengembangan web kolaboratif yang dibuat bersama tim sebagai bagian dari mata kuliah dasar pemrograman web."],
      ["🗂️ Document Management System", "🗂️ Document Management System"],
      ["Correspondence Archive Information System", "Sistem Informasi Arsip Surat"],
      ["A web-based information system for managing incoming and outgoing correspondence, organizing document records, and simplifying archive searches.", "Sistem informasi berbasis web untuk mengelola surat masuk dan keluar, menata catatan dokumen, serta mempermudah pencarian arsip."],
      ["📱 Mobile Application", "📱 Aplikasi Mobile"],
      ["A Flutter mobile learning app with study modules, interactive quizzes, flashcards, schedules, learning goals, and leaderboards. Includes account registration, login, and user profiles backed by PHP and MySQL.", "Aplikasi belajar mobile berbasis Flutter dengan modul belajar, kuis interaktif, flashcard, jadwal, target belajar, dan leaderboard. Dilengkapi pendaftaran akun, login, serta profil pengguna dengan backend PHP dan MySQL."],
      ["🏋️ Rule-Based Web Application", "🏋️ Rule-Based Web Application"],
      ["Gym Recommendation Rule-Based System", "Sistem Rekomendasi Gym Berbasis Aturan"],
      ["A Laravel-based web application that applies rule-based logic to provide gym-related recommendations based on user criteria and input.", "Aplikasi web berbasis Laravel yang menerapkan logika berbasis aturan untuk memberikan rekomendasi gym berdasarkan kriteria dan masukan pengguna."],
      ["📁 Full-Stack Web Application", "📁 Aplikasi Web Full-Stack"],
      ["A web application for managing correspondence agendas, recording attendance, and uploading or downloading supporting documents. Includes a Bootstrap dashboard and a NestJS REST API documented with Swagger.", "Aplikasi web untuk mengelola agenda surat, mencatat kehadiran, serta mengunggah dan mengunduh dokumen pendukung. Dilengkapi dashboard Bootstrap dan REST API NestJS dengan dokumentasi Swagger."],
      ["🔄 Backend REST API", "🔄 REST API Backend"],
      ["A REST API for user accounts, balances, and transfers. Uses PostgreSQL transactions and row locking to keep balance updates atomic, with idempotency to prevent duplicate transfers on retries and JWT for authentication.", "REST API untuk akun pengguna, saldo, dan transfer. Menggunakan transaksi PostgreSQL dan penguncian baris agar perubahan saldo berlangsung secara atomik, serta idempotensi untuk mencegah transfer ganda saat permintaan diulang dan JWT untuk autentikasi."],
      ["View on GitHub →", "Lihat di GitHub →"],
      ["Organizational and internship experience", "Pengalaman organisasi dan magang"],
      ["Construction Staff Intern", "Construction Staff Intern"],
      ["Prepared and organized administrative documents for projects and partner management.", "Menyiapkan dan menata dokumen administrasi untuk proyek serta pengelolaan mitra."],
      ["Handled BACT / Commissioning Test Reports as part of final project documentation.", "Menangani BACT / Commissioning Test Reports sebagai bagian dari dokumentasi akhir proyek."],
      ["Managed documentation for 43 partner companies using Microsoft Excel and Google Spreadsheet.", "Mengelola dokumentasi 43 perusahaan mitra menggunakan Microsoft Excel dan Google Spreadsheet."],
      ["Coordinated with team to ensure documents met standards and were properly accessible.", "Berkoordinasi dengan tim untuk memastikan dokumen memenuhi standar dan dapat diakses dengan baik."],
      ["Active Contributor / Event Support Team", "Kontributor Aktif / Tim Pendukung Acara"],
      ["Designed promotional materials including webinar flyers for a Data Science event.", "Mendesain materi promosi, termasuk flyer webinar untuk acara Data Science."],
      ["Participated in community outreach program in Telaga Jernih Village, Binjai.", "Berpartisipasi dalam program pengabdian masyarakat di Desa Telaga Jernih, Binjai."],
      ["Managed event technical setup including infocus, sound system, and media.", "Mengelola kebutuhan teknis acara, termasuk proyektor, sound system, dan media."],
      ["Educational background", "Latar belakang pendidikan"],
      ["Key information about education, location, languages, and areas of interest.", "Informasi utama tentang pendidikan, lokasi, bahasa, dan bidang minat."],
      ["Bachelor of Science in Information System", "Sarjana Sistem Informasi"],
      ["Focus: System Development, UI/UX, IT Project Management, Data Analysis", "Fokus: Pengembangan Sistem, UI/UX, Manajemen Proyek TI, Analisis Data"],
      ["Personal Info", "Informasi Pribadi"],
      ["Location: Medan, Indonesia", "Lokasi: Medan, Indonesia"],
      ["Languages: Indonesian, English", "Bahasa: Indonesia, Inggris"],
      ["Competency Certifications & Licenses", "Sertifikasi Kompetensi dan Lisensi"],
      ["Competency certificates, workshops, and training.", "Sertifikat kompetensi, workshop, dan pelatihan."],
      ["Junior Web Programmer", "Junior Web Programmer"],
      ["E-Commerce Web Development Fundamentals", "Dasar Pengembangan Web E-COMMERCE"],
      ["Workshop Data Science", "Data Science Workshop"],
      ["DevOps Fundamentals", "Dasar-Dasar DevOps"],
      ["Introduction to Computer Programming", "Mengenal Pemograman Komputer"],
      ["Text Editor Class", "Kelas Text Editor"],
      ["Community Service Program", "Kuliah Kerja Nyata"],
      ["Let's build something useful together.", "Mari membangun sesuatu yang bermanfaat bersama."],
      ["I am open to project collaborations in Web Development, Software Engineering, information systems development, system analysis, and the creation of useful, user-focused digital solutions.", "Saya terbuka untuk kolaborasi proyek dalam bidang Web Development, Software Engineering, pengembangan sistem informasi, analisis sistem, serta pembuatan solusi digital yang bermanfaat dan berorientasi pada pengguna."],
      ["✉ Email", "✉ Email"]
    ];

    const languageNodes = [];
    const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

    while (textWalker.nextNode()) {
      const node = textWalker.currentNode;
      const normalizedText = node.nodeValue.trim().replace(/\s+/g, " ");
      const translation = translations.find(([en, id]) => en === normalizedText || id === normalizedText);

      if (translation) {
        languageNodes.push({
          node,
          en: translation[0],
          id: translation[1],
          leading: node.nodeValue.match(/^\s*/)[0],
          trailing: node.nodeValue.match(/\s*$/)[0]
        });
      }
    }

    function setLanguage(language) {
      const selectedLanguage = language === "en" ? "en" : "id";

      languageNodes.forEach((item) => {
        item.node.nodeValue = item.leading + item[selectedLanguage] + item.trailing;
      });

      document.documentElement.lang = selectedLanguage;
      languageSelect.value = selectedLanguage;
      languageSelect.setAttribute("aria-label", selectedLanguage === "id" ? "Pilih bahasa" : "Select language");
      document.title = selectedLanguage === "en"
        ? "Eka Hasbi Habibi - Portfolio"
        : "Eka Hasbi Habibi - Portofolio";
    }

    const languageSelect = document.getElementById("languageSelect");
    languageSelect.addEventListener("change", (event) => setLanguage(event.target.value));
    setLanguage("id");

    const revealEls = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => observer.observe(el));

    let gymSlideIndex = 0;

function moveGymSlider(arah) {
  const slider = document.getElementById("gymSlider");
  const track = slider.querySelector(".project-slider-track");
  const slides = slider.querySelectorAll(".project-slide");
  const counter = document.getElementById("gymCounter");

  gymSlideIndex =
    (gymSlideIndex + arah + slides.length) % slides.length;

  track.style.transform =
    `translateX(-${gymSlideIndex * 100}%)`;

  counter.textContent = gymSlideIndex + 1;
}

    let archiveSlideIndex = 0;

function moveArchiveSlider(arah) {
  const slider = document.getElementById("archiveSlider");
  const track = slider.querySelector(".project-slider-track");
  const slides = slider.querySelectorAll(".project-slide");
  const counter = document.getElementById("archiveCounter");

  archiveSlideIndex =
    (archiveSlideIndex + arah + slides.length) % slides.length;

  track.style.transform =
    `translateX(-${archiveSlideIndex * 100}%)`;

  counter.textContent = archiveSlideIndex + 1;
}

    let studyBuddySlideIndex = 0;

function moveStudyBuddySlider(arah) {
  const slider = document.getElementById("studyBuddySlider");
  const track = slider.querySelector(".project-slider-track");
  const slides = slider.querySelectorAll(".project-slide");
  const counter = document.getElementById("studyBuddyCounter");

  studyBuddySlideIndex =
    (studyBuddySlideIndex + arah + slides.length) % slides.length;

  track.style.transform =
    `translateX(-${studyBuddySlideIndex * 100}%)`;

  counter.textContent = studyBuddySlideIndex + 1;
}

    let cafeSlideIndex = 0;

function moveCafeSlider(arah) {
  const slider = document.getElementById("cafeSlider");
  const track = slider.querySelector(".project-slider-track");
  const slides = slider.querySelectorAll(".project-slide");
  const counter = document.getElementById("cafeCounter");

  cafeSlideIndex =
    (cafeSlideIndex + arah + slides.length) % slides.length;

  track.style.transform =
    `translateX(-${cafeSlideIndex * 100}%)`;

  counter.textContent = cafeSlideIndex + 1;
}

    let teamESlideIndex = 0;

function moveTeamESlider(arah) {
  const slider = document.getElementById("teamESlider");
  const track = slider.querySelector(".project-slider-track");
  const slides = slider.querySelectorAll(".project-slide");
  const counter = document.getElementById("teamECounter");

  teamESlideIndex =
    (teamESlideIndex + arah + slides.length) % slides.length;

  track.style.transform =
    `translateX(-${teamESlideIndex * 100}%)`;

  counter.textContent = teamESlideIndex + 1;
}

const certificateViewport = document.getElementById("certificateViewport");
const certificateTrack = document.querySelector(".certificate-track");
const originalCertificateSlides = Array.from(document.querySelectorAll(".certificate-slide"));
const certificateCounter = document.getElementById("certificateCounter");
const certificateTotal = document.getElementById("certificateTotal");
const certificateCloneCount = 3;
let certificatePosition = certificateCloneCount;
let certificateAnimating = false;

certificateTotal.textContent = originalCertificateSlides.length;

const firstCertificateClones = originalCertificateSlides
  .slice(0, certificateCloneCount)
  .map((slide) => slide.cloneNode(true));

const lastCertificateClones = originalCertificateSlides
  .slice(-certificateCloneCount)
  .map((slide) => slide.cloneNode(true));

lastCertificateClones.reverse().forEach((slide) => {
  slide.setAttribute("aria-hidden", "true");
  certificateTrack.prepend(slide);
});

firstCertificateClones.forEach((slide) => {
  slide.setAttribute("aria-hidden", "true");
  certificateTrack.append(slide);
});

function certificateStep() {
  const firstSlide = certificateTrack.querySelector(".certificate-slide");
  return firstSlide.offsetWidth + parseFloat(getComputedStyle(certificateTrack).columnGap || 0);
}

function logicalCertificateIndex() {
  const total = originalCertificateSlides.length;
  return ((certificatePosition - certificateCloneCount) % total + total) % total;
}

function updateCertificatePosition(animate = true) {
  certificateTrack.style.transition = animate ? "transform 0.45s ease" : "none";
  certificateTrack.style.transform = `translateX(-${certificatePosition * certificateStep()}px)`;
  certificateCounter.textContent = logicalCertificateIndex() + 1;
}

function scrollCertificates(arah) {
  if (certificateAnimating) return;
  certificateAnimating = true;
  certificatePosition += arah;
  updateCertificatePosition(true);
}

certificateTrack.addEventListener("transitionend", () => {
  const total = originalCertificateSlides.length;

  if (certificatePosition >= certificateCloneCount + total) {
    certificatePosition -= total;
    updateCertificatePosition(false);
  } else if (certificatePosition < certificateCloneCount) {
    certificatePosition += total;
    updateCertificatePosition(false);
  }

  certificateAnimating = false;
});

window.addEventListener("resize", () => updateCertificatePosition(false));
updateCertificatePosition(false);
  </script>
<script>
  document.querySelectorAll("[data-screenshot-slider]").forEach(async (slider) => {
    const track = slider.querySelector(".project-slider-track");
    const slides = [...track.querySelectorAll(".project-slide")];

    await Promise.all(slides.map(async (slide) => {
      try {
        await slide.querySelector("img").decode();
      } catch {
        slide.remove();
      }
    }));

    const availableSlides = [...track.querySelectorAll(".project-slide")];
    const total = availableSlides.length;
    if (total === 0) return;

    const previous = slider.querySelector(".project-prev");
    const next = slider.querySelector(".project-next");
    const counter = slider.querySelector(".project-counter");
    let index = 0;

    function showSlide() {
      track.style.transform = `translateX(-${index * 100}%)`;
      counter.textContent = `${index + 1} / ${total}`;
      availableSlides.forEach((slide, position) => {
        slide.inert = position !== index;
      });
    }

    previous.style.display = next.style.display = counter.style.display =
      total === 1 ? "none" : "";
    previous.addEventListener("click", () => {
      index = (index - 1 + total) % total;
      showSlide();
    });
    next.addEventListener("click", () => {
      index = (index + 1) % total;
      showSlide();
    });
    showSlide();
    slider.hidden = false;
  });
</script>
<script>
  const music = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicToggle");

  music.volume = 0.3;

  function removeListeners() {
    document.removeEventListener("click", startMusic);
    document.removeEventListener("keydown", startMusic);
    document.removeEventListener("touchend", startMusic);
  }

  function startMusic() {
    music.play()
      .then(removeListeners)
      .catch(() => {});
  }

  // Autoplay ketika website dibuka
  window.addEventListener("load", startMusic);

  // Alternatif jika autoplay diblokir
  document.addEventListener("click", startMusic);
  document.addEventListener("keydown", startMusic);
  document.addEventListener("touchend", startMusic);

  // Tombol Play dan Pause
  musicBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    removeListeners();

    if (music.paused) {
      startMusic();
    } else {
      music.pause();
    }
  });

  music.addEventListener("play", () => {
    musicBtn.innerHTML = "❚❚";
    musicBtn.classList.add("playing");
    musicBtn.title = "Pause music";
    musicBtn.setAttribute("aria-label", "Pause music");
  });

  music.addEventListener("pause", () => {
    musicBtn.innerHTML = "♫";
    musicBtn.classList.remove("playing");
    musicBtn.title = "Play music";
    musicBtn.setAttribute("aria-label", "Play music");
  });
</script>
