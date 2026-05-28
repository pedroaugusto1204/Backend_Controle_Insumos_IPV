# Sistema de Controle de Estoque de Toners e Cilindros

Backend robusto desenvolvido em Node.js com Express e PostgreSQL para gestão de insumos de impressão.

## Tecnologias
- **Node.js** & **Express**
- **Sequelize ORM** (PostgreSQL)
- **JWT** (Autenticação)
- **Joi** (Validação)
- **Winston** (Logs)
- **Swagger** (Documentação)
- **Jest** (Testes)

## Arquitetura
O projeto segue uma arquitetura MVC com separação de responsabilidades:
- `controllers/`: Gerenciamento de requisições e respostas.
- `services/`: Lógica de negócio e regras de validação complexas.
- `repositories/`: Camada de abstração do banco de dados.
- `models/`: Definições das tabelas e associações.
- `middlewares/`: Segurança, autenticação e tratamento de erros.

## Como Iniciar

1. **Configurar Ambiente**:
   Crie um arquivo `.env` baseado no `.env.example` e preencha as credenciais do seu banco PostgreSQL.

2. **Instalar Dependências**:
   ```bash
   npm install
   ```

3. **Rodar Migrations**:
   ```bash
   npm run db:migrate
   ```

4. **Iniciar o Servidor**:
   ```bash
   # Desenvolvimento
   npm run dev

   # Produção
   npm start
   ```

5. **Documentação**:
   Acesse `http://localhost:3000/api-docs` para visualizar a documentação Swagger.

## Escopos de Usuário
- **ADMIN**: Acesso total ao sistema.
- **GERENTE**: Gestão de produtos, impressoras e movimentações.
- **OPERADOR**: Registro de entradas e saídas e consulta de estoque.

## Endpoints Principais
- `POST /api/auth/register`: Registro de usuário.
- `POST /api/auth/login`: Login e obtenção de token JWT.
- `GET /api/products`: Listagem de toners e cilindros.
- `POST /api/movimentacoes`: Registro de entrada/saída de estoque.
- `GET /api/printers`: Listagem de impressoras.
