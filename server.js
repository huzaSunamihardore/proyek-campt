import express from "express";
import {
  getAllAccounts,
  getAccountById,
  addAccount,
  updateAccount,
  deleteAccount,
} from "./controller/accountController.js";

const PORT = 4000;
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Account API Server</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body {
          height: 100%;
          background: radial-gradient(circle at top, #18181b 0%, #09090b 65%);
          color: #f4f4f5;
          font-family: system-ui, -apple-system, sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .card {
          text-align: center;
          padding: 40px 48px;
          border: 1px solid #5c5c68;
          border-radius: 16px;
          background: rgba(15, 15, 18, 0.85);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
        }
        .badge {
          display: inline-block;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #ef4444;
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.3);
          padding: 4px 10px;
          border-radius: 999px;
          margin-bottom: 16px;
        }
        h1 {
          font-size: clamp(36px, 6vw, 64px);
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        h1 span { color: #ef4444; }
        .endpoints {
          margin-top: 24px;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          font-family: ui-monospace, SFMono-Regular, monospace;
          font-size: 13px;
          color: #a1a1aa;
        }
        .endpoints code {
          background: #18181b;
          border: 1px solid #27272a;
          padding: 6px 10px;
          border-radius: 8px;
        }
      </style>
    </head>
    <body>
      <main class="card">
        <div class="badge">Online</div>
        <h1>Welcome My <span>Server</span></h1>
        <div class="endpoints">
          <code>Faiq</code>
          <code>&</code>
          <code>Huza</code>
        </div>
      </main>
    </body>
    </html>
  `);
});

app.get("/accounts", getAllAccounts);
app.post("/accounts", addAccount);
app.get("/account/:id", getAccountById);
app.put("/account/:id", updateAccount);
app.delete("/account/:id", deleteAccount);

app.listen(PORT, () => {
  console.log(`Server Berjalan di http://localhost:${PORT}`);
});
