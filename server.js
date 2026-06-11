const WebSocket = require('ws');

// 8080-portda WebSocket server ishga tushadi
const wss = new WebSocket.Server({ port: 8080 });

// Tizimga ulangan barcha foydalanuvchilarni (klientlarni) saqlash uchun to'plam
const clients = new Set();

wss.on('connection', function connection(ws) {
  clients.add(ws);
  console.log('Klinika tizimiga yangi foydalanuvchi ulandi. Jami faol: ', clients.size);

  // Biror klientdan xabar kelganda
  ws.on('message', function incoming(message) {
    console.log('Kelgan xabar xomashyosi: %s', message);
    
    // Kelgan xabarni barcha ulangan sahifalarga (aynan Admin panelga) parallel ravishda tarqatamiz (Broadcast)
    clients.forEach(function each(client) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString()); 
      }
    });
  });

  // Foydalanuvchi sahifani yopganda uni ro'yxatdan o'chiramiz
  ws.on('close', () => {
    clients.delete(ws);
    console.log('Foydalanuvchi tizimdan chiqdi. Qoldi: ', clients.size);
  });
});

console.log("Med Clinic WebSocket backend 8080-portda muvaffaqiyatli ishlamoqda...");