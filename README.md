# Minecraft ChatBot

Bot para servidores Minecraft Forge/NeoForge (pirata) que fica permanentemente online e funciona como chatbot inteligente usando LLM.

## O que é

Um bot headless (sem client gráfico) que se conecta ao seu servidor Minecraft como um jogador real. Ele fica online 24/7, se move sozinho para não ser kickado por AFK, e responde mensagens no chat usando inteligência artificial (Groq + Llama 3.3 70B) — tudo **gratuitamente**.

## O que faz

- **Fica online permanentemente** — reconecta automaticamente se cair ou for kickado
- **Anti-AFK** — se move, olha ao redor e pula aleatoriamente para simular um jogador real
- **Chatbot com IA** — responde mensagens no chat do servidor de forma natural e divertida
- **Histórico por jogador** — lembra das últimas mensagens de cada jogador para manter contexto
- **Respawn automático** — se morrer, respawna sozinho

## Como funciona

### Arquitetura

```
src/
├── index.js      # Ponto de entrada, config e auto-reconexão
├── bot.js        # Criação do bot Mineflayer e setup
├── chat.js       # Listener de chat, histórico e envio de mensagens
├── llm.js        # Integração com Groq API (Llama 3.3 70B)
├── anti-afk.js   # Movimentos aleatórios periódicos
└── utils.js      # Logger com timestamp
```

### Tecnologias

| Componente | Tecnologia | Custo |
|---|---|---|
| Client MC | [Mineflayer](https://github.com/PrismarineJS/mineflayer) | Grátis |
| LLM | [Groq](https://groq.com) (Llama 3.3 70B) | Grátis (6k req/dia) |
| Runtime | Node.js | Grátis |

### Fluxo do Chat

1. Jogador digita `!bot <mensagem>` no chat do servidor
2. Bot captura a mensagem e busca o histórico do jogador
3. Envia para o Groq API com system prompt configurado
4. Recebe a resposta e envia de volta no chat do Minecraft
5. Mensagens longas são divididas automaticamente (limite de 256 chars do MC)

## Setup

### Pré-requisitos

- [Node.js](https://nodejs.org) 18+
- Conta Groq (grátis): https://console.groq.com

### Instalação

```bash
cd minecraft/chatbot
npm install
```

### Configuração

Edite o arquivo `.env`:

```env
MC_HOST=localhost        # IP do servidor
MC_PORT=25565            # Porta do servidor
MC_USERNAME=ChatBot      # Nome do bot no jogo
MC_VERSION=1.21.1        # Versão do Minecraft

GROQ_API_KEY=gsk_xxx     # Sua chave da Groq API

ANTI_AFK_INTERVAL=30000  # Intervalo de movimento (ms)
CHAT_PREFIX=!bot          # Prefixo para acionar o bot
```

### Executar

```bash
npm start
```

### Rodar como serviço (24/7)

Com PM2:

```bash
npm install -g pm2
pm2 start src/index.js --name minecraft-chatbot
pm2 save
pm2 startup
```

## Personalização

### Mudar a personalidade do bot

Edite o `SYSTEM_PROMPT` em `src/llm.js`. O bot atualmente finge ser um jogador real e responde de forma casual.

### Mudar o modelo de IA

No `src/llm.js`, troque o `model` para qualquer modelo disponível no Groq:
- `llama-3.3-70b-versatile` (padrão, melhor qualidade)
- `llama-3.1-8b-instant` (mais rápido, menor qualidade)
- `mixtral-8x7b-32768` (bom equilíbrio)
