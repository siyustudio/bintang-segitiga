function tampilkan1() {
    let hasil = "";

    for (let i = 1; i <= 5; i++) {
        for (let j = 1; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }

    const elemen = document.getElementById('bintang1');
    elemen.textContent = hasil;

    // Hapus class dulu untuk reset animasi
    elemen.classList.remove("animate-hasil");

    // Trigger ulang animasi setelah reflow
    void elemen.offsetWidth; // ini penting buat reset animasi

    // Tambahkan class animasi
    elemen.classList.add("animate-hasil");
}

function tampilkan2() {
    let hasil = "";

    for (let i = 5; i >= 1; i--) {
        for (let j = 1; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }

    const elemen = document.getElementById('bintang2');
    elemen.textContent = hasil;

    // Hapus class dulu untuk reset animasi
    elemen.classList.remove("animate-hasil");

    // Trigger ulang animasi setelah reflow
    void elemen.offsetWidth; // ini penting buat reset animasi

    // Tambahkan class animasi
    elemen.classList.add("animate-hasil");
}

function tampilkan3() {
    let hasil = "";

    for (let i = 1; i <= 5; i++) {
        for (let spasi = 0; spasi < 5 - i; spasi++) {
            hasil += " ";
        }
        for (let j = 1; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }

    const elemen = document.getElementById('bintang3');
    elemen.textContent = hasil;

    // Hapus class dulu untuk reset animasi
    elemen.classList.remove("animate-hasil");

    // Trigger ulang animasi setelah reflow
    void elemen.offsetWidth; // ini penting buat reset animasi

    // Tambahkan class animasi
    elemen.classList.add("animate-hasil");
}

function tampilkan4() {
    let hasil = "";

    for (let i = 5; i >= 1; i--) {
        for (let spasi = 0; spasi < 5 - i; spasi++) {
            hasil += " ";
        }
        for (let j = 1; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }

   const elemen = document.getElementById('bintang4');
    elemen.textContent = hasil;

    // Hapus class dulu untuk reset animasi
    elemen.classList.remove("animate-hasil");

    // Trigger ulang animasi setelah reflow
    void elemen.offsetWidth; // ini penting buat reset animasi

    // Tambahkan class animasi
    elemen.classList.add("animate-hasil");
}

function tampilkan5() {
    let hasil = "";

    for (let i = 1; i <= 4; i++) {
        for (let spasi = 0; spasi < 5 - i; spasi++) {
            hasil += " ";
        }
        for (let j = 1; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }
    for (let i = 5; i >= 1; i--) {
        for (let spasi = 0; spasi < 5 - i; spasi++) {
            hasil += " ";
        }
        for (let j = 1; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }

    const elemen = document.getElementById('bintang5');
    elemen.textContent = hasil;

    // Hapus class dulu untuk reset animasi
    elemen.classList.remove("animate-hasil");

    // Trigger ulang animasi setelah reflow
    void elemen.offsetWidth; // ini penting buat reset animasi

    // Tambahkan class animasi
    elemen.classList.add("animate-hasil");
}

function tampilkan6() {
    let hasil = "";
    for (let i = 1; i <= 5; i++) {
        for (let j = 2; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }
    for (let i = 5; i >= 1; i--) {
        for (let j = 1; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }

   const elemen = document.getElementById('bintang6');
    elemen.textContent = hasil;

    // Hapus class dulu untuk reset animasi
    elemen.classList.remove("animate-hasil");

    // Trigger ulang animasi setelah reflow
    void elemen.offsetWidth; // ini penting buat reset animasi

    // Tambahkan class animasi
    elemen.classList.add("animate-hasil");
}

function tampilkan7() {
    let hasil = "";

    for (let i = 1; i <= 5; i++) {
        for (let spasi = 0; spasi < 5 - i; spasi++) {
            hasil += " ";
        }
        for (let j = 2; j <= i; j++) {
            hasil += "*";
        }
        for (let j = 1; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }

    const elemen = document.getElementById('bintang7');
    elemen.textContent = hasil;

    // Hapus class dulu untuk reset animasi
    elemen.classList.remove("animate-hasil");

    // Trigger ulang animasi setelah reflow
    void elemen.offsetWidth; // ini penting buat reset animasi

    // Tambahkan class animasi
    elemen.classList.add("animate-hasil");
}

function tampilkan8() {
    let hasil = "";

    for (let i = 5; i >= 1; i--) {
        for (let spasi = 0; spasi < 5 - i; spasi++) {
            hasil += " ";
        }
        for (let j = 2; j <= i; j++) {
            hasil += "*";
        }
        for (let j = 1; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }

    const elemen = document.getElementById('bintang8');
    elemen.textContent = hasil;

    // Hapus class dulu untuk reset animasi
    elemen.classList.remove("animate-hasil");

    // Trigger ulang animasi setelah reflow
    void elemen.offsetWidth; // ini penting buat reset animasi

    // Tambahkan class animasi
    elemen.classList.add("animate-hasil");
}

function tampilkan9() {
    let hasil = "";

    for (let i = 1; i <= 4; i++) {
        for (let spasi = 0; spasi < 5 - i; spasi++) {
            hasil += " ";
        }
        for (let j = 2; j <= i; j++) {
            hasil += "*";
        }
        for (let j = 1; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }
    for (let i = 5; i >= 1; i--) {
        for (let spasi = 0; spasi < 5 - i; spasi++) {
            hasil += " ";
        }
        for (let j = 2; j <= i; j++) {
            hasil += "*";
        }
        for (let j = 1; j <= i; j++) {
            hasil += "*";
        }
        hasil += "\n"; // pindah baris
    }


   const elemen = document.getElementById('bintang9');
    elemen.textContent = hasil;

    // Hapus class dulu untuk reset animasi
    elemen.classList.remove("animate-hasil");

    // Trigger ulang animasi setelah reflow
    void elemen.offsetWidth; // ini penting buat reset animasi

    // Tambahkan class animasi
    elemen.classList.add("animate-hasil");
}

