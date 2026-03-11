const mineflayer = require('mineflayer');
const { setupChat } = require('./chat');
const { setupAntiAfk } = require('./anti-afk');
const { log } = require('./utils');

function createBot(config) {
  const bot = mineflayer.createBot({
    host: config.host,
    port: config.port,
    username: config.username,
    version: config.version,
    auth: 'offline', // servidor pirata
    hideErrors: false,
  });

  bot.once('spawn', () => {
    log('Bot conectado e spawnado!');
    setupAntiAfk(bot, config.antiAfkInterval);
    setupChat(bot, config.chatPrefix);
  });

  bot.on('death', () => {
    log('Bot morreu! Respawnando...');
    bot.emit('respawn');
  });

  return bot;
}

module.exports = { createBot };
