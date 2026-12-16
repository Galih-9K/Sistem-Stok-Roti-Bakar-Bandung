/* =========================================
   PENYIMPANAN DATA (localStorage)
   Data tersimpan di browser perangkat ini.
========================================= */

const KUNCI_PENYIMPANAN = "rotiBakarStok.v2";

/* Data awal, dipakai hanya saat penyimpanan masih kosong.
   Silakan ubah sesuai menu asli. */
const DATA_AWAL = [
    { id: 1, nama: "Melon + Melon",                    harga: 13000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 2, nama: "Anggur + Anggur",                  harga: 13000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 3, nama: "Nanas + Nanas",                    harga: 13000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 4, nama: "Strowberry + Strowberry",          harga: 13000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 5, nama: "Anggur + Strowberry",              harga: 13000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 6, nama: "Strowberry + Melon",               harga: 13000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 7, nama: "Strowberry + Nanas",               harga: 13000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 8, nama: "Coklat + Coklat",                  harga: 15000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 9, nama: "Coklat + Melon",                   harga: 15000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 10, nama: "Coklat + Nanas",                   harga: 15000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 11, nama: "Coklat + Strowberry",              harga: 15000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 12, nama: "Coklat + Kacang",                  harga: 15000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 13, nama: "Coklat + Anggur",                  harga: 15000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 14, nama: "Coklat + Durian",                  harga: 16000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 15, nama: "Coklat + Greentea",                harga: 16000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 16, nama: "Coklat + Pisang",                  harga: 16000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 17, nama: "Coklat + Vanila",                  harga: 16000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 18, nama: "Keju + Coklat",                    harga: 17000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 19, nama: "Keju + Nanas",                     harga: 17000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 20, nama: "Keju + Melon",                     harga: 17000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 21, nama: "Keju + Anggur",                    harga: 17000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 22, nama: "Keju + Strowberry",                harga: 17000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 23, nama: "Keju + Vanila",                    harga: 17000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 24, nama: "Keju + Durian",                    harga: 18000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 25, nama: "Keju + Kacang",                    harga: 18000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 26, nama: "Keju + Pisang",                    harga: 18000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 27, nama: "Keju + Greentea",                  harga: 20000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 28, nama: "Keju + Keju",                      harga: 20000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 29, nama: "Keju + Anggur + Coklat",           harga: 20000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 30, nama: "Keju + Kacang + Coklat",           harga: 20000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 31, nama: "Durian + Durian",                  harga: 20000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 32, nama: "Keju + Strowberry + Coklat",       harga: 20000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 33, nama: "Keju + Coklat + Durian",           harga: 22000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 34, nama: "Keju + Pisang + Durian + Coklat",  harga: 24000, stok: 20, batas_minimum: 5, tipe: "menu" },
    { id: 35, nama: "Extra Keju",                       harga: 4000, stok: 20, batas_minimum: 5, tipe: "topping" },
    { id: 36, nama: "Extra Oreo",                       harga: 4000, stok: 20, batas_minimum: 5, tipe: "topping" },
    { id: 37, nama: "Extra Greentea",                   harga: 4000, stok: 20, batas_minimum: 5, tipe: "topping" }
];

function muatData() {

    try {

        const teks = localStorage.getItem(KUNCI_PENYIMPANAN);

        if (teks) {

            const hasil = JSON.parse(teks);

            if (Array.isArray(hasil)) {

                return hasil;

            }

        }

    } catch (error) {

        console.error("Gagal membaca penyimpanan:", error);

    }

    return DATA_AWAL.map(function(item) {

        return Object.assign({}, item);

    });

}

function simpanData() {

    try {

        localStorage.setItem(
            KUNCI_PENYIMPANAN,
            JSON.stringify(semuaData)
        );

    } catch (error) {

        console.error("Gagal menyimpan data:", error);

        alert("Data tidak dapat disimpan di browser ini.");

    }

}


/* =========================================
   DATA
========================================= */

let semuaData = muatData();

let filterAktif = "Semua";

let kataKunci = "";


function ambilMenu() {

    return semuaData.filter(function(item) {

        return item.tipe === "menu";

    });

}

function ambilTopping() {

    return semuaData.filter(function(item) {

        return item.tipe === "topping";

    });

}

function cariItem(id) {

    return semuaData.find(function(item) {

        return String(item.id) === String(id);

    });

}

function stokRendah(item) {

    return Number(item.stok) <= Number(item.batas_minimum);

}


