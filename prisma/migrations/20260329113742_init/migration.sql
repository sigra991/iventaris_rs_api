/*
  Warnings:

  - A unique constraint covering the columns `[nama]` on the table `Kategori` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `satuan` to the `Barang` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `StokKeluar` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `StokMasuk` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nama` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Barang` ADD COLUMN `hargaSatuan` DECIMAL(12, 2) NULL,
    ADD COLUMN `kadaluarsa` DATETIME(3) NULL,
    ADD COLUMN `lokasi` VARCHAR(191) NULL,
    ADD COLUMN `satuan` VARCHAR(191) NOT NULL,
    ADD COLUMN `stokMinimum` INTEGER NOT NULL DEFAULT 5;

-- AlterTable
ALTER TABLE `StokKeluar` ADD COLUMN `keterangan` VARCHAR(191) NULL,
    ADD COLUMN `ruanganId` INTEGER NULL,
    ADD COLUMN `tujuan` VARCHAR(191) NULL,
    ADD COLUMN `userId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `StokMasuk` ADD COLUMN `hargaBeli` DECIMAL(12, 2) NULL,
    ADD COLUMN `keterangan` VARCHAR(191) NULL,
    ADD COLUMN `noDokumen` VARCHAR(191) NULL,
    ADD COLUMN `userId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `Supplier` ADD COLUMN `email` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `User` ADD COLUMN `nama` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `Ruangan` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nama` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Ruangan_nama_key`(`nama`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `Kategori_nama_key` ON `Kategori`(`nama`);

-- CreateIndex
CREATE INDEX `StokKeluar_userId_idx` ON `StokKeluar`(`userId`);

-- CreateIndex
CREATE INDEX `StokKeluar_ruanganId_idx` ON `StokKeluar`(`ruanganId`);

-- CreateIndex
CREATE INDEX `StokMasuk_userId_idx` ON `StokMasuk`(`userId`);

-- AddForeignKey
ALTER TABLE `StokMasuk` ADD CONSTRAINT `StokMasuk_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StokKeluar` ADD CONSTRAINT `StokKeluar_ruanganId_fkey` FOREIGN KEY (`ruanganId`) REFERENCES `Ruangan`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StokKeluar` ADD CONSTRAINT `StokKeluar_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
