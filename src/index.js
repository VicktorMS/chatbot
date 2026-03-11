require('dotenv').config();
const { createBot } = require('./bot');
const { log } = require('./utils');

const config = {
  host: process.env.MC_HOST || 'localhost',
  port: parseInt(process.env.MC_PORT) || 25565,
  username: process.env.MC_USERNAME || 'ChatBot',
  version: process.env.MC_VERSION || '1.21.1',
  chatPrefix: process.env.CHAT_PREFIX || '!bot',
  antiAfkInterval: parseInt(process.env.ANTI_AFK_INTERVAL) || 30000,
};

log(`Iniciando bot "${config.username}" em ${config.host}:${config.port}`);
log(`Versão: ${config.version} | Prefixo: ${config.chatPrefix}`);

function startBot() {
  const bot = createBot(config);

  bot.on('end', (reason) => {
    log(`Desconectado: ${reason}. Reconectando em 5s...`);
    setTimeout(startBot, 5000);
  });

  bot.on('kicked', (reason) => {
    log(`Kickado: ${reason}. Reconectando em 10s...`);
    setTimeout(startBot, 10000);
  });

  bot.on('error', (err) => {
    log(`Erro: ${err.message}`);
  });
}

startBot();
