CREATE TABLE users (
    id_user INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin','user') DEFAULT 'user',
    foto VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

-- Master wilayah
CREATE TABLE kecamatan (
    id_kecamatan INT AUTO_INCREMENT PRIMARY KEY,
    nama_kecamatan VARCHAR(150) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE desa (
    id_desa INT AUTO_INCREMENT PRIMARY KEY,
    id_kecamatan INT NOT NULL,
    nama_desa VARCHAR(150) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_kecamatan) REFERENCES kecamatan(id_kecamatan)
);

CREATE TABLE lahan (
    id_lahan INT AUTO_INCREMENT PRIMARY KEY,
    id_user INT NOT NULL,

    nama_lahan VARCHAR(100) NOT NULL,
    luas_lahan DECIMAL(10,2) NOT NULL,
    satuan_luas ENUM('m2','ha') DEFAULT 'ha',

    lokasi TEXT NOT NULL,
    id_kecamatan INT,
    id_desa INT,

    jenis_tanaman VARCHAR(100) NOT NULL,
    varietas VARCHAR(100) NOT NULL,

    tanggal_tanam DATE,
    perkiraan_panen DATE,

    status ENUM(
        'Persiapan',
        'Penanaman',
        'Pemeliharaan',
        'Panen',
        'Selesai'
    ) DEFAULT 'Persiapan',

    keterangan TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_user)
    REFERENCES users(id_user),
    FOREIGN KEY (id_kecamatan)
    REFERENCES kecamatan(id_kecamatan),
    FOREIGN KEY (id_desa)
    REFERENCES desa(id_desa)
);

CREATE TABLE panen (
    id_panen INT AUTO_INCREMENT PRIMARY KEY,

    id_lahan INT NOT NULL,

    tanggal_panen DATE NOT NULL,

    hasil_panen DECIMAL(10,2) NOT NULL,

    satuan ENUM(
        'kg',
        'ton',
        'karung'
    ) DEFAULT 'kg',

    harga_jual DECIMAL(15,2),

    pendapatan DECIMAL(15,2),

    keterangan TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_lahan)
    REFERENCES lahan(id_lahan)
);
CREATE TABLE pupuk (
    id_pupuk INT AUTO_INCREMENT PRIMARY KEY,

    nama_pupuk VARCHAR(100) NOT NULL,

    jenis_pupuk VARCHAR(100),

    stok_awal INT NOT NULL,

    stok_saat_ini INT NOT NULL,

    satuan ENUM(
        'kg',
        'liter',
        'karung'
    ) DEFAULT 'kg',

    keterangan TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE penggunaan_pupuk (
    id_penggunaan INT AUTO_INCREMENT PRIMARY KEY,

    id_lahan INT NOT NULL,

    id_pupuk INT NOT NULL, 

    tanggal_penggunaan DATE NOT NULL,

    jumlah DECIMAL(10,2) NOT NULL,

    satuan ENUM(
        'kg',
        'liter',
        'karung'
    ) DEFAULT 'kg',

    petugas VARCHAR(100),

    keterangan TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_lahan)
    REFERENCES lahan(id_lahan),

    FOREIGN KEY (id_pupuk)
    REFERENCES pupuk(id_pupuk)
);
CREATE TABLE jadwal (
    id_jadwal INT AUTO_INCREMENT PRIMARY KEY,

    id_lahan INT NOT NULL,

    jenis_jadwal ENUM(
        'Tanam',
        'Pemupukan',
        'Irigasi',
        'Panen'
    ) NOT NULL,

    tanggal DATE NOT NULL,

    waktu TIME,

    status ENUM(
        'Belum',
        'Selesai'
    ) DEFAULT 'Belum',

    keterangan TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_lahan)
    REFERENCES lahan(id_lahan)
);
CREATE TABLE berita (
    id_berita INT AUTO_INCREMENT PRIMARY KEY,

    judul VARCHAR(255) NOT NULL,

    kategori VARCHAR(100),

    isi TEXT NOT NULL,

    gambar VARCHAR(255),

    penulis VARCHAR(100),

    tanggal_publish DATE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE cuaca (
    id_cuaca INT AUTO_INCREMENT PRIMARY KEY,

    lokasi VARCHAR(100),

    suhu DECIMAL(5,2),

    kelembaban INT,

    kecepatan_angin DECIMAL(5,2),

    curah_hujan DECIMAL(5,2),

    kondisi VARCHAR(100),

    tanggal DATE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE notifikasi (
    id_notifikasi INT AUTO_INCREMENT PRIMARY KEY,

    id_user INT,

    judul VARCHAR(255),

    pesan TEXT,

    status ENUM(
        'Belum Dibaca',
        'Dibaca'
    ) DEFAULT 'Belum Dibaca',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_user)
    REFERENCES users(id_user)
);
