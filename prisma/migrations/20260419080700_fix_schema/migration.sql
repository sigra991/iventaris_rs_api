/*
  Warnings:

  - You are about to drop the column `kadaluarsa` on the `Barang` table. All the data in the column will be lost.
  - Added the required column `sisa` to the `StokMasuk` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Barang` DROP COLUMN `kadaluarsa`;

-- AlterTable
ALTER TABLE `StokMasuk` ADD COLUMN `kadaluarsa` DATETIME(3) NULL,
    ADD COLUMN `sisa` INTEGER NOT NULL;

-- CreateIndex
CREATE INDEX `StokMasuk_kadaluarsa_idx` ON `StokMasuk`(`kadaluarsa`);
