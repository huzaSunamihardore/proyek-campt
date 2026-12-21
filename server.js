import express from "express";
import { getAllAccounts, getAccountById  } from "./controller/accountController.js";

const PORT = 4000
const app = express();

app.use (express.json());

app.get("/accounts", getAllAccounts);
app.get("/account/:id", getAccountById);

app.listen(PORT, () => {
    console.log(`Server Berjalan di http://localhost:${PORT}`);
}); 


