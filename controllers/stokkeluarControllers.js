import prisma from "../lib/config.js";

//get stok keluar
export const GetstokKeluar = async (req, res) => {
  try {
    const data = await prisma.stokKeluar.findMany();
    return res.status(200).json({
      message: "Data history",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

// post stok keluar
export const Poststokkeluar = async (req, res) => {
  try {
    const { barangId, userId, jumlah, tanggal, keterangan, ruanganId, tujuan } =
      req.body;
    const result = await prisma.$transaction(async (tx) => {
      // cek barang
      const barang = await tx.barang.findFirst({
        where: {
          id: Number(barangId),
        },
      });
      if (!barang) {
        return res.status(400).json({
          message: "Barang tidak di temukan",
        });
      }
      // post keluar stok
      const stokKeluar = await tx.stokKeluar.create({
        data: {
          barangId: Number(barangId),
          userId: Number(userId),
          ruanganId: Number(ruanganId),
          jumlah,
          tanggal,
          keterangan,
          tujuan,
        },
      });
      await tx.barang.update({
        where: {
          id: Number(barangId),
        },
        data: {
          stok: {
            decrement: Number(jumlah),
          },
        },
      });
      return stokKeluar;
    });
    return res.status(201).json({
      message: "Stok keluar berhasil",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