/* =========================================
   HELPER
========================================= */

function esc(teks) {

    return String(teks == null ? "" : teks)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

}

function pesanKosong(teks) {

    return '<div class="pesan-kosong">' + esc(teks) + '</div>';

}

function rupiah(angka) {

    return Number(angka).toLocaleString("id-ID");

}


/* =========================================
   RINGKASAN
========================================= */

function updateRingkasan() {

    const menu = ambilMenu();

    let totalStok = 0;

    let jumlahHampirHabis = 0;

    menu.forEach(function(item) {

        totalStok += Number(item.stok);

        if (stokRendah(item)) {

            jumlahHampirHabis++;

        }

    });

    document.getElementById("totalMenu").textContent = menu.length;

    document.getElementById("totalStok").textContent = totalStok;

    document.getElementById("stokHabis").textContent = jumlahHampirHabis;

}


/* =========================================
   TAMPILKAN MENU
========================================= */

function tampilkanMenu() {

    const daftarMenu = document.getElementById("daftarMenu");

    if (!daftarMenu) {

        return;

    }

    daftarMenu.innerHTML = "";

    const menu = ambilMenu();


    /* FILTER */

    const menuTampil = menu.filter(function(item) {

        if (filterAktif === "Aman" && stokRendah(item)) {

            return false;

        }

        if (filterAktif === "Rendah" && !stokRendah(item)) {

            return false;

        }

        if (
            !String(item.nama || "")
                .toLowerCase()
                .includes(kataKunci.toLowerCase())
        ) {

            return false;

        }

        return true;

    });


    updateRingkasan();


    if (menuTampil.length === 0) {

        daftarMenu.innerHTML = pesanKosong(
            menu.length === 0
                ? "Belum ada menu. Klik tombol + Tambah Menu untuk menambahkan."
                : "Tidak ada menu yang cocok dengan filter atau pencarian."
        );

        return;

    }


    /* KELOMPOKKAN BERDASARKAN HARGA */

    const kelompokHarga = {};

    menuTampil.forEach(function(item) {

        if (!kelompokHarga[item.harga]) {

            kelompokHarga[item.harga] = [];

        }

        kelompokHarga[item.harga].push(item);

    });


    Object.keys(kelompokHarga)

        .sort(function(a, b) {

            return Number(a) - Number(b);

        })

        .forEach(function(harga) {

            const group = document.createElement("div");

            group.className = "price-group";

            group.innerHTML = `

                <div class="price-title">

                    <div class="price-badge">
                        Rp ${rupiah(harga)}
                    </div>

                    <div class="price-line"></div>

                </div>

                <div class="menu-container"></div>

            `;

            daftarMenu.appendChild(group);

            const container = group.querySelector(".menu-container");

            kelompokHarga[harga].forEach(function(item) {

                const card = document.createElement("div");

                card.className = "menu";

                card.setAttribute("data-id", item.id);

                const rendah = stokRendah(item);

                if (rendah) {

                    card.classList.add("merah");

                }

                card.innerHTML = `

                    <h3>
                        ${esc(item.nama)}
                    </h3>

                    <p class="harga">
                        Rp ${rupiah(item.harga)}
                    </p>

                    <div class="stok">

                        <span>
                            Stok
                        </span>

                        <strong id="stok-${esc(item.id)}">
                            ${esc(item.stok)}
                        </strong>

                    </div>

                    <p class="status" id="status-${esc(item.id)}">
                        ${rendah ? "⚠ STOK HAMPIR HABIS" : "✓ STOK AMAN"}
                    </p>

                    <div class="tombol">

                        <button
                            type="button"
                            class="kurang"
                            onclick="ubahStok('${esc(item.id)}', -1)"
                        >
                            − Kurangi
                        </button>

                        <button
                            type="button"
                            class="tambah"
                            onclick="ubahStok('${esc(item.id)}', 1)"
                        >
                            + Tambah
                        </button>

                    </div>

                `;

                container.appendChild(card);

            });

        });

}


/* =========================================
   TAMPILKAN EXTRA TOPPING
========================================= */

