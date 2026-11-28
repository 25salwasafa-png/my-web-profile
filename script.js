// Seleksi elemen DOM menggunakan getElementById dan querySelector
const btnSapa = document.getElementById("btn-sapa");
const pesanDinamis = document.querySelector("#pesan-dinamis");
const filterButtons = document.querySelectorAll(".filter-btn");
const skillItems = document.querySelectorAll(".skill-item");

// Event Handler untuk tombol sambutan
function tampilkanSambutan() {
    if (pesanDinamis.textContent === "") {
        pesanDinamis.textContent = "Terima kasih telah mengunjungi portofolio profesional Salwa Naurah Safa. Siap berkolaborasi dalam pengembangan perangkat lunak.";
        btnSapa.textContent = "Sembunyikan Pesan";
    } else {
        pesanDinamis.textContent = "";
        btnSapa.textContent = "Tampilkan Pesan Sambutan";
    }
}

// Daftarkan Event Listener pada tombol sambutan
btnSapa.addEventListener("click", tampilkanSambutan);

// Fitur interaktif filter kategori keahlian
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        // Hapus kelas active dari semua tombol
        filterButtons.forEach(btn => btn.classList.remove("active"));
        // Tambahkan kelas active ke tombol yang diklik
        this.classList.add("active");

        const kategoriDipilih = this.getAttribute("data-category");

        skillItems.forEach(function(item) {
            const kategoriItem = item.getAttribute("data-category");
            if (kategoriDipilih === "all" || kategoriDipilih === kategoriItem) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});