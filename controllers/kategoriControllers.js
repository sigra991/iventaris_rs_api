import prisma from "../lib/config.js";

//get kategori
export const getKategori = async (req, res) => {
  try {
    const kategori = await prisma.kategori.findMany();
    return res.status(200).json({
      message: "Data kategori",
      kategori,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

//add kategori
export const postKategori = async (req, res) => {
  try {
    const { nama } = req.body;

    const postKategori = await prisma.kategori.findFirst({
      where: {
        nama: nama,
      },
    });
    if (postKategori) {
      return res.status(400).json({
        message: "Nama kategori sudah ada",
      });
    }
    const newkategori = await prisma.kategori.create({
      data: {
        nama: nama,
      },
    });
    return res.status(201).json({
      message: "Kategori berhasil di tambahkan",
      data: newkategori,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

//update kategori
export const updateKategori = async (req, res) => {
  try {
    const { nama } = req.body;
    const { id } = req.params;
    const kategori = await prisma.kategori.findFirst({
      where: {
        id: Number(id),
      },
    });
    if (!kategori) {
      return res.status(400).json({
        message: "kategori tidak di temukan",
      });
    }
    const update = await prisma.kategori.update({
      where: {
        id: Number(id),
      },
      data: {
        nama: nama,
      },
    });
    return res.status(200).json({
      message: "Data berhasil di update",
      data: update,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

//delete kategori
export const deleteKategori = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await prisma.kategori.findFirst({
      where: {
        id: Number(id),
      },
    });
    if (!data) {
      return res.status(400).json({
        message: "Data tidak di temukan",
      });
    }
    await prisma.kategori.delete({
      where: {
        id: Number(id),
      },
    });
    return res.status(200).json({
      message: "Data berhasil di hapus",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