function tampilkanExtraTopping() {

    const container = document.getElementById("extraToppingList");

    if (!container) {

        return;

    }

    container.innerHTML = "";

    const topping = ambilTopping();

    if (topping.length === 0) {

        container.innerHTML = pesanKosong("Belum ada data topping.");

        return;

    }

    topping.forEach(function(item) {

        const rendah = stokRendah(item);

        const card = document.createElement("div");

        card.className = "topping-card";

        card.setAttribute("data-id", item.id);

        if (rendah) {

            card.classList.add("merah");

        }

        card.innerHTML = `

            <p class="topping-nama">
                ${esc(item.nama)}
            </p>

            <p class="topping-harga">
                Rp ${rupiah(item.harga)}
            </p>

            <div class="topping-stok">

                <span>
                    Stok
                </span>

                <strong id="topping-stok-${esc(item.id)}">
                    ${esc(item.stok)}
                </strong>

            </div>

            <p class="topping-status" id="topping-status-${esc(item.id)}">
                ${rendah ? "⚠ STOK HAMPIR HABIS" : "✓ STOK AMAN"}
            </p>

            <div class="topping-tombol">

                <button
                    type="button"
                    class="topping-kurang"
                    onclick="ubahStok('${esc(item.id)}', -1)"
                >
                    − Kurangi
                </button>

                <button
                    type="button"
                    class="topping-tambah"
                    onclick="ubahStok('${esc(item.id)}', 1)"
                >
                    + Tambah
                </button>

            </div>

        `;

        container.appendChild(card);

    });

}


/* =========================================
   UBAH STOK (MENU & TOPPING)
========================================= */

function ubahStok(id, selisih) {

    const item = cariItem(id);

    if (!item) {

        return;

    }

    const stokBaru = Number(item.stok) + selisih;

    if (stokBaru < 0) {

        return;

    }

    item.stok = stokBaru;

    simpanData();

    if (item.tipe === "topping") {

        tampilkanExtraTopping();

    } else {

        perbaruiKartuMenu(item);

        updateRingkasan();

    }

}

function perbaruiKartuMenu(item) {

    const stokElement = document.getElementById("stok-" + item.id);

    const statusElement = document.getElementById("status-" + item.id);

    const card = document.querySelector('.menu[data-id="' + item.id + '"]');

    if (!stokElement || !statusElement || !card) {

        return;

    }

    stokElement.textContent = item.stok;

    if (stokRendah(item)) {

        card.classList.add("merah");

        statusElement.textContent = "⚠ STOK HAMPIR HABIS";

    } else {

        card.classList.remove("merah");

        statusElement.textContent = "✓ STOK AMAN";

    }

}


/* =========================================
   FILTER
========================================= */

function filterMenu(filter, tombol) {

    filterAktif = filter;

    document
        .querySelectorAll(".kategori-btn")
        .forEach(function(button) {

            button.classList.remove("aktif");

        });

    tombol.classList.add("aktif");

    tampilkanMenu();

}


/* =========================================
   SEARCH
========================================= */

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function() {

        kataKunci = this.value;

        tampilkanMenu();

    });

}


/* =========================================
   BUKA / TUTUP FORM
========================================= */

function bukaForm() {

    document.getElementById("modal").classList.add("aktif");

}

function tutupForm() {

    document.getElementById("modal").classList.remove("aktif");

}


/* =========================================
   TAMBAH ITEM BARU
========================================= */

const formMenu = document.getElementById("formMenu");

if (formMenu) {

    formMenu.addEventListener("submit", function(event) {

        event.preventDefault();

        const nama = document.getElementById("namaMenu").value.trim();

        const harga = Number(document.getElementById("hargaMenu").value);

        const stok = Number(document.getElementById("stokMenu").value);

        const jenis = document.getElementById("jenisMenu");

        const tipe = jenis ? jenis.value : "menu";

        if (!nama) {

            return;

        }

        const idBaru = semuaData.reduce(function(maks, item) {

            return Math.max(maks, Number(item.id) || 0);

        }, 0) + 1;

        semuaData.push({
            id: idBaru,
            nama: nama,
            harga: harga,
            stok: stok,
            batas_minimum: 5,
            tipe: tipe
        });

        simpanData();

        formMenu.reset();

        tutupForm();

        tampilkanMenu();

        tampilkanExtraTopping();

    });

}


/* =========================================
   SINKRON ANTAR TAB
   Jika web dibuka di dua tab, perubahan ikut terbarui.
========================================= */

window.addEventListener("storage", function(event) {

    if (event.key === KUNCI_PENYIMPANAN) {

        semuaData = muatData();

        tampilkanMenu();

        tampilkanExtraTopping();

    }

});


/* =========================================
   JALANKAN
========================================= */

tampilkanMenu();

tampilkanExtraTopping();
