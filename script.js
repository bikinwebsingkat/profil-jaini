function ubahWarna() {
    // 1. Mengubah Warna Judul Nama
    const teksNama = document.getElementById('nama');
    const warnaAcak = '#' + Math.floor(Math.random()*16777215).toString(16);
    teksNama.style.color = warnaAcak;

    // 2. Mengubah Isi Teks Paragraf (Tambahan Baru!)
    // Kita cari tag <p> yang ada di dalam class 'card'
    const deskripsi = document.querySelector('.card p');
    deskripsi.innerText = "Wah, Jaini baru saja menjalankan fungsi JavaScript!";
    
    // Memberikan efek animasi sederhana lewat CSS via JS
    deskripsi.style.fontWeight = "bold";
function ubahWarna() {
    const teksNama = document.getElementById('nama');
    const warnaAcak = '#' + Math.floor(Math.random()*16777215).toString(16);
    teksNama.style.color = warnaAcak;

    const deskripsi = document.querySelector('.card p');
    deskripsi.innerText = "Wah, Jaini baru saja menjalankan fungsi JavaScript!";
    deskripsi.style.fontWeight = "bold";

    // TAMBAHKAN BARIS INI:
    console.log("Tombol sudah berhasil diklik oleh Jaini!");
    console.log("Warna saat ini adalah: " + warnaAcak);
}
}