const express = require('express');
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
  <html><head><title>REBELS MD BOT</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body{background:#0a0a0a;color:white;text-align:center;font-family:sans-serif;padding:20px}
    .box{background:#1a1a1a;padding:25px;border-radius:20px;max-width:400px;margin:auto;border:2px solid #ffcc00}
    img{width:150px;height:150px;border-radius:50%;border:3px solid #ffcc00;object-fit:cover}
    input{width:90%;padding:12px;border-radius:10px;border:none;margin:10px 0}
    button{background:#ffcc00;padding:12px 20px;border:none;border-radius:10px;font-weight:bold;width:95%}
    .code{font-size:28px;letter-spacing:5px;color:#ffcc00;margin:15px}
  </style></head>
  <body>
    <div class="box">
      <img src="/bot.jpg">
      <h1>🔥 REBELS MD BOT 🔥</h1>
      <p>Enter your WhatsApp number to pair</p>
      <input id="num" placeholder="e.g 2348163893071">
      <button onclick="pair()">GET PAIRING CODE</button>
      <div class="code" id="code"></div>
      <p>Built by Kelvin | +234 816 389 3071</p>
      <p style="font-size:12px;color:#aaa">REBELS CLAN BOT</p>
    </div>
    <script>
      async function pair(){
        let num = document.getElementById('num').value;
        document.getElementById('code').innerText = 'Loading...';
        let r = await fetch('/pair', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({number:num})});
        let d = await r.json();
        document.getElementById('code').innerText = d.code || d.error;
      }
    </script>
  </body></html>
  `);
});

app.post('/pair', async (req, res) => {
  try {
    let number = req.body.number.replace(/[^0-9]/g, '');
    const { state, saveCreds } = await useMultiFileAuthState('session');
    const sock = makeWASocket({ auth: state, printQRInTerminal: false });
    sock.ev.on('creds.update', saveCreds);
    let code = await sock.requestPairingCode(number);
    res.json({ code });
  } catch(e){ res.json({ error: e.message }); }
});

app.listen(PORT, () => console.log('REBELS MD BOT WEB PAIRING started on port ' + PORT));
