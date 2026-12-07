const bgMusic = document.getElementById("bg-music");
const btnMusic = document.getElementById("btn-music");
const iconPlay = document.getElementById("icon-play");
const iconMute = document.getElementById("icon-mute");
let sedangDiputar = false;

// 1. Dijalankan saat tombol "Buka Undangan" ditekan
function bukaUndangan() {
  // Scroll halus ke section opening
  document.getElementById("opening").scrollIntoView({ behavior: "smooth" });

  // Munculkan tombol musik melayang
  btnMusic.classList.remove("hidden");

  // Mulai putar musik
  bgMusic
    .play()
    .then(() => {
      sedangDiputar = true;
      iconPlay.classList.remove("hidden");
      iconMute.classList.add("hidden");
    })
    .catch((err) => {
      console.log("Audio gagal diputar otomatis:", err);
    });
}

// 2. Dijalankan saat tombol melayang di pojok diklik (Pause / Play)
function toggleMusik() {
  if (sedangDiputar) {
    bgMusic.pause();
    sedangDiputar = false;
    iconPlay.classList.add("hidden");
    iconMute.classList.remove("hidden");
  } else {
    bgMusic.play();
    sedangDiputar = true;
    iconPlay.classList.remove("hidden");
    iconMute.classList.add("hidden");
  }
}

function salinTeks(elementId, tombol) {
  const nomorRekening = document.getElementById(elementId).textContent.trim();

  // Fungsi untuk mengubah tampilan tombol setelah berhasil
  function tampilkanBerhasil() {
    const spanTeks = tombol.querySelector("span");
    const teksAsli = spanTeks.textContent;
    spanTeks.textContent = "Berhasil Disalin!";

    // Ganti warna latar dan teks secara bergantian
    tombol.classList.remove("text-espresso");
    tombol.classList.add("bg-espresso", "text-cream");

    setTimeout(() => {
      spanTeks.textContent = teksAsli;
      tombol.classList.remove("bg-espresso", "text-cream");
      tombol.classList.add("text-espresso");
    }, 2000);
  }

  // Metode cadangan (bekerja di file://, HTTP, dan In-App Browser HP)
  function salinCadangan(teks) {
    const textarea = document.createElement("textarea");
    textarea.value = teks;
    // Mencegah layar HP auto-zoom atau melompat saat elemen dibuat
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.opacity = "0";
    textarea.setAttribute("readonly", "");

    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, 99999); // Khusus untuk iOS / iPhone

    try {
      const berhasil = document.execCommand("copy");
      if (berhasil) {
        tampilkanBerhasil();
      } else {
        alert("Gagal menyalin otomatis. Silakan salin manual: " + teks);
      }
    } catch (err) {
      alert("Silakan salin manual: " + teks);
    }

    document.body.removeChild(textarea);
  }

  // Cek apakah HTTPS / Clipboard API tersedia
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(nomorRekening)
      .then(tampilkanBerhasil)
      .catch(() => salinCadangan(nomorRekening));
  } else {
    salinCadangan(nomorRekening);
  }
}
const formRsvp = document.getElementById("form-rsvp");
const daftarUcapan = document.getElementById("daftar-ucapan");
const jumlahUcapanEl = document.getElementById("jumlah-ucapan");

formRsvp.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const kehadiran = document.getElementById("kehadiran").value;
  const ucapan = document.getElementById("ucapan").value.trim();

  if (!nama || !ucapan) return;

  // Warna badge status kehadiran
  const badgeClass =
    kehadiran === "Hadir"
      ? "bg-espresso text-cream"
      : "bg-espresso/20 text-espresso";

  // Buat elemen kartu ucapan baru
  const card = document.createElement("div");
  card.className =
    "p-4 rounded-2xl bg-sand/20 border border-espresso/10 flex flex-col gap-1.5";
  card.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <h4 class="font-serif font-semibold text-base text-espresso"></h4>
            <span class="text-[10px] font-medium px-2.5 py-0.5 rounded-full ${badgeClass}"></span>
          </div>
          <p class="text-xs leading-relaxed text-espresso/85"></p>
        `;

  // Isi teks dengan aman (mencegah XSS)
  card.querySelector("h4").textContent = nama;
  card.querySelector("span").textContent = kehadiran;
  card.querySelector("p").textContent = ucapan;

  // Tambahkan ke paling atas daftar & perbarui hitungan
  daftarUcapan.prepend(card);
  jumlahUcapanEl.textContent = daftarUcapan.children.length;

  // Reset form setelah terkirim
  formRsvp.reset();
});
