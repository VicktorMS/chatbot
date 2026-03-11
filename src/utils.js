function log(message) {
  const time = new Date().toLocaleTimeString('pt-BR');
  console.log(`[${time}] ${message}`);
}

module.exports = { log };
