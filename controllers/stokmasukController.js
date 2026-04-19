import prisma from "../lib/config.js";

//stok masuk get

export const Getstokmasuk = async (req, res) => {
  try {
    const data = await prisma.stokMasuk.findMany();
    return res.status(200).json({
      message: "Data stok masuk",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

//post stok masuk
// export const PostStokmasuk = async (req, res) => {
//   try {
//     const {
//       barangId,
//       userId,
//       hargaBeli,
//       kadaluarsa,
//       keterangan,
//       noDokumen,
//       jumlah,
//       sisa,
//       tanggal,
//     } = req.body;
//     const result = await prisma.$transaction(async (tx) => {
//       // cek jumlah
//       if (barang <= 0) {
//         return res.status(400).json({
//           message: "Jumlah tidak boleh kosong",
//         });
//       }
//       //cek barang
//       const barang = await tx.barang.findFirst({
//         where: { id: Number(barangId) },
//       });
//       if (barang) {
//         return res.status(400).json({
//           message: "Barang tidak di temukan",
//         });
//       }
//       // post masuk stok
//       const stokmasuk = await tx.stokMasuk.create({
//         data: {
//           barangId,
//           userId,
//           jumlah,
//           tanggal: tanggal ? new Date(tanggal) : new Date(),
//           hargaBeli: Number(hargaBeli),
//           keterangan,
//           noDokumen,
//           kadaluarsa: kadaluarsa ? new Date(kadaluarsa) : new Date(),
//           sisa: sisa ? Number(sisa) : sisa,
//         },
//       });
//       // update
//       await tx.barang.update({
//         where: {
//           id: Number(barangId),
//         },
//         data: {
//           stok: {
//             increment: Number(jumlah),
//           },
//         },
//       });
//       return stokmasuk;
//     });
//     return res.status(201).json({
//       message: "Data berhasil di kirim",
//       data: result,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       message: "internal server error",
//       error: error.message,
//     });
//   }
// };

export const PostStokmasuk = async (req, res) => {
  try {
    const {
      barangId,
      userId,
      hargaBeli,
      kadaluarsa,
      keterangan,
      noDokumen,
      jumlah,
      tanggal,
    } = req.body;

    // ✅ validasi jumlah
    if (!jumlah || Number(jumlah) <= 0) {
      return res.status(400).json({
        message: "Jumlah tidak boleh kosong atau <= 0",
      });
    }

    const result = await prisma.$transaction(async (tx) => {
      // ✅ cek barang
      const barang = await tx.barang.findFirst({
        where: { id: Number(barangId) },
      });

      if (!barang) {
        throw new Error("Barang tidak ditemukan");
      }

      // ✅ create stok masuk
      const stokmasuk = await tx.stokMasuk.create({
        data: {
          barangId: Number(barangId),
          userId: Number(userId),
          jumlah: Number(jumlah),
          sisa: Number(jumlah),
          tanggal: tanggal ? new Date(tanggal) : new Date(),
          hargaBeli: hargaBeli ? Number(hargaBeli) : null,
          keterangan,
          noDokumen,
          kadaluarsa: kadaluarsa ? new Date(kadaluarsa) : null,
        },
      });

      // ✅ update stok barang
      await tx.barang.update({
        where: { id: Number(barangId) },
        data: {
          stok: {
            increment: Number(jumlah),
          },
        },
      });

      return stokmasuk;
    });

    return res.status(201).json({
      message: "Data berhasil dikirim",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "internal server error",
    });
  }
};
