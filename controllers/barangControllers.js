import prisma from '../lib/config.js';

//get barang
export const Getbarang = async (req, res) => {
  try {
    const data = await prisma.barang.findMany({
      include: { kategori: true, supplier: true },
    });
    return res.status(200).json({
      message: 'data barang berhasil di dapatkan',
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'internal server error',
      error: error.message,
    });
  }
};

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
        message: 'kode tersebut sudah di gunakan',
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
        message: 'Obat tersebut sudah ada',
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
      message: 'Data berhasil di kirim',
      data: posting,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'internal server error',
      error: error.message,
    });
  }
};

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
        message: 'Update gagal silahkan coba ulang',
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
      message: 'Data berhasil di update',
      data: dataUpdate,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'internal server error',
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
        message: 'hapus data gagal silakan coba lagi',
      });
    }
    const data = await prisma.barang.delete({
      where: {
        id: Number(id),
      },
    });
    return res.status(200).json({
      message: 'Data berhasil di hapus',
      data,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'internal server error',
      error: error.message,
    });
  }
};
