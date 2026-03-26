import prisma from "../lib/config.js";

//post suplier
export const postSupplier = async (req, res) => {
  try {
    const { nama, alamat, telp } = req.body;

    // 1. Cek apakah supplier sudah ada
    const existingSupplier = await prisma.supplier.findFirst({
      where: {
        telp: telp,
      },
    });

    // Perbaikan: Cek eksistensi objeknya, bukan propertinya
    if (existingSupplier) {
      return res.status(400).json({
        message: "Nomor tersebut sudah terdaftar",
      });
    }

    // 2. Simpan data baru ke variabel
    const newSupplier = await prisma.supplier.create({
      data: {
        nama: nama,
        alamat: alamat,
        telp: telp,
      },
    });

    // 3. Kembalikan data dari variabel yang baru dibuat
    return res.status(201).json({
      message: "Data supplier berhasil ditambahkan",
      data: newSupplier, // Lebih praktis langsung kirim objeknya
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

//get supplier
export const getSupplier = async (req, res) => {
  try {
    const data = await prisma.supplier.findMany();
    return res.status(200).json({
      message: "Data supplier berhasil di temukan",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

//edit supplier
export const editSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama, alamat, telp } = req.body;
    const user = await prisma.supplier.findFirst({
      where: {
        id: Number(id),
      },
    });
    if (!user) {
      return res.status(400).json({
        message: "user tidak di temukan",
      });
    }
    const updated = await prisma.supplier.update({
      where: {
        id: Number(id),
      },
      data: {
        nama: nama,
        alamat: alamat,
        telp: telp,
      },
    });
    return res.status(200).json({
      message: "supplier berhasil terupdate",
      data: {
        nama: updated.nama,
        alamat: updated.alamat,
        telp: updated.telp,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

//delete
export const deleteSuplier = async (req, res) => {
  try {
    const { id } = req.params;
    const nonid = await prisma.supplier.findFirst({
      where: {
        id: Number(id),
      },
    });
    if (!nonid) {
      return res.status(400).json({
        message: "delete suplier gagal",
      });
    }
    const supplier = await prisma.supplier.delete({
      where: {
        id: Number(id),
      },
    });
    return res.status(200).json({
      message: "Supplier berhasil di hapus",
      supplier,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
