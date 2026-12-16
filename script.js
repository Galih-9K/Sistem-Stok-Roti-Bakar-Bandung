/* =========================================
   KONEKSI SUPABASE
========================================= */

const SUPABASE_URL =
    "https://dlypehgyoijohrxshtus.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_dhY_gV48v71cHvNDCmFilA_2yqPCTdj";

let supabaseClient = null;

if (window.supabase) {

    supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

}


/* =========================================
   DATA
========================================= */

let menu = [];

let extraTopping = [];

let filterAktif = "Semua";

let kataKunci = "";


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

function stokRendah(item) {

    return Number(item.stok) <= Number(item.batas_minimum);

}

function cariItem(id) {

    const semua = menu.concat(extraTopping);

    return semua.find(function(item) {

        return String(item.id) === String(id);

    });

}

function tampilkanGalat(teks) {

    const daftarMenu = document.getElementById("daftarMenu");

    const toppingList = document.getElementById("extraToppingList");

    if (daftarMenu) {

        daftarMenu.innerHTML = pesanKosong(teks);

    }

    if (toppingList) {

        toppingList.innerHTML = pesanKosong(teks);

    }

}


/* =========================================
   AMBIL DATA SUPABASE
========================================= */

async function ambilDataStok() {

    if (!supabaseClient) {

        tampilkanGalat(
            "Library Supabase gagal dimuat. Periksa koneksi internet lalu muat ulang halaman."
        );

        return;

    }


    const { data, error } =
        await supabaseClient
            .from("stok")
            .select("*")
            .order("harga", {
                ascending: true
            });


    if (error) {

        console.error("Gagal mengambil stok:", error);

        tampilkanGalat(
            "Gagal memuat data dari database: " +
            (error.message || "tidak diketahui") +
            ". Periksa koneksi internet dan pengaturan akses (RLS) tabel 'stok' di Supabase."
        );

        return;

    }


    menu = data.filter(function(item) {

        return String(item.tipe || "")
            .trim()
            .toLowerCase() === "menu";

    });


    extraTopping = data.filter(function(item) {

        return String(item.tipe || "")
            .trim()
            .toLowerCase() === "topping";

    });


    tampilkanMenu();

    tampilkanExtraTopping();

}


/* =========================================
   RINGKASAN
========================================= */

function updateRingkasan() {

    let totalStok = 0;

    let jumlahHampirHabis = 0;

    menu.forEach(function(item) {

        totalStok += Number(item.stok);

        if (stokRendah(item)) {

            jumlahHampirHabis++;

        }

    });

    const totalMenuElement = document.getElementById("totalMenu");

    const totalStokElement = document.getElementById("totalStok");

    const stokHabisElement = document.getElementById("stokHabis");

    if (totalMenuElement) {

        totalMenuElement.textContent = menu.length;

    }

    if (totalStokElement) {

        totalStokElement.textContent = totalStok;

    }

    if (stokHabisElement) {

        stokHabisElement.textContent = jumlahHampirHabis;

    }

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

    updateRingkasan();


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


    if (menuTampil.length === 0) {

        daftarMenu.innerHTML = pesanKosong(
            menu.length === 0
                ? "Belum ada data menu. Pastikan baris di tabel 'stok' memiliki kolom tipe = 'menu'."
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

    if (extraTopping.length === 0) {

        container.innerHTML = pesanKosong("Belum ada data topping.");

        return;

    }

    extraTopping.forEach(function(item) {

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
   UPDATE TAMPILAN SATU KARTU (menu / topping)
========================================= */

function perbaruiKartu(item) {

    const topping = String(item.tipe || "")
        .trim()
        .toLowerCase() === "topping";

    const awalan = topping ? "topping-" : "";

    const stokElement =
        document.getElementById(awalan + "stok-" + item.id);

    const statusElement =
        document.getElementById(awalan + "status-" + item.id);

    const card = document.querySelector(
        (topping ? ".topping-card" : ".menu") +
        '[data-id="' + item.id + '"]'
    );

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
   UBAH STOK (MENU & TOPPING)
========================================= */

async function ubahStok(id, selisih) {

    const item = cariItem(id);

    if (!item || !supabaseClient) {

        return;

    }

    const stokBaru = Number(item.stok) + selisih;

    if (stokBaru < 0) {

        return;

    }

    const { error } =
        await supabaseClient
            .from("stok")
            .update({
                stok: stokBaru,
                updated_at: new Date().toISOString()
            })
            .eq("id", item.id);

    if (error) {

        console.error("Gagal mengubah stok:", error);

        alert("Stok gagal diubah: " + (error.message || "kesalahan database"));

        return;

    }

    item.stok = stokBaru;

    perbaruiKartu(item);

    updateRingkasan();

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

    formMenu.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!supabaseClient) {

            alert("Koneksi database belum siap.");

            return;

        }

        const nama = document.getElementById("namaMenu").value.trim();

        const harga = Number(document.getElementById("hargaMenu").value);

        const stok = Number(document.getElementById("stokMenu").value);

        const jenis = document.getElementById("jenisMenu");

        const tipe = jenis ? jenis.value : "menu";

        if (!nama) {

            return;

        }

        const { error } =
            await supabaseClient
                .from("stok")
                .insert({
                    nama: nama,
                    harga: harga,
                    stok: stok,
                    batas_minimum: 5,
                    tipe: tipe
                });

        if (error) {

            console.error(error);

            alert("Item gagal ditambahkan: " + (error.message || "kesalahan database"));

            return;

        }

        formMenu.reset();

        tutupForm();

        await ambilDataStok();

    });

}


/* =========================================
   REAL-TIME
========================================= */

if (supabaseClient) {

    supabaseClient
        .channel("stok-realtime")
        .on(
            "postgres_changes",
            {
                event: "*",
                schema: "public",
                table: "stok"
            },
            function(payload) {

                if (payload.eventType === "UPDATE") {

                    const data = payload.new;

                    const item = cariItem(data.id);

                    if (item) {

                        item.stok = data.stok;

                        item.batas_minimum = data.batas_minimum;

                        perbaruiKartu(item);

                        updateRingkasan();

                    }

                } else {

                    ambilDataStok();

                }

            }
        )
        .subscribe(function(status) {

            console.log("Realtime status:", status);

        });

}


/* =========================================
   JALANKAN
========================================= */

ambilDataStok();
