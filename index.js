const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'donut-smp.net',  // IP server[citation:3]
  port: 25565,
  username: 'FondBasil702237',  // SOSTITUISCI CON LE TUE CREDENZIALI
  auth: 'microsoft'        // o 'mojang' per account legacy
});

bot.on('spawn', () => {
  console.log('Bot connesso al server!');
  
  // Movimento anti-AFK: salta e ruota ogni 30 secondi
  setInterval(() => {
    const azioni = ['jump', 'forward', 'back'];
    const azione = azioni[Math.floor(Math.random() * azioni.length)];
    bot.setControlState(azione, true);
    setTimeout(() => bot.setControlState(azione, false), 1000);
    
    // Ruota la testa casualmente
    bot.look(Math.random() * Math.PI * 2, Math.random() * Math.PI);
  }, 30000);
});

bot.on('end', () => console.log('Disconnesso!'));
