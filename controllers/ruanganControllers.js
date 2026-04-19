import prisma from "../lib/config.js";

export const getRuangan = async (req, res) => {
  try {
    const data = await prisma.ruangan.findMany();
    return res.status(200).json({
      message: "Data ruangan",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

//post ruangan
export const postRuangan = async (req, res) => {
  try {
    const { nama } = req.body;

    // ✅ validasi
    if (!nama || nama.trim() === "") {
      return res.status(400).json({
        message: "Nama ruangan wajib diisi",
      });
    }

    // ✅ cek apakah sudah ada
    const existing = await prisma.ruangan.findUnique({
      where: { nama },
    });

    if (existing) {
      return res.status(400).json({
        message: "Ruangan sudah ada",
      });
    }

    // ✅ create
    const newRuangan = await prisma.ruangan.create({
      data: {
        nama,
      },
    });

    return res.status(201).json({
      message: "Data ruangan berhasil ditambahkan",
      data: newRuangan,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
