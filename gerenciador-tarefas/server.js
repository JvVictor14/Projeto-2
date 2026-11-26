// Gerenciador de Tarefas - Node.js + Express (modelo request-response)
const express = require('express');
const path = require('path');

const app = express();

// Porta vem da variável de ambiente PORT (AWS/Railway). Localmente usa 3000.
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0'; // aceita conexões externas (necessário na nuvem)

// Arquivos estáticos (CSS e JavaScript do navegador)
app.use(express.static(path.join(__dirname, 'public')));

// Função auxiliar: responde com uma página HTML da pasta /views
const pagina = (arquivo) => (req, res) =>
  res.sendFile(path.join(__dirname, 'views', arquivo));

// ROTAS (cada uma responde com HTML diferente)
app.get('/', pagina('index.html'));          // Página inicial
app.get('/tarefas', pagina('tarefas.html')); // Gerenciamento de tarefas
app.get('/sobre', pagina('sobre.html'));     // Sobre o sistema

// Rota não encontrada -> 404 em HTML
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
