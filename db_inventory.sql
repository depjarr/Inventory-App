-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 08 Agu 2025 pada 10.50
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_inventory`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `tbl_kategori`
--

CREATE TABLE `tbl_kategori` (
  `id_kategori` int(11) NOT NULL,
  `nama_kategori` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `tbl_kategori`
--

INSERT INTO `tbl_kategori` (`id_kategori`, `nama_kategori`) VALUES
(1, 'Buku SD'),
(2, 'Buku SMP'),
(3, 'Buku SMA'),
(4, 'Buku SMK'),
(5, 'Buku Anak'),
(6, 'Buku Kuliah'),
(7, 'Produk Digital'),
(8, 'Buku Ujian'),
(9, 'Buku Daerah'),
(10, 'Buku Paduan'),
(11, 'Buku Cerita'),
(12, 'Buku Pengetahuan Umum'),
(15, 'Dongeng Anak');

-- --------------------------------------------------------

--
-- Struktur dari tabel `tbl_produk`
--

CREATE TABLE `tbl_produk` (
  `id_produk` int(11) NOT NULL,
  `id_kategori` int(11) NOT NULL,
  `nama_produk` varchar(200) NOT NULL,
  `kode_produk` varchar(50) NOT NULL,
  `foto_produk` varchar(50) NOT NULL,
  `tgl_register` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `tbl_produk`
--

INSERT INTO `tbl_produk` (`id_produk`, `id_kategori`, `nama_produk`, `kode_produk`, `foto_produk`, `tgl_register`) VALUES
(1, 1, 'Matematika Kelas 4 SD', 'PROD001', 'buku_sd.jpg', '0000-00-00'),
(2, 1, 'Bahasa Indonesia Kelas 5 SD', 'PROD002', 'buku_sd2.jpg', '2025-08-06'),
(3, 1, 'IPA Tematik SD', 'PROD003', 'buku_sd3.jpg', '2025-08-06'),
(4, 5, 'Aktivitas Sains Jilid 1', 'PROD004', 'buku_anak.jpg', '2025-08-06'),
(5, 5, 'Aktivitas Sains Jilid 2', 'PROD005', 'buku_anak2.jpg', '2025-08-06'),
(6, 6, 'Komunikasi Krisis', 'PROD006', 'buku_kuliah.jpg', '2025-08-06'),
(7, 6, 'Manajemen Rantai Pasok', 'PROD007', 'buku_kuliah2.jpg', '2025-08-06'),
(8, 9, 'Bahasa Sunda Kelas 7', 'PROD008', 'buku_daerah.jpg', '2025-08-06'),
(9, 9, 'Bahasa Jawa Kelas 8', 'PROD009', 'buku_daerah2.jpg', '2025-08-06'),
(10, 10, 'Paduan Menjalani Hidup Jilid 1', 'PROD010', 'buku_paduan.jpg', '2025-08-06'),
(11, 3, 'Bahasa Indonesia Kelas XII', 'PROD011', 'buku_sma.jpg', '2025-08-06'),
(12, 3, 'Seni Teater Kelas XII', 'PROD012', 'buku_sma2.jpg', '2025-08-06'),
(13, 3, 'Ekonomi Kelas XII', 'PROD013', 'buku_sma3.jpg', '2025-08-06'),
(14, 3, 'Sosiologi Kelas XII', 'PROD014', 'buku_sma4.jpg', '2025-08-06'),
(15, 4, 'Perencanaan Jaringan Kelas XII', 'PROD015', 'buku_smk.jpg', '2025-08-06'),
(16, 4, 'Bahasa Indonesia Kelas XI', 'PROD016', 'buku_smk2.jpg', '2025-08-06'),
(17, 4, 'Kecerdasan Artifisial Kelas XII', 'PROD017', 'buku_smk3.jpg', '2025-08-06'),
(18, 4, 'Agama Islam Kelas XII', 'PROD018', 'buku_smk4.jpg', '2025-08-06'),
(19, 7, 'Produk Digital Jenjang SD', 'PROD019', 'produk_digital3.jpg', '2025-08-06'),
(20, 7, 'Produk Digital Jenjang SMP', 'PROD020', 'produk_digital2.jpg', '2025-08-06'),
(21, 7, 'Produk Digital Jenjang SMK', 'PROD021', 'produk_digital.jpg', '2025-08-06'),
(22, 7, 'Produk Digital Jenjang SMA', 'PROD022', 'produk_digital4.jpg', '2025-08-06'),
(23, 8, 'TKA SMA', 'PROD023', 'buku_ujian.jpg', '2025-08-06'),
(24, 8, 'TKA SMK', 'PROD024', 'buku_ujian2.jpg', '2025-08-06'),
(25, 8, 'AKM SMP', 'PROD025', 'buku_ujian3.jpg', '2025-08-06'),
(26, 8, 'UTBK SAINTEK', 'PROD026', 'buku_ujian4.jpg', '2025-08-06'),
(27, 2, 'matematika Kelas VII', 'PROD027', 'buku_smp.jpg', '2025-08-06'),
(28, 2, 'Bahasa Indonesia Kelas VII', 'PROD028', 'buku_smp2.jpg', '2025-08-06'),
(29, 2, 'IPS Kelas VIII', 'PROD029', 'buku_smp3.jpg', '2025-08-06'),
(30, 2, 'English Kelas VII', 'PROD030', 'buku_smp4.jpg', '2025-08-06'),
(31, 1, 'PAI Kelas 1 SD', 'PROD031', 'buku_sd4.jpg', '2025-08-06'),
(32, 5, 'Aktivitas Sains 4-5 Tahun', 'PROD032', 'buku_anak3.jpg', '2025-08-06'),
(33, 10, 'Buku Paduan Hidup Jilid 2', 'PROD033', 'buku_paduan2.jpg', '2025-08-06'),
(34, 6, 'Digital Marketing', 'PROD034', 'buku_kuliah3.jpg', '2025-08-06'),
(35, 6, 'Sistem Hukum Indonesia', 'PROD035', 'buku_kuliah4.jpg', '2025-08-06'),
(38, 15, 'Dongeng Para Putri', 'D02U391', 'dongeng-1754641639378-490219032.jpeg', '2025-08-08');

-- --------------------------------------------------------

--
-- Struktur dari tabel `tbl_stok`
--

CREATE TABLE `tbl_stok` (
  `id_stok` int(11) NOT NULL,
  `id_produk` int(11) NOT NULL,
  `jumlah_barang` int(11) NOT NULL,
  `tgl_update` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `tbl_stok`
--

INSERT INTO `tbl_stok` (`id_stok`, `id_produk`, `jumlah_barang`, `tgl_update`) VALUES
(1, 1, 121, '2025-08-07'),
(2, 2, 95, '2025-08-06'),
(3, 3, 110, '2025-08-06'),
(4, 4, 80, '2025-08-06'),
(5, 5, 65, '2025-08-06'),
(6, 6, 140, '2025-08-06'),
(7, 7, 100, '2025-08-06'),
(8, 8, 70, '2025-08-06'),
(9, 9, 90, '2025-08-06'),
(10, 10, 75, '2025-08-06'),
(12, 35, 15, '2025-08-07'),
(13, 34, 75, '2025-08-07'),
(14, 33, 13, '2025-08-07'),
(15, 32, 40, '2025-08-07'),
(16, 31, 16, '2025-08-07'),
(17, 30, 11, '2025-08-07'),
(18, 28, 1, '2025-08-07'),
(19, 27, 2, '2025-08-07'),
(20, 26, 6, '2025-08-07'),
(21, 29, 7, '2025-08-07'),
(22, 25, 11, '2025-08-07'),
(23, 24, 1, '2025-08-07'),
(24, 23, 2, '2025-08-07'),
(25, 22, 3, '2025-08-07'),
(26, 21, 4, '2025-08-07'),
(27, 20, 5, '2025-08-07'),
(28, 19, 6, '2025-08-07'),
(29, 18, 7, '2025-08-07'),
(30, 17, 8, '2025-08-07'),
(31, 16, 9, '2025-08-07'),
(32, 15, 10, '2025-08-07'),
(33, 14, 11, '2025-08-07'),
(34, 13, 12, '2025-08-07'),
(35, 12, 13, '2025-08-07'),
(36, 11, 14, '2025-08-07'),
(38, 38, 12, '2025-08-08');

-- --------------------------------------------------------

--
-- Struktur dari tabel `tbl_user`
--

CREATE TABLE `tbl_user` (
  `id_user` int(11) NOT NULL,
  `nama_user` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `tbl_user`
--

INSERT INTO `tbl_user` (`id_user`, `nama_user`) VALUES
(1, 'Devi Zahra'),
(2, 'Rian Maulana'),
(3, 'Nadya Putri'),
(4, 'Aldi Saputra'),
(5, 'Siti Aminah'),
(6, 'Agus Hartono'),
(7, 'Budi Prasetyo'),
(8, 'Lia Marlina'),
(9, 'Rafi Hidayat'),
(10, 'Yuni Saraswati');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `tbl_kategori`
--
ALTER TABLE `tbl_kategori`
  ADD PRIMARY KEY (`id_kategori`);

--
-- Indeks untuk tabel `tbl_produk`
--
ALTER TABLE `tbl_produk`
  ADD PRIMARY KEY (`id_produk`),
  ADD KEY `fk_produk_kategori` (`id_kategori`);

--
-- Indeks untuk tabel `tbl_stok`
--
ALTER TABLE `tbl_stok`
  ADD PRIMARY KEY (`id_stok`),
  ADD KEY `fk_stok_produk` (`id_produk`);

--
-- Indeks untuk tabel `tbl_user`
--
ALTER TABLE `tbl_user`
  ADD PRIMARY KEY (`id_user`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `tbl_kategori`
--
ALTER TABLE `tbl_kategori`
  MODIFY `id_kategori` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT untuk tabel `tbl_produk`
--
ALTER TABLE `tbl_produk`
  MODIFY `id_produk` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT untuk tabel `tbl_stok`
--
ALTER TABLE `tbl_stok`
  MODIFY `id_stok` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT untuk tabel `tbl_user`
--
ALTER TABLE `tbl_user`
  MODIFY `id_user` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `tbl_produk`
--
ALTER TABLE `tbl_produk`
  ADD CONSTRAINT `fk_produk_kategori` FOREIGN KEY (`id_kategori`) REFERENCES `tbl_kategori` (`id_kategori`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Ketidakleluasaan untuk tabel `tbl_stok`
--
ALTER TABLE `tbl_stok`
  ADD CONSTRAINT `fk_stok_produk` FOREIGN KEY (`id_produk`) REFERENCES `tbl_produk` (`id_produk`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
