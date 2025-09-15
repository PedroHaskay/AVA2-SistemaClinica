# 🏥 Sistema de Atendimento Inteligente para Clínicas Médicas

Este projeto é uma aplicação web desenvolvida em **Vue.js (frontend)** e **Node.js + Express (backend)** com banco de dados **MongoDB Atlas**.  
O sistema permite o cadastro de pacientes e secretários, login seguro com JWT, agendamento de consultas e integração com APIs externas (ViaCEP e OpenWeatherMap versão gratuita).

-------------------------------------------------------------------------------------------------------------------------------------------------------------

## 🚀 Funcionalidades
- Cadastro e login seguro de **pacientes** e **secretários**.
- Autenticação via **JWT**.
- Agendamento de consultas com verificação de horários disponíveis.
- Busca automática de endereço pelo **CEP (ViaCEP)**.
- Integração com API gratuita do **OpenWeatherMap** para previsão no dia da consulta.
- Painel administrativo (acesso exclusivo de secretários/admins) para gerenciar agendamentos.

-------------------------------------------------------------------------------------------------------------------------------------------------------------

## 🛠️ Tecnologias Utilizadas
### Backend
- Node.js + Express
- MongoDB Atlas (Mongoose)
- JWT (autenticação)
- Bcrypt.js (hash de senha)
- Axios (requisições HTTP)

### Frontend
- Vue.js 3 + Vite
- Vue Router
- Pinia (store)
- Axios

-------------------------------------------------------------------------------------------------------------------------------------------------------------

# 📦 Instalação e Execução

 1. Clonar o repositório
```bash
git clone https://github.com/PedroHaskay/AVA2-SistemaClinica.git

-------------------------------------------------------------------------------------------------------------------------------------------------------------

2. Configurar o backend
cd backend
npm install

Crie um arquivo .env dentro de backend/baseado no arquivo .env.example.(ajuste suas chaves reais):

Exemplo de .env.example: 

PORT=4000
# Configuração padrão para MongoDB rodando localmente
MONGO_URI=mongodb://127.0.0.1:27017/sistemaclinica
# (Opcional) Caso use MongoDB Atlas (nuvem)
# MONGO_URI=mongodb+srv://SEU_USUARIO:SUA_SENHA@SEU_CLUSTER.mongodb.net/sistemaclinica?retryWrites=true&w=majority
JWT_SECRET=Add_chave_segura
OPENWEATHER_API_KEY=Add_sua_api_key_openweather

Rodar o servidor:
npm run dev

-------------------------------------------------------------------------------------------------------------------------------------------------------------

3. Configurar o frontend
cd ../frontend
npm install
npm run dev

Acesse o sistema em: http://localhost:5173

-------------------------------------------------------------------------------------------------------------------------------------------------------------

Eu rodei este projeto com MongoDB Atlas (nuvem). Pois meu Pc não conseguiu rodar com MongoDB + srv (localmente no Computador).

Abaixo vai instruçoes para rodar tanto no MongoDB Atlas (nuvem). Quanto no MongoDB + srv (localmente no seu Computador)

🗄️ Usando o MongoDB Localmente
🔹 Passo 1 – Instalar o MongoDB

Vá até o site oficial: https://www.mongodb.com/try/download/community

Baixe a versão correspondente ao seu sistema operacional (Windows, Linux ou macOS).

Instale com as opções padrão.
👉 No Windows, marque a opção Install MongoDB as a Service (assim o Mongo já inicia junto com o sistema).

🔹 Passo 2 – Iniciar o MongoDB

No Windows: o serviço geralmente já sobe sozinho.
Para verificar, abra o Prompt de Comando (cmd) e digite:

net start MongoDB

Ou para parar:

net stop MongoDB

No Linux/macOS: geralmente roda com:
mongod

Se estiver funcionando, o MongoDB estará disponível na porta 27017.

🔹 Passo 3 – Testar a Conexão

Instale o MongoDB Compass (GUI oficial)
Download Compass:https://www.mongodb.com/try/download/compass

Abra o Compass e use a URI:

mongodb://127.0.0.1:27017


Você já consegue ver e criar bancos/tabelas (coleções).

🔹 Passo 4 – Configurar no Projeto

No seu .env, coloque a URI local:

MONGO_URI=mongodb://127.0.0.1:27017/sistemaclinica

👉 O Mongo cria o banco sistemaclinica automaticamente quando você salvar o primeiro dado.

🔹 Usando MongoDB Atlas 

Crie uma conta gratuita em:https://account.mongodb.com/account/register
Se já tive uma conta acesse por:https://account.mongodb.com/account/login

Crie um Cluster gratuito.
Crie um usuário de banco de dados com login e senha.

Pegue a connection string (URI) no Atlas.
Vai ter este formato: MONGO_URI=mongodb+srv://SEU_USUARIO:SUA_SENHA@SEU_CLUSTER.mongodb.net/sistemaclinica?retryWrites=true&w=majority

Acesse o sistema em: http://localhost:5173

🛠️ Dica Extra — Acessando o Banco pelo VS Code

Você pode instalar a extensão oficial MongoDB for VS Code.
Com ela é possível:

Conectar diretamente ao seu cluster do MongoDB Atlas.
Executar queries (find, deleteOne, insertOne etc).
Gerenciar coleções sem precisar do Mongo Compass.

Basta apenas ir nas área de extensão do VS code e pesquisar por: MongoDB for VS Code
Ou
Usar o Link da extensão: MongoDB for VS Code: https://marketplace.visualstudio.com/items?itemName=mongodb.mongodb-vscode

Para conectar basta abrir o MongoDB Panel no VS Code, colar sua MONGO_URI e conectar.


Trabalho acadêmico desenvolvido para a disciplina de DESENVOLVIMENTO BACKEND I.
Aluno: Pedro Henri Monteiro Rafael
Professor: LUCIANO DE PINNA VIEIRA
