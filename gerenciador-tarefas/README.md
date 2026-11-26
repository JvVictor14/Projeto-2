# TaskFlow – Gerenciador de Tarefas

Aplicação web em **Node.js + Express** (modelo request-response) desenvolvida para a disciplina de
Desenvolvimento de Software em Nuvem. Publicada na **AWS (EC2)** e no **Railway** a partir deste repositório.

## Rotas

| Rota        | Descrição                                           |
|-------------|-----------------------------------------------------|
| `/`         | Página inicial                                      |
| `/tarefas`  | Gerenciamento de tarefas (criar, concluir, filtrar) |
| `/sobre`    | Informações sobre o sistema                         |

Qualquer outra rota responde com uma página 404 em HTML.

## Estrutura

```
gerenciador-tarefas/
├── server.js          # servidor Express e rotas
├── package.json       # dependências e script "start"
├── .gitignore         # template Node.js
├── views/             # páginas HTML (index, tarefas, sobre, 404)
└── public/
    ├── css/style.css  # estilos (layout responsivo)
    └── js/            # menu.js e tarefas.js (executam no navegador)
```

## Requisitos

- [Node.js](https://nodejs.org) 18 ou superior
- Git

## Instalação e execução

```bash
git clone https://github.com/SEU-USUARIO/gerenciador-tarefas.git
cd gerenciador-tarefas
npm install
npm start
```

Abra no navegador: <http://localhost:3000>

A porta pode ser alterada com a variável de ambiente `PORT` (é assim que AWS e Railway definem a porta):

```bash
# Linux/macOS
PORT=8080 npm start

# Windows (PowerShell)
$env:PORT=8080; npm start
```

## Deploy

O passo a passo de AWS e Railway está em [`GUIA.md`](GUIA.md).
