// Servidor de salas do Battle Fank (apresenta os jogadores uns aos outros)
const { PeerServer } = require('peer');
const port = process.env.PORT || 9000;
PeerServer({ port, path: '/bf' }, () => console.log('Servidor ligado na porta ' + port));
