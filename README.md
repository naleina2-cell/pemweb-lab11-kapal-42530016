# 🌊 Tactical Naval Combat

## Identitas Mahasiswa
- Nama:
- NIM:
- Kelas:
- Program Studi: Teknologi Informasi
- Mata Kuliah: Pemrograman Web
- Praktikum: Pertemuan 11

## Deskripsi Proyek

Tactical Naval Combat merupakan permainan berbasis web yang
mempertemukan pemain dengan Bot AI dalam pertempuran kapal laut.

Permainan ini dikembangkan menggunakan JavaScript ES6+ dan
manipulasi DOM secara dinamis dengan dua papan permainan
berukuran 8 × 8.

## Teknologi yang Digunakan

- HTML5
- CSS3
- JavaScript ES6+
- CSS Grid
- Document Object Model (DOM)
- Git dan GitHub

## Fitur Utama

- Pembentukan grid secara dinamis.
- Penempatan kapal secara acak.
- Mekanisme permainan bergiliran.
- Efek visual HIT dan MISS.
- Pembaruan skor secara real-time.
- Log pertempuran.
- Modal kemenangan dan kekalahan.
- Reset permainan.

## Lab Challenge

### 1. Panel Statistik Akurasi Real-Time
Menampilkan total tembakan, jumlah HIT, jumlah MISS,
dan persentase akurasi pemain secara dinamis.

### 2. Bot AI Target Mode
Bot memprioritaskan petak bertetangga setelah berhasil
mengenai kapal pemain.

### 3. Indikator Status Tenggelam per Kapal
Nama kapal musuh akan tercoret dan berubah warna menjadi
merah apabila seluruh bagiannya berhasil dihancurkan.

## Struktur Direktori

- index.html
- css/
  - style.css
- js/
  - game.js
- assets/
  - images/
    - ship-player.png
    - nuclear-explosion.png
    - splash.png
    - sea.png
    - wave.png
    - seashell.png
    - drops.png
- README.md

## Cara Menjalankan Program

1. Buka folder proyek menggunakan Visual Studio Code.
2. Buka file index.html.
3. Jalankan menggunakan Live Server.
4. Permainan siap dimainkan melalui browser.

## Cara Bermain

1. Klik salah satu petak pada Radar Musuh.
2. Ledakan menunjukkan tembakan HIT.
3. Cipratan air menunjukkan tembakan MISS.
4. Tunggu hingga Bot menyelesaikan serangan balasan.
5. Hancurkan seluruh bagian kapal musuh untuk memenangkan
   permainan.
6. Klik Main Lagi untuk memulai permainan baru.

## Hasil Pengujian

| Parameter | Hasil |
|---|---:|
| Jumlah petak pemain | 64 |
| Jumlah petak musuh | 64 |
| Total elemen petak | 128 |
| Total tembakan | 38 |
| HIT | 11 |
| MISS | 27 |
| Akurasi | 28,95% |
| Hasil pertandingan | Menang |

## Sumber Aset Gambar

| Nama Aset | Kegunaan | URL Sumber |
|---|---|---|
| ship-player.png | Kapal pemain | https://www.flaticon.com/free-icon/ship_2701806?term=ship&related_id=2701806&k=1797315143790&sign-up=google |
| nuclear-explosion.png | Efek HIT | https://www.flaticon.com/free-icon/nuclear-explosion_9001120?term=explosion&page=3&position=40&origin=search&related_id=9001120 |
| splash.png | Efek MISS | https://www.flaticon.com/free-icon/splash_4534924?term=splash&page=1&position=8&origin=search&related_id=4534924 |
| sea.png |
| wave.png | Dekorasi judul | https://www.flaticon.com/free-icon/wave_16866543?term=splash&page=1&position=26&origin=search&related_id=16866543|
| seashell.png | Dekorasi status armada | Isi URL |
| drops.png | Ikon statistik MISS | Isi URL |

## Kesimpulan

Melalui praktikum ini, saya mempelajari penerapan manipulasi
DOM, DocumentFragment, dataset, Event Delegation, textContent,
classList, dan JavaScript ES6+ dalam pengembangan permainan
berbasis web yang interaktif.
