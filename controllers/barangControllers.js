import prisma from "../lib/config.js";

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
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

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
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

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
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
