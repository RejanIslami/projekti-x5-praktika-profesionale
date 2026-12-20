CREATE DATABASE IF NOT EXISTS praktika_profesionale
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE praktika_profesionale;

CREATE TABLE nxenesit (
    nxenesi_id INT AUTO_INCREMENT PRIMARY KEY,
    emri VARCHAR(50) NOT NULL,
    mbiemri VARCHAR(50) NOT NULL,
    klasa VARCHAR(10) NOT NULL
);

CREATE TABLE kompanite (
    kompania_id INT AUTO_INCREMENT PRIMARY KEY,
    emri VARCHAR(100) NOT NULL,
    lokacioni VARCHAR(100) NOT NULL,
    UNIQUE (emri, lokacioni)
);

CREATE TABLE praktikat (
    praktika_id INT AUTO_INCREMENT PRIMARY KEY,
    nxenesi_id INT NOT NULL,
    kompania_id INT NOT NULL,
    data_fillimit DATE NOT NULL,
    data_mbarimit DATE NOT NULL,
    oret INT NOT NULL DEFAULT 0,
    statusi VARCHAR(20) NOT NULL DEFAULT 'Në proces',

    FOREIGN KEY (nxenesi_id)
        REFERENCES nxenesit(nxenesi_id),

    FOREIGN KEY (kompania_id)
        REFERENCES kompanite(kompania_id),

    CHECK (oret BETWEEN 0 AND 1000),
    CHECK (statusi IN ('Në proces', 'Përfunduar')),
    CHECK (data_mbarimit >= data_fillimit)
);