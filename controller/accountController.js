import bcrypt from "bcrypt";
import { accounts } from "../data/account.js";
import { sendResponse } from "../response/respons.js";

// GET /accounts - lihat semua akun
async function getAllAccounts(req, res) {
  try {
    return sendResponse(res, 200, true, "Data semua akun", accounts);
  } catch (error) {
    return sendResponse(res, 404, false, "Terjadi kesalahan server", null);
  }
}

// GET /accounts/:id - lihat 1 akun berdasarkan id
async function getAccountById(req, res) {
  try {
    const id = Number(req.params.id);
    const akun = accounts.find(function (item) {
      return item.id === id;
    });

    if (!akun) {
      return sendResponse(res, 404, false, "Akun tidak ditemukan", null);
    }

    return sendResponse(res, 200, true, "Detail akun", akun);
  } catch (error) {
    return sendResponse(res, 404, false, "Terjadi kesalahan server", null);
  }
}

// POST /accounts - menambahkan data akun baru

// Request ke-1: nextId masih 1 → akunBaru.id dapat 1, lalu nextId berubah jadi 2.
// Request ke-2: nextId sekarang 2 → akunBaru.id dapat 2, lalu nextId berubah jadi 3.
let nextId = 1;

async function addAccount(req, res) {
  try {
    // 1. Ambil data yang dikirim dari Postman (req.body)
    const { nama, email, password } = req.body;

    if (!nama || !email || !password) {
      return sendResponse(
        res,
        400,
        false,
        "nama, email, dan password wajib diisi",
        null,
      );
    }
    // 2. Hash password lalu buat objek akun baru
    const passwordHash = await bcrypt.hash(password, 10);

    const akunBaru = {
      id: nextId++,
      nama,
      email,
      passwordHash,
    };

    // 3. Masukkan ke array accounts
    accounts.push(akunBaru);

    // 4. Kirim balasan JSON lewat sendResponse
    return sendResponse(
      res,
      201,
      true,
      "Data akun berhasil ditambahkan",
      akunBaru,
    );
  } catch (error) {
    console.error("Error POST /accounts:", error);
    return sendResponse(res, 404, false, "Terjadi kesalahan pada server", null);
  }
}
async function updateAccount(req, res) {
  try {
    const id = Number(req.params.id);
    const akunDitemukan = accounts.find((item) => item.id === id);

    if (!akunDitemukan) {
      return sendResponse(res, 404, false, "Akun tidak ditemukan", null);
    }

    const { nama, email, password } = req.body ?? {};

    if (nama) akunDitemukan.nama = nama;
    if (email) akunDitemukan.email = email;

    const passwordBaru = password || "123456";
    akunDitemukan.passwordHash = await bcrypt.hash(passwordBaru, 10);

    return sendResponse(res, 200, true, "Akun diperbarui", {
      id: akunDitemukan.id,
      nama: akunDitemukan.nama,
      email: akunDitemukan.email,
    });
  } catch (error) {
    console.error("Error PUT /account/:id:", error);
    return sendResponse(res, 500, false, "Terjadi kesalahan server", null);
  }
}

async function deleteAccount(req, res) {
  try {
    const id = Number(req.params.id);
    const index = accounts.findIndex((item) => item.id === id);

    if (index === -1) {
      return sendResponse(res, 404, false, "Akun tidak ditemukan", null);
    }

    const [akunTerhapus] = accounts.splice(index, 1);

    return sendResponse(res, 200, true, "Akun berhasil dihapus", {
      id: akunTerhapus.id,
      nama: akunTerhapus.nama,
      email: akunTerhapus.email,
    });
  } catch (error) {
    console.error("Error DELETE /account/:id:", error);
    return sendResponse(res, 500, false, "Terjadi kesalahan server", null);
  }
}

export {
  getAllAccounts,
  getAccountById,
  addAccount,
  updateAccount,
  deleteAccount,
};
