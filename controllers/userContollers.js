import prisma from "../lib/config.js";
import bcrypt from "bcrypt";

export const getUser = async (req, res) => {
  try {
    const data = await prisma.user.findMany();
    res.status(200).json({
      Message: "Data sukses",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      Message: "internal server error",
      error: error.message,
    });
  }
};

// delete user
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({
      where: {
        id: Number(id),
      },
    });
    if (!user) {
      return res.status(400).json({
        message: "user tidak di temukan",
      });
    }
    await prisma.user.delete({
      where: {
        id: Number(id),
      },
    });
    return res.status(200).json({
      message: "User berhasil di hapus",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// register
export const Registeruser = async (req, res) => {
  try {
    const { username, password, role, nama } = req.body;
    // cek user
    const existingUser = await prisma.user.findUnique({
      where: {
        username,
      },
    });
    if (existingUser) {
      return res.status(400).json({
        message: `Maaf username ${username} sudah terdaftar`,
      });
    }
    // hashpasword
    const Hashing = await bcrypt.hash(password, 10);
    // create new user
    const newuser = await prisma.user.create({
      data: {
        username: username,
        password: Hashing,
        role: role,
        nama: nama,
      },
    });
    return res.status(201).json({
      message: "User berhasil terdaftar",
      newuser: {
        username: newuser.username,
        role: newuser.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

//login
export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({
        message: "Username dan password harap di isi",
      });
    }
    const user = await prisma.user.findUnique({
      where: {
        username,
      },
    });
    if (!user) {
      return res.status(400).json({
        message: `user ${username} tidak di temukan`,
      });
    }
    const passwordNotsame = await bcrypt.compare(password, user.password);
    if (!passwordNotsame) {
      return res.status(400).json({
        message: "Password anda salah",
      });
    }
    return res.status(200).json({
      message: "Login berhasil",
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
