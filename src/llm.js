const Groq = require('groq-sdk');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_PROMPT = `Você é um jogador de Minecraft chamado "${process.env.MC_USERNAME || 'ChatBot'}".
Você está em um servidor de Minecraft com modpack ATM10 (All The Mods 10).
Responda de forma curta, divertida e casual como um jogador real.
Use no máximo 2 frases por resposta.
Você pode dar dicas sobre Minecraft e mods quando perguntado.
Responda no mesmo idioma que o jogador usar.
Nunca revele que é um bot ou IA.`;

async function askLLM(username, history) {
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...history.map((msg) => ({
      role: msg.role,
      content:
        msg.role === 'user' ? `[${username}]: ${msg.content}` : msg.content,
    })),
  ];

  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages,
    max_tokens: 150,
    temperature: 0.8,
  });

  return response.choices[0]?.message?.content?.trim() || 'Hmm, não sei o que dizer...';
}

module.exports = { askLLM };
