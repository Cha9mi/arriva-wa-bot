const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => res.send("ARRIVA STORE BOT ACTIVE"));
app.listen(PORT);

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  }
});

client.on("qr", qr => {
  qrcode.generate(qr, { small: true });
  console.log("SCAN QR WHATSAPP");
});

client.on("ready", () => {
  console.log("BOT ARRIVA STORE SIAP");
});

client.on("message", msg => {
  if (msg.body.toLowerCase() === "list") {
    const now = new Date();

    msg.reply(
`📌 *ARRIVA STORE | RESELLER PREMIUM APPS*

📅 Tanggal: ${now.toLocaleDateString("id-ID")}
⏰ Waktu: ${now.toLocaleTimeString("id-ID")}

1. Alight Motion
2. Bstation
3. Canva
4. CapCut
5. Cek Turnitin
6. ChatGPT
7. Disney+
8. Gemini
9. GetContact
10. HBO
11. iQIYI
12. Netflix
13. Payment
14. PicsArt
15. Prime Video
16. Spotify
17. Vidio
18. Vision+
19. Viu
20. WeTV
21. YouTube`
    );
  }
});

client.initialize();
