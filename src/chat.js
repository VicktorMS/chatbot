const { askLLM } = require('./llm');
const { log } = require('./utils');

// Histórico de conversa por jogador (últimas mensagens para contexto)
const chatHistory = new Map();
const MAX_HISTORY = 10;

function setupChat(bot, prefix) {
  log(`Chat ativo. Use "${prefix} <mensagem>" no chat do servidor.`);

  bot.on('chat', async (username, message) => {
    // ignora próprias mensagens
    if (username === bot.username) return;

    // verifica prefixo
    if (!message.startsWith(prefix)) return;

    const userMessage = message.slice(prefix.length).trim();
    if (!userMessage) {
      bot.chat(`Use: ${prefix} <sua mensagem>`);
      return;
    }

    log(`[${username}]: ${userMessage}`);

    // monta histórico do jogador
    if (!chatHistory.has(username)) {
      chatHistory.set(username, []);
    }
    const history = chatHistory.get(username);
    history.push({ role: 'user', content: userMessage });

    // mantém só as últimas mensagens
    if (history.length > MAX_HISTORY) {
      history.splice(0, history.length - MAX_HISTORY);
    }

    try {
      const reply = await askLLM(username, history);
      log(`[Bot → ${username}]: ${reply}`);

      history.push({ role: 'assistant', content: reply });

      // Minecraft limita chat a 256 chars, divide se necessário
      const chunks = splitMessage(reply, 200);
      for (const chunk of chunks) {
        bot.chat(chunk);
        // pequeno delay entre mensagens pra não ser kickado por spam
        await sleep(600);
      }
    } catch (err) {
      log(`Erro no LLM: ${err.message}`);
      bot.chat('Ops, deu um erro aqui. Tenta de novo!');
    }
  });
}

function splitMessage(text, maxLen) {
  const chunks = [];
  while (text.length > 0) {
    if (text.length <= maxLen) {
      chunks.push(text);
      break;
    }
    // tenta quebrar em espaço
    let splitAt = text.lastIndexOf(' ', maxLen);
    if (splitAt === -1) splitAt = maxLen;
    chunks.push(text.slice(0, splitAt));
    text = text.slice(splitAt).trimStart();
  }
  return chunks;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = { setupChat };
