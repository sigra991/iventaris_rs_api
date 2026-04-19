import prisma from "../lib/config.js";

<<<<<<< HEAD
// ✅ GET BARANG
export const getBarang = async (req, res) => {
  try {
    const barangData = await prisma.barang.findMany({
      include: {
        kategori: true,
        supplier: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return res.status(200).json({
      message: "Data barang ditemukan",
      data: barangData,
=======
//get barang
export const Getbarang = async (req, res) => {
  try {
    const data = await prisma.barang.findMany({
      include: { kategori: true, supplier: true },
    });
    return res.status(200).json({
      message: "data barang berhasil di dapatkan",
      data: data,
>>>>>>> 3ad2362340268a5d637d4e9753be6f3810b485d8
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
<<<<<<< HEAD

// ✅ CREATE BARANG (FIX)
export const postBarang = async (req, res) => {
  try {
    const {
      kode,
      nama,
      satuan,
      stokMinimum,
      hargaSatuan,
      kadaluarsa,
      lokasi,
      kategoriId,
      supplierId,
    } = req.body;

    // ✅ validasi minimal (yang wajib aja)
    if (!kode || !nama || !satuan || !kategoriId) {
      return res.status(400).json({
        message: "kode, nama, satuan, kategori wajib diisi",
      });
    }

    const barang = await prisma.barang.create({
      data: {
        kode,
        nama,
        satuan,

        // ❗ stok TIDAK DIISI (pakai default 0)
        stokMinimum: stokMinimum ? Number(stokMinimum) : 5,
        hargaSatuan: hargaSatuan ? Number(hargaSatuan) : null,
        kadaluarsa: kadaluarsa ? new Date(kadaluarsa) : null,
        lokasi: lokasi || null,

        kategoriId: Number(kategoriId),
        supplierId: supplierId ? Number(supplierId) : null,
      },
    });

    return res.status(201).json({
      message: "Barang berhasil ditambahkan",
      data: barang,
=======
//post barang
export const postBarang = async (req, res) => {
  try {
    const {
      nama,
      kode,
      stok,
      kategoriId,
      supplierId,
      hargaSatuan,
      kadaluarsa,
      satuan,
      lokasi,
      stokMinimum,
    } = req.body;
    const data = await prisma.barang.findUnique({
      where: {
        kode,
      },
    });
    if (data) {
      return res.status(400).json({
        message: "kode tersebut sudah di gunakan",
      });
    }
    // cek nama
    const obat = await prisma.barang.findFirst({
      where: {
        nama,
      },
    });
    if (obat) {
      return res.status(400).json({
        message: "Obat tersebut sudah ada",
      });
    }
    // upload data
    const posting = await prisma.barang.create({
      data: {
        nama,
        kode,
        stok: Number(stok),
        hargaSatuan: Number(hargaSatuan),
        kadaluarsa: new Date(kadaluarsa),
        lokasi,
        satuan,
        stokMinimum: Number(stokMinimum),
        kategoriId: Number(kategoriId),
        supplierId: Number(supplierId),
      },
    });
    return res.status(201).json({
      message: "Data berhasil di kirim",
      data: posting,
>>>>>>> 3ad2362340268a5d637d4e9753be6f3810b485d8
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

<<<<<<< HEAD
//update barang
export const updateBarang = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      kode,
      nama,
      satuan,
      stokMinimum,
      hargaSatuan,
      kadaluarsa,
      lokasi,
      kategoriId,
      supplierId,
    } = req.body;

    const kodeBarang = await prisma.barang.findUnique({
      where: { kode },
    });
    if (!kodeBarang) {
      return res.status(400).json({
        message: "Kode tidak ditemukan",
      });
    }
    const barang = await prisma.barang.findUnique({
      where: { id: Number(id) },
    });

    if (!barang) {
      return res.status(404).json({
        message: "Data tidak ditemukan",
      });
    }
    const updated = await prisma.barang.update({
      where: { id: Number(id) },
      data: {
        kode,
        nama,
        satuan,
        stokMinimum: stokMinimum ? Number(stokMinimum) : undefined,
        hargaSatuan: hargaSatuan ? Number(hargaSatuan) : undefined,
        kadaluarsa: kadaluarsa ? new Date(kadaluarsa) : undefined,
        lokasi: lokasi ?? undefined,
        kategoriId: kategoriId ? Number(kategoriId) : undefined,
        supplierId: supplierId ? Number(supplierId) : undefined,
      },
    });

    return res.status(200).json({
      message: "Barang berhasil diupdate",
      data: updated,
=======
// update barang
export const updateBarang = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nama,
      kode,
      stok,
      kategoriId,
      supplierId,
      hargaSatuan,
      kadaluarsa,
      satuan,
      lokasi,
      stokMinimum,
    } = req.body;
    // cek id
    const iddata = await prisma.barang.findFirst({
      where: {
        id: Number(id),
      },
    });
    if (!iddata) {
      return res.status(400).json({
        message: "Update gagal silahkan coba ulang",
      });
    }
    const dataUpdate = await prisma.barang.update({
      where: {
        id: Number(id),
      },
      data: {
        nama,
        kode,
        stok: Number(stok),
        hargaSatuan: Number(hargaSatuan),
        kadaluarsa: new Date(kadaluarsa),
        lokasi,
        satuan,
        stokMinimum: Number(stokMinimum),
        kategoriId: Number(kategoriId),
        supplierId: Number(supplierId),
      },
    });
    return res.status(200).json({
      message: "Data berhasil di update",
      data: dataUpdate,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

//delete barang
export const deleteBarang = async (req, res) => {
  try {
    const { id } = req.params;
    const finid = await prisma.barang.findFirst({
      where: {
        id: Number(id),
      },
    });
    if (!finid) {
      return res.status(400).json({
        message: "hapus data gagal silakan coba lagi",
      });
    }
    const data = await prisma.barang.delete({
      where: {
        id: Number(id),
      },
    });
    return res.status(200).json({
      message: "Data berhasil di hapus",
      data,
>>>>>>> 3ad2362340268a5d637d4e9753be6f3810b485d8
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
