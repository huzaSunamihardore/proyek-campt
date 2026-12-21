import bcrypt from "bcrypt";
import { accounts } from "../data/account.js";
import { sendResponse } from "../respons/response.js";

// GET /accounts - lihat semua akun
function getAllAccounts(req, res) {
  try {
    return sendResponse(res, 200, true, "Data semua akun", accounts);
  } catch (error) {
    return sendResponse(res, 500, false, "Terjadi kesalahan server", null);
  }
}

// GET /accounts/:id - lihat 1 akun berdasarkan id
function getAccountById(req, res) {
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
    return sendResponse(res, 500, false, "Terjadi kesalahan server", null);
  }
}

export {getAllAccounts, getAccountById }