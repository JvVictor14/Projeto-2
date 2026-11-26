# Guia completo: Git/GitHub, AWS, Railway e apresentação

> Substitua sempre **SEU-USUARIO** pelo seu usuário do GitHub.
> Regra deste guia: só avance para a próxima etapa depois de confirmar o item **✅ Como verificar**.

Sumário
- Parte 0 – Rodar o projeto na sua máquina
- Parte 1 – Item 1 do professor: criar o repositório no GitHub
- Parte 2 – Item 2 do professor: clonar, alterar, commit e push
- Parte 3 – Item 3 do professor: deploy na AWS (EC2)
- Parte 4 – Item 4 do professor: deploy no Railway
- Parte 5 – Roteiro de apresentação e prints para o AVA
- Parte 6 – Solução de problemas

---

## Parte 0 – Rodar o projeto na sua máquina

**Pré-requisitos:** Node.js 18+ e Git instalados.

```bash
node -v      # deve mostrar v18 ou superior
npm -v
git --version
```
✅ Se algum comando não for reconhecido, instale: Node.js em https://nodejs.org (versão LTS) e Git em https://git-scm.com.

Entre na pasta do projeto e execute:

```bash
cd gerenciador-tarefas
npm install
npm start
```

✅ **Como verificar:**
1. O terminal mostra `Servidor rodando na porta 3000`.
2. O comando `npm install` criou a pasta `node_modules` e o arquivo `package-lock.json`.
3. No navegador, abra:
   - http://localhost:3000 → página inicial
   - http://localhost:3000/tarefas → adicione uma tarefa, marque como concluída, teste os filtros
   - http://localhost:3000/sobre → página sobre
   - http://localhost:3000/qualquer → página 404
4. Teste o menu no celular: aperte F12 no navegador → ícone de dispositivo móvel → o botão ☰ deve aparecer.

Para parar o servidor: `Ctrl + C`.

**Personalize antes de continuar:** abra `views/sobre.html` e `views/index.html` e coloque o nome do projeto/equipe se desejar.

---

## Parte 1 – Item 1: criar o repositório no GitHub

Esta parte pode ser feita **antes** do dia da apresentação.

### 1.1 Configurar o Git (somente na primeira vez no computador)

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email-do-github@exemplo.com"
```
✅ `git config --global --list` mostra seu nome e e-mail.

### 1.2 Criar o repositório vazio no site do GitHub

1. Entre em https://github.com e faça login.
2. Clique em **+** (canto superior direito) → **New repository**.
3. **Repository name:** `gerenciador-tarefas`
4. Marque **Public** (facilita clonar na AWS sem senha).
5. **Não** marque "Add a README", "Add .gitignore" nem "Choose a license" (o projeto já tem esses arquivos; marcar criaria conflito no primeiro push).
6. Clique em **Create repository**.

✅ A página seguinte mostra "Quick setup" com uma URL como `https://github.com/SEU-USUARIO/gerenciador-tarefas.git`.

> O `.gitignore` do template Node.js já está no projeto (ele ignora `node_modules/`, `.env`, logs etc.).

### 1.3 Enviar o projeto pela primeira vez

Dentro da pasta `gerenciador-tarefas`:

```bash
git init
git add .
git commit -m "Primeira versão do TaskFlow (Node.js + Express)"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/gerenciador-tarefas.git
git push -u origin main
```

Se o Git pedir login: usuário = seu usuário do GitHub; senha = **Personal Access Token** (a senha normal não funciona).
Para criar o token: GitHub → foto do perfil → **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)** → **Generate new token (classic)** → marque o escopo **repo** → copie o token (ele aparece uma única vez).

✅ **Como verificar:**
- `git status` mostra `nothing to commit, working tree clean`.
- `git log --oneline` mostra o commit.
- Ao atualizar a página do repositório no GitHub, aparecem `server.js`, `package.json`, `package-lock.json`, `.gitignore`, `README.md`, `GUIA.md`, `views/` e `public/`.
- A pasta `node_modules` **não** aparece no GitHub (o `.gitignore` está funcionando).

---

## Parte 2 – Item 2: Git/GitHub (clonar, alterar, commit, push)

Faça isto **durante a apresentação**, em uma pasta diferente da original, para mostrar o clone de verdade.

### 2.1 Clonar o repositório remoto

```bash
cd ~/Desktop            # ou qualquer pasta vazia
git clone https://github.com/SEU-USUARIO/gerenciador-tarefas.git
cd gerenciador-tarefas
```
✅ **Como verificar:** `ls` (ou `dir` no Windows) mostra os arquivos do projeto, e `git log --oneline` mostra o commit inicial.

### 2.2 Fazer uma alteração no código

Exemplo simples e visível: abra `views/sobre.html` e, dentro do primeiro `<section class="card">` (logo depois do parágrafo "O TaskFlow é uma aplicação web..."), adicione:

```html
        <p><strong>Equipe:</strong> Nome do Aluno 1 e Nome do Aluno 2</p>
```

(Opcional) Rode `npm install && npm start` e confirme em http://localhost:3000/sobre que a alteração aparece.

✅ **Como verificar:** `git status` mostra `modified: views/sobre.html`; `git diff` mostra a linha adicionada em verde.

### 2.3 Gerar nova versão (commit)

```bash
git add .
git commit -m "Adiciona nomes da equipe na página Sobre"
```
✅ **Como verificar:** `git log --oneline` mostra **dois** commits, o novo no topo.

### 2.4 Subir para o GitHub

```bash
git push origin main
```
✅ **Como verificar:** no GitHub, a página do repositório mostra o novo commit "Adiciona nomes da equipe na página Sobre" e, ao abrir `views/sobre.html`, a linha da equipe está lá. Clique em **commits** para mostrar o histórico com as duas versões.

---

## Parte 3 – Item 3: deploy na Amazon AWS (EC2)

**Serviço escolhido: Amazon EC2** (servidor virtual). É o caminho mais direto para o roteiro do professor: você cria a máquina, clona o repositório do GitHub e executa a aplicação.

> Dica de tempo: **crie a instância EC2 antes do demo do Git** (Parte 2). Ela leva cerca de 1 minuto para ficar pronta enquanto você mostra o Git.

### 3.1 Criar a instância

1. Entre em https://console.aws.amazon.com e faça login.
2. No canto superior direito, escolha uma **região** (por exemplo, *São Paulo – sa-east-1*) e use sempre a mesma.
3. Na busca, digite **EC2** e abra o serviço → botão laranja **Launch instance**.
4. Preencha:
   - **Name:** `gerenciador-tarefas`
   - **Application and OS Images (AMI):** **Ubuntu** → *Ubuntu Server 22.04 LTS* (ou 24.04 LTS), com o selo *Free tier eligible* se aparecer.
   - **Instance type:** `t2.micro` ou `t3.micro` (use o que estiver marcado *Free tier eligible* na sua conta).
   - **Key pair (login):** **Create new key pair** → nome `chave-tarefas`, tipo RSA, formato `.pem` → **Create**. O arquivo é baixado; guarde-o.
   - **Network settings:** clique em **Edit** e configure:
     - *Auto-assign public IP:* **Enable**
     - *Create security group*
     - Regra 1: **SSH**, porta 22, origem **Anywhere (0.0.0.0/0)** (necessário para o botão de conexão pelo navegador)
     - Clique em **Add security group rule** → *Type:* **Custom TCP**, *Port range:* **3000**, *Source:* **Anywhere (0.0.0.0/0)**
   - **Configure storage:** deixe o padrão (8 GiB).
5. Clique em **Launch instance**, depois **View all instances**.

✅ **Como verificar:** na lista de instâncias, a coluna **Instance state** fica **Running** e **Status check** muda para **2/2 checks passed** (pode levar 1–2 minutos). Selecione a instância e anote o **Public IPv4 address** (ex.: `54.x.x.x`).

### 3.2 Conectar na instância

Forma mais simples (sem precisar da chave):
1. Selecione a instância → botão **Connect** → aba **EC2 Instance Connect** → **Connect**.
2. Abre um terminal preto no navegador.

(Alternativa pelo seu terminal: `chmod 400 chave-tarefas.pem` e `ssh -i chave-tarefas.pem ubuntu@IP-PUBLICO`.)

✅ **Como verificar:** o terminal mostra algo como `ubuntu@ip-172-31-...:~$`.

### 3.3 Instalar Git e Node.js na instância

> Não use `sudo apt install nodejs` sozinho: o Ubuntu traz uma versão antiga do Node que não roda o Express atual. Use o repositório oficial NodeSource:

```bash
sudo apt update
sudo apt install -y git curl
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

✅ **Como verificar:**
```bash
node -v    # v20.x.x
npm -v
git --version
```

### 3.4 Baixar o código do GitHub

```bash
git clone https://github.com/SEU-USUARIO/gerenciador-tarefas.git
cd gerenciador-tarefas
npm install
```
✅ **Como verificar:** `ls` mostra `server.js`, `views`, `public`, `node_modules`. O `npm install` termina sem erros (avisos de *deprecated* são normais).

### 3.5 Executar a aplicação

```bash
npm start
```
✅ **Como verificar:** o terminal mostra `Servidor rodando na porta 3000`. (Opcional: abra uma segunda aba de terminal e rode `curl -I localhost:3000` → deve mostrar `HTTP/1.1 200 OK`.)

### 3.6 Acessar pelo navegador (URL pública)

No navegador do seu computador, digite:

```
http://IP-PUBLICO:3000
```
(use **http**, não https, e inclua `:3000`).

✅ **Como verificar:** a página inicial do TaskFlow aparece. Teste também `http://IP-PUBLICO:3000/tarefas` e `http://IP-PUBLICO:3000/sobre`. Se você clonou **depois** do push da Parte 2, a linha da equipe já aparece em `/sobre`.

### 3.7 (Recomendado) Manter rodando depois de fechar o terminal

Com `npm start`, a aplicação para quando você fecha o terminal. Para mantê-la ativa:

```bash
# pare o servidor atual com Ctrl + C, depois:
sudo npm install -g pm2
pm2 start server.js --name tarefas
pm2 status
```
✅ **Como verificar:** `pm2 status` mostra `tarefas` com status **online**, e o site continua abrindo no navegador.

Para atualizar a versão publicada depois de um novo `git push`:
```bash
cd ~/gerenciador-tarefas
git pull
pm2 restart tarefas
```

### 3.8 Ao terminar (evitar cobrança)

No console EC2: selecione a instância → **Instance state** → **Terminate instance** (apaga de vez) ou **Stop** (pausa; o IP público muda ao religar). Tire os prints **antes** de encerrar.

---

## Parte 4 – Item 4: deploy no Railway

> A interface do Railway muda com frequência; os nomes dos botões podem variar um pouco. A lógica é sempre a mesma.

### 4.1 Entrar com o GitHub

1. Acesse https://railway.com → **Login** → **Login with GitHub** → autorize.
   (O Railway pode pedir verificação da conta ou um plano de teste; siga as instruções da tela.)

✅ **Como verificar:** você vê o painel (*Dashboard*) do Railway com a opção **New Project**.

### 4.2 Criar o projeto a partir do repositório

1. Clique em **New Project** → **Deploy from GitHub repo**.
2. Se o repositório `gerenciador-tarefas` não aparecer, clique em **Configure GitHub App**, permita acesso a esse repositório (ou a todos) e volte.
3. Selecione `SEU-USUARIO/gerenciador-tarefas`.
4. Clique em **Deploy Now** (se solicitado).

O Railway detecta o `package.json`, executa `npm install` e depois `npm start`. Você **não precisa** configurar a porta: o Railway define a variável `PORT` e o `server.js` já a utiliza.

✅ **Como verificar:** clique no serviço → aba **Deployments** → no deploy mais recente abra **View logs**:
- Em *Build Logs* você vê a instalação das dependências.
- Em *Deploy Logs* aparece `Servidor rodando na porta XXXX`.
- O status do deploy fica **Active / Deployed** (sem erro em vermelho).

### 4.3 Gerar a URL pública

1. No serviço, abra **Settings** → seção **Networking** → **Public Networking** → **Generate Domain**.
2. Se perguntar a porta, informe o número que apareceu em `Servidor rodando na porta XXXX` nos logs.

✅ **Como verificar:** aparece uma URL terminando em `.up.railway.app`.

### 4.4 Testar a aplicação

Abra a URL gerada no navegador (começa com `https://`) e teste `/`, `/tarefas`, `/sobre`.

✅ **Como verificar:** as três páginas carregam normalmente e adicionar uma tarefa funciona.

> O Railway faz **redeploy automático** a cada `git push` na branch `main`. Se você fez o push da Parte 2 antes de conectar o repositório, ele já publica a versão modificada.

---

## Parte 5 – Roteiro de apresentação

### Antes de começar (checklist)
- [ ] Repositório criado no GitHub com o código e o `.gitignore` (Parte 1 – permitido antes).
- [ ] Node.js e Git instalados no seu computador; uma pasta vazia pronta para o `git clone`.
- [ ] Logado no console da AWS e no Railway, em abas separadas.
- [ ] Editor de código e terminal abertos.
- [ ] Chave `.pem` baixada (ou use EC2 Instance Connect).

### Ordem e tempo sugeridos (≈ 10–12 min)

| Min | O que fazer | O que falar | Print para o AVA |
|---|---|---|---|
| 0–1 | Abrir o repositório no GitHub | "Este é o repositório com o código e o `.gitignore` do template Node.js." | Página do repositório com os arquivos |
| 1–3 | **Item 1:** rodar localmente (`npm install`, `npm start`) e abrir `/`, `/tarefas`, `/sobre` | "A aplicação usa Express, tem 3 rotas e cada uma responde com HTML diferente." Adicione e conclua uma tarefa. Mostre uma rota inexistente (404). | Terminal com "Servidor rodando", e as 3 rotas no navegador |
| 3–4 | **Já inicie a criação da EC2** (Parte 3.1) | Enquanto a instância sobe, siga para o Git. | Tela de *Launch instance* / configurações |
| 4–7 | **Item 2:** `git clone`, alterar `sobre.html`, `git add`, `git commit`, `git push` | Explique cada comando. Mostre `git status`, `git log --oneline` e o commit novo no GitHub. | Terminal com clone, commit e push; GitHub com o novo commit |
| 7–10 | **Item 3 (AWS):** conectar na EC2, instalar Node/Git, clonar, `npm install`, `npm start` e abrir `http://IP:3000` | "Usei EC2 porque posso clonar o repositório e executar o Node.js diretamente. A porta 3000 foi liberada no Security Group." | Instância *Running*, terminal com a aplicação rodando, navegador com `http://IP:3000` (URL visível) |
| 10–12 | **Item 4 (Railway):** New Project → Deploy from GitHub repo → logs → Generate Domain → abrir URL | "O mesmo repositório foi publicado no Railway, que detecta o Node.js e usa a variável PORT." | Logs do deploy e navegador com a URL `.up.railway.app` visível |

### Como demonstrar cada requisito (resumo)

1. **Três rotas:** mostre `server.js` (as três linhas `app.get`), abra `/`, `/tarefas`, `/sobre` e comente que cada uma devolve um HTML diferente.
2. **Git/GitHub:** clone → alteração → commit → push, e confirme no GitHub que o commit apareceu.
3. **AWS:** mostre a instância *Running*, a aplicação executando no terminal e o site aberto no navegador com o IP público na barra de endereço.
4. **Railway:** mostre o repositório conectado, o deploy ativo, o domínio gerado e o site funcionando na URL.

### Dicas finais
- Nos prints, deixe a **barra de endereço visível** (comprova a URL da nuvem).
- Tenha o `GUIA.md` aberto para consultar os comandos.
- Se a AWS demorar, narre o que está acontecendo (Security Group, instalação do Node) em vez de ficar em silêncio.

---

## Parte 6 – Solução de problemas

| Sintoma | Causa provável | Solução |
|---|---|---|
| `git push` pede senha e rejeita | GitHub não aceita senha de conta | Use um Personal Access Token (Parte 1.3) |
| `git push` dá erro "rejected / fetch first" | O remoto tem commits que você não tem | `git pull origin main` e depois `git push origin main` |
| `Cannot find module 'express'` | Faltou `npm install` | Rode `npm install` na pasta do projeto |
| `EADDRINUSE` (porta em uso) | Outro processo usando a porta | Pare o outro (`Ctrl + C`, ou `pm2 stop tarefas`) ou use `PORT=3001 npm start` |
| Navegador não abre `http://IP:3000` na AWS | Porta 3000 não liberada ou aplicação parada | Confira a regra TCP 3000 no Security Group; confirme `pm2 status` ou `npm start` rodando; use **http** |
| Navegador troca para https e falha | Autocompletar do navegador | Digite `http://` completo ou use janela anônima |
| Botão *Connect* da EC2 não funciona | Porta 22 restrita | Libere SSH (22) para Anywhere no Security Group |
| `node -v` mostra versão antiga na EC2 | Instalou o Node do repositório padrão | Refaça a Parte 3.3 com NodeSource |
| Railway: *Application failed to respond* | Servidor não escuta a porta correta | Confirme que o `server.js` usa `process.env.PORT` e escuta em `0.0.0.0` (já está assim) |
| Railway: falha no *Build* | `package.json` ou arquivos não enviados ao GitHub | Confirme no GitHub que `package.json` está na raiz do repositório |
| Repositório não aparece no Railway | GitHub App sem permissão | Clique em *Configure GitHub App* e conceda acesso ao repositório |
