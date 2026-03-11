const { log } = require('./utils');

const ACTIONS = ['forward', 'back', 'left', 'right'];

function setupAntiAfk(bot, intervalMs) {
  log(`Anti-AFK ativo (intervalo: ${intervalMs / 1000}s)`);

  setInterval(() => {
    if (!bot.entity) return;

    const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
    const duration = 500 + Math.random() * 1500; // 0.5s a 2s

    bot.setControlState(action, true);

    // olha pra um lado aleatório às vezes
    if (Math.random() > 0.5) {
      bot.look(
        bot.entity.yaw + (Math.random() - 0.5) * 1.5,
        bot.entity.pitch + (Math.random() - 0.5) * 0.5,
        false
      );
    }

    // pula às vezes
    if (Math.random() > 0.7) {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 300);
    }

    setTimeout(() => bot.setControlState(action, false), duration);
  }, intervalMs);
}

module.exports = { setupAntiAfk };
