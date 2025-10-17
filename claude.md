# 🏦 Controle Financeiro IA - Documentação do Projeto


## 📋 Visão Geral

Aplicação de controle financeiro que roda **nativamente dentro do ChatGPT** usando o **OpenAI Apps SDK**. 

**⚠️ IMPORTANTE**: Esta é uma aplicação construída com o **OpenAI Apps SDK**, que permite criar apps nativos dentro do ChatGPT com widgets interativos. NÃO é um conector MCP tradicional.

### 🔑 Características da Arquitetura:
- **Framework**: OpenAI Apps SDK (não MCP genérico)
- **Autenticação**: OAuth 2.1 + PKCE com JWT
- **Interface**: 100% dentro do ChatGPT (sem site externo)
- **Interação**: Linguagem natural + widgets visuais interativos
- **Widgets**: React components renderizados no ChatGPT

### Exemplo de Uso
```
Usuário: "Gastei 100 reais no supermercado hoje"
ChatGPT: ✅ Despesa de R$ 100,00 registrada em Alimentação!

Usuário: "Mostre meus gastos do mês"
ChatGPT: Aqui estão suas transações de outubro/2025:
         [Exibe widget com lista de transações]
         
         📋 Lista de Transações:
         • 12/10 - Supermercado - R$ 100,00
         • 10/10 - Transporte - R$ 50,00
         • 08/10 - Salário - R$ 5.000,00
         
         💰 Total Despesas: R$ 150,00
         💵 Total Receitas: R$ 5.000,00
         🏦 Saldo: R$ 4.850,00

Usuário: "Mostre apenas os gastos da semana passada"
ChatGPT: [Filtra e exibe apenas transações do período solicitado]
```

---

## 🎨 Filosofia de Desenvolvimento: Abordagem em Camadas

Este projeto segue uma metodologia de **desenvolvimento incremental horizontal**, similar a pintar uma parede em múltiplas camadas.

### Analogia da Parede 🖌️

Ao invés de desenvolver cada funcionalidade de forma completa e isolada (abordagem vertical), desenvolvemos **todas as funcionalidades de forma básica primeiro**, e depois refinamos tudo em camadas sucessivas.

**🏗️ A PAREDE = Toda a Infraestrutura**
Desde a Camada 1, a arquitetura completa está funcionando:
- ChatGPT conectado
- MCP Server no Render
- PostgreSQL no Render  
- CDN para widgets
- Deploy em produção

**❌ Abordagem Vertical (NÃO usamos)**
```
Transações [████████████] 100% completo (validações, edição, filtros, etc)
Categorias [            ]   0% completo  
Relatórios [            ]   0% completo
```
Problema: Demora muito para ter algo funcionando end-to-end.

**✅ Abordagem Horizontal (Usamos)**
```
Camada 1: (Infraestrutura completa + funcionalidades básicas)
Transações [████        ] 40% - adicionar e listar (básico)
Categorias [████        ] 40% - descrição livre (sem gestão)
Widgets    [████        ] 40% - lista simples (sem gráficos)
Deploy     [████        ] 40% - produção (sem otimizações)

Camada 2: (Mesma infraestrutura + mais features)
Transações [████████    ] 80% - editar, deletar, filtros avançados
Categorias [████████    ] 80% - gestão de categorias
Widgets    [████████    ] 80% - design profissional
Deploy     [████████    ] 80% - monitoramento, logs

Camada 3: (Mesma infraestrutura + features avançadas)
Transações [████████████] 100% - IA, previsões
Categorias [████████████] 100% - auto-categorização
Widgets    [████████████] 100% - gráficos interativos
Deploy     [████████████] 100% - performance otimizada
```

**Chave**: A infraestrutura não muda, só adicionamos funcionalidades!

---

### 🔑 Diferença Entre Infraestrutura e Funcionalidades

**Infraestrutura (igual em TODAS as camadas)**:
```
ChatGPT ←→ MCP Server (Render) ←→ PostgreSQL (Render)
                ↓
            Widgets (CDN)
```
✅ Camada 1: Esta arquitetura completa JÁ está funcionando  
✅ Camada 2: Mesma arquitetura  
✅ Camada 3: Mesma arquitetura

**Funcionalidades (evoluem a cada camada)**:
```
Camada 1: Adicionar + Listar (básico)
Camada 2: + Editar + Deletar + Filtros + Categorias
Camada 3: + Gráficos + IA + Metas + Exportar
```

**Analogia**: 
- 🏗️ **Infraestrutura** = A parede física (não muda)
- 🎨 **Funcionalidades** = As camadas de tinta (vão sendo adicionadas)

---

### 🎯 Vantagens desta Abordagem

1. **Feedback Rápido**: Aplicação funcionando end-to-end desde a primeira semana
2. **Motivação**: Ver resultados concretos motiva a continuar
3. **Descoberta Precoce**: Problemas de arquitetura são identificados cedo
4. **Flexibilidade**: Mudanças de direção são mais baratas
5. **Demonstrável**: Pode mostrar progresso rapidamente

### 📊 Camadas do Projeto

#### 🎨 Camada 1 - Primeira Mão de Tinta (MVP Funcional)
**Objetivo**: TODA a infraestrutura funcionando end-to-end + funcionalidades básicas

**Infraestrutura (completa desde o início)**:
- ✅ PostgreSQL no Render (configurado e conectado)
- ✅ MCP Server no Render (em produção)
- ✅ ChatGPT Desktop/Web conectado ao servidor
- ✅ CDN para servir widgets (Cloudflare/Vercel)
- ✅ Prisma ORM configurado
- ✅ Deploy funcional e acessível

**Funcionalidades (versão básica)**:
- ✅ **Adicionar gasto**: "gastei 50 reais no mercado" → salva
- ✅ **Listar gastos**: "mostre meus gastos" → widget simples
- ✅ **Cálculo de total**: Soma automática dos gastos
- ✅ **Descrição livre**: Sem categorias fixas (ex: "mercado", "padaria")
- ✅ **Validação mínima**: Apenas campos obrigatórios
- ✅ **1 usuário**: Sem autenticação multi-user (API key única)
- ✅ **Widget básico**: Lista HTML simples (sem design elaborado)

**Exemplo de uso**:
```
Usuário: "gastei 25 reais no supermercado hj"
ChatGPT: ✅ Gasto de R$ 25,00 registrado (Supermercado - 17/10/2025)

Usuário: "comprei 20 reais em pão na padaria ontem"
ChatGPT: ✅ Gasto de R$ 20,00 registrado (Padaria/Pão - 16/10/2025)

Usuário: "mostre meus gastos"
ChatGPT: [Exibe widget]
         📋 Seus Gastos:
         • 17/10 - Supermercado - R$ 25,00
         • 16/10 - Padaria/Pão - R$ 20,00
         
         💰 Total: R$ 45,00
```

**Critério de sucesso**: Usuário abre ChatGPT → adiciona gasto → consulta → vê resultado!

**Tempo estimado**: 1-2 semanas

---

#### 🎨 Camada 2 - Segunda Mão de Tinta (Refinamento)
**Objetivo**: Melhorar robustez, UX e adicionar funcionalidades essenciais

**O que adiciona**:
- ✅ Validações robustas (Zod schemas completos)
- ✅ Filtros avançados (por período, categoria, tipo)
- ✅ Widget com design profissional (Tailwind)
- ✅ Tratamento de erros completo
- ✅ Editar e deletar transações
- ✅ Testes básicos
- ✅ Logging e monitoramento

**Resultado**: Aplicação **confiável e completa** para uso diário

**Tempo estimado**: 2-3 semanas

---

#### 🎨 Camada 3 - Terceira Mão de Tinta (Recursos Avançados)
**Objetivo**: Experiência rica e inteligente

**O que adiciona**:
- ✅ Gráficos interativos (pizza, linha, barras)
- ✅ Categorização inteligente com IA
- ✅ Metas financeiras e alertas
- ✅ Exportar dados (CSV/PDF)
- ✅ Performance otimizada (cache, indexação)
- ✅ Gestão de categorias customizadas
- ✅ Comparação de períodos

**Resultado**: Experiência **rica e profissional**

**Tempo estimado**: 3-4 semanas

---

#### 🎨 Camada 4+ - Camadas Futuras (Expansão)
**Objetivo**: Inovação e diferenciação

**Possibilidades**:
- OCR para recibos (upload de fotos)
- Previsão de gastos com Machine Learning
- Dashboard web tradicional (opcional)
- App mobile nativo
- Integração com bancos (Open Banking)
- Múltiplas moedas e conversão
- Compartilhamento de orçamentos (familiar)

**Tempo**: Evolutivo e contínuo

---

## 🏗️ Arquitetura (OpenAI Apps SDK)

```
┌─────────────────────────────────────────┐
│    ChatGPT (OpenAI Apps SDK Host)       │
│  - Renderiza widgets React              │
│  - Gerencia autenticação OAuth          │
│  - Entrada: Linguagem natural           │
│  - Saída: Texto + Widgets interativos   │
└──────────────────┬──────────────────────┘
                   │ 
                   │ ① OAuth 2.1 + PKCE
                   │    (Login do usuário)
                   ↓
┌─────────────────────────────────────────┐
│   Authorization Server (Express)        │
│  - POST /oauth/token (gera JWT)         │
│  - POST /oauth/register                 │
│  - GET /.well-known/oauth-*             │
└─────────────────────────────────────────┘
                   │
                   │ ② Bearer JWT em cada request
                   ↓
┌─────────────────────────────────────────┐
│     Apps SDK Server (Node.js)           │
│  - Tools: add-expense, list-expenses    │
│  - Valida JWT + extrai user ID          │
│  - Retorna widgets (HTML/React)         │
└──────────────────┬──────────────────────┘
                   │ Prisma ORM
                   ↓
┌─────────────────────────────────────────┐
│       PostgreSQL (Render)               │
│  - Users (com OAuth subjects)           │
│  - Transactions, Categories             │
└─────────────────────────────────────────┘
         +
┌─────────────────────────────────────────┐
│    CDN (Cloudflare/Vercel)              │
│  - Widget React Bundles (JS/CSS)        │
│  - Carregados pelo ChatGPT              │
└─────────────────────────────────────────┘
```

**Fluxo de Autenticação**:
1. Usuário conecta app no ChatGPT → OAuth redirect
2. Usuário faz login no seu servidor → gera JWT
3. ChatGPT armazena JWT
4. Cada tool call inclui `Authorization: Bearer <JWT>`
5. Server valida JWT → extrai `userId` → retorna dados

---

## 🛠️ Stack Tecnológica

### Backend (Apps SDK Server)
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Linguagem**: TypeScript
- **Apps SDK**: @openai/apps-sdk (OpenAI oficial)
- **OAuth**: OAuth 2.1 + PKCE
- **JWT**: jsonwebtoken + jwks-rsa
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Validação**: Zod
- **Segurança**: bcrypt (passwords)

### Frontend (Widgets React)
- **Framework**: React 18
- **Linguagem**: TypeScript
- **Build Tool**: Vite
- **Estilização**: Tailwind CSS
- **Output**: JavaScript bundles servidos pelo CDN
- **Gráficos** (futuro): Chart.js / Recharts
- **ChatGPT API**: window.openai (injected globals)

### Autenticação
- **Protocolo**: OAuth 2.1 com PKCE
- **Tokens**: JWT (access + refresh tokens)
- **JWKS**: Endpoint para validação de assinaturas
- **Discovery**: /.well-known/openid-configuration

### Hospedagem
- **Apps SDK Server**: Render (Web Service)
- **PostgreSQL**: Render (Database)
- **Widget Bundles**: Cloudflare Pages / Vercel CDN

---

## 📁 Estrutura do Projeto

**Filosofia**: Separação clara entre Backend e Frontend, mantendo simplicidade e boas práticas.

```
controle-financeiro-ia/
│
├── backend/                                    # 🔧 SERVIDOR (Node.js)
│   ├── src/
│   │   ├── config/                            # Configurações
│   │   │   ├── database.ts                    # Prisma client singleton
│   │   │   └── env.ts                         # Variáveis de ambiente validadas
│   │   │
│   │   ├── auth/                              # Autenticação OAuth 2.1
│   │   │   ├── oauth.controller.ts            # Endpoints OAuth
│   │   │   ├── jwt.service.ts                 # Geração/validação JWT
│   │   │   └── auth.middleware.ts             # Middleware de autenticação
│   │   │
│   │   ├── tools/                             # MCP Tools (Apps SDK)
│   │   │   ├── add-expense.ts                 # Tool: adicionar gasto
│   │   │   └── list-expenses.ts               # Tool: listar gastos
│   │   │
│   │   ├── services/                          # Lógica de negócio
│   │   │   ├── user.service.ts                # CRUD usuários
│   │   │   └── transaction.service.ts         # CRUD transações
│   │   │
│   │   ├── types/                             # TypeScript interfaces
│   │   │   └── index.ts
│   │   │
│   │   └── server.ts                          # 🚀 Entry point (Express + Apps SDK)
│   │
│   ├── prisma/
│   │   ├── schema.prisma                      # Schema do banco de dados
│   │   └── migrations/                        # Migrações SQL
│   │
│   ├── dist/                                   # Build output (TypeScript compilado)
│   ├── .env                                    # Variáveis de ambiente (não commitar)
│   ├── .env.example                            # Template do .env
│   ├── package.json                            # Dependências backend
│   ├── tsconfig.json                           # Config TypeScript
│   └── .gitignore
│
├── frontend/                                   # 🎨 WIDGETS (React)
│   ├── src/
│   │   ├── widgets/
│   │   │   └── expense-list/                  # Widget: lista de gastos
│   │   │       ├── ExpenseList.tsx            # Componente React principal
│   │   │       ├── index.html                 # HTML wrapper (entry point)
│   │   │       └── types.ts                   # Types específicos do widget
│   │   │
│   │   ├── shared/                            # Código compartilhado entre widgets
│   │   │   ├── hooks/
│   │   │   │   └── useOpenai.ts               # Hook para window.openai API
│   │   │   ├── utils/
│   │   │   │   └── formatters.ts              # Formatação (datas, moeda)
│   │   │   └── types/
│   │   │       └── openai.d.ts                # TypeScript types do ChatGPT API
│   │   │
│   │   └── styles/
│   │       └── global.css                     # Estilos globais
│   │
│   ├── public/                                 # Build output (para CDN)
│   │   └── widgets/
│   │       ├── expense-list.html
│   │       └── expense-list-[hash].js
│   │
│   ├── package.json                            # Dependências frontend
│   ├── vite.config.ts                          # Config Vite (build)
│   ├── tsconfig.json                           # Config TypeScript
│   └── .gitignore
│
├── .gitignore                                  # Gitignore global
├── CLAUDE.md                                   # 📚 Esta documentação
└── README.md                                   # Getting started
```

### 📝 Notas Importantes:

**Backend**:
- ✅ **1 único servidor** Node.js (Express)
- ✅ **OAuth + Tools** no mesmo processo
- ✅ **1 deploy** (Render Web Service)
- ✅ **Prisma** para gerenciar banco de dados

**Frontend**:
- ✅ **Widgets React** independentes
- ✅ **Build** gera arquivos estáticos (HTML/JS/CSS)
- ✅ **Deploy** separado (CDN: Cloudflare/Vercel)
- ✅ **Sem SPA** tradicional (componentes isolados)

**Separação**:
- 📦 Cada pasta tem seu próprio `package.json`
- 🔄 Builds independentes
- 🚀 Deploys separados (backend = servidor, frontend = CDN)

---

## 🗄️ Schema do Banco de Dados

### Camada 1 - Schema Simplificado (OAuth)

```prisma
// Usuário criado via OAuth
model User {
  id           String        @id @default(cuid())
  email        String        @unique
  passwordHash String        // Senha bcrypt (login OAuth)
  oauthSub     String        @unique // JWT subject (user ID do OAuth)
  createdAt    DateTime      @default(now())
  transactions Transaction[]
}

// Transação com campos essenciais
model Transaction {
  id          String   @id @default(cuid())
  userId      String
  amount      Float    // Valor estruturado para cálculos
  description String   // Texto livre: "Supermercado", "Padaria", etc
  date        DateTime // Data estruturada para filtros
  createdAt   DateTime @default(now())
  user        User     @relation(fields: [userId], references: [id])
}
```

**Diferenças da Camada 1**:
- ✅ **OAuth ready**: campo `oauthSub` para mapear JWT subject
- ✅ **Multi-usuário**: Cada usuário se registra via OAuth
- ❌ SEM `type` (expense/income) - só despesas
- ❌ SEM `category` (descrição livre)
- ❌ SEM `updatedAt` (não tem edição ainda)
- ❌ SEM tabela `Category` (não gerencia categorias)
- ✅ **Abordagem híbrida**: `amount` e `date` estruturados, `description` livre

---

### Camada 2+ - Schema Completo

```prisma
model User {
  id           String        @id @default(cuid())
  email        String        @unique
  passwordHash String
  oauthSub     String        @unique // JWT subject
  createdAt    DateTime      @default(now())
  transactions Transaction[]
  categories   Category[]    // ← Adiciona categorias
}

model Transaction {
  id          String   @id @default(cuid())
  userId      String
  type        String   // ← Adiciona expense/income
  amount      Float
  description String
  category    String   // ← Adiciona categoria fixa
  date        DateTime
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt  // ← Adiciona para edição
  user        User     @relation(fields: [userId], references: [id])
}

model Category {  // ← Nova tabela
  id        String   @id @default(cuid())
  userId    String
  name      String
  type      String
  color     String?
  icon      String?
  createdAt DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id])
}
```

---

## 🔧 MCP Tools (Funções que o ChatGPT pode chamar)

### Camada 1 - Tools Básicas (2 ferramentas)

#### 1️⃣ `add-expense`
**Descrição**: Adiciona um novo gasto

**Input**: 
```typescript
{
  amount: number,      // Obrigatório: valor em reais
  description: string, // Obrigatório: texto livre ("Supermercado", "Padaria")
  date: string        // Obrigatório: ISO format (ChatGPT infere de "hoje", "ontem")
}
```

**Output**: Texto de confirmação
```json
{
  "content": [{
    "type": "text",
    "text": "✅ Gasto de R$ 25,00 registrado (Supermercado - 17/10/2025)"
  }]
}
```

**Exemplo de uso pelo ChatGPT**:
```
Usuário: "gastei 25 reais no supermercado hj"
→ ChatGPT extrai: {amount: 25, description: "Supermercado", date: "2025-10-17"}
→ Chama add-expense()
→ Retorna confirmação
```

---

#### 2️⃣ `list-expenses`
**Descrição**: Lista todos os gastos com total

**Input**: 
```typescript
{
  startDate?: string, // Opcional: filtrar por período
  endDate?: string    // Opcional: filtrar por período
}
```

**Output**: Widget HTML simples com lista
```json
{
  "content": [{
    "type": "text",
    "text": "Widget HTML aqui",
    "_meta": {
      "contentType": "text/html",
      "url": "https://cdn.seudominio.com/widgets/expense-list.html"
    }
  }]
}
```

**Widget exibe**:
- Lista de gastos (data, descrição, valor)
- Total geral
- Formato simples (sem design elaborado)

---

### Camada 2+ - Tools Adicionais

- `update-expense`: Editar gasto
- `delete-expense`: Deletar gasto
- `add-income`: Adicionar receita
- `list-transactions`: Lista despesas + receitas
- `add-category`: Criar categorias customizadas
- `list-categories`: Ver categorias disponíveis

### Camada 3+ - Tools Avançadas

- `show-expense-chart`: Gráficos por categoria
- `show-spending-trend`: Tendência temporal
- `set-budget`: Definir meta financeira
- `get-insights`: Análise com IA

---

## 🎨 Widgets Visuais

### Camada 1 - ExpenseList Widget (básico)

**Componente**: `ExpenseList.tsx`

**Funcionalidades**:
- ✅ Lista de gastos (data, descrição, valor)
- ✅ Total geral (soma automática)
- ✅ HTML auto-contido (inline CSS)
- ✅ Responsivo básico

**Tecnologia**: 
- React 18 (componente simples)
- CSS inline (sem Tailwind ainda)
- Vite build → HTML único

**Visual**: 
```
📋 Seus Gastos
━━━━━━━━━━━━━━━━━━━━━
17/10  Supermercado    R$ 25,00
16/10  Padaria/Pão     R$ 20,00
15/10  Camisa          R$ 150,00
━━━━━━━━━━━━━━━━━━━━━
💰 Total: R$ 195,00
```

**Design**: Simples, funcional, sem cores ou ícones elaborados

---

### Camada 2+ - Widgets Aprimorados

- **ExpenseList v2**: Design profissional com Tailwind, cores, ícones
- **IncomeList**: Lista de receitas
- **TransactionList**: Despesas + Receitas juntas com filtros

### Camada 3+ - Widgets Avançados

- **ExpenseChart**: Gráfico de pizza por categoria (Chart.js)
- **SpendingTrend**: Gráfico de linha temporal
- **FinancialSummary**: Dashboard com cards e métricas
- **BudgetWidget**: Metas e progresso visual

---

## 🔐 Autenticação (OAuth 2.1 + JWT)

**⚠️ IMPORTANTE**: OpenAI Apps SDK usa **OAuth 2.1 com PKCE**, não API Keys simples!

### Arquitetura OAuth

```
┌──────────────┐
│   Usuário    │
└──────┬───────┘
       │ 1. "Conectar app"
       ↓
┌──────────────────────────┐
│  ChatGPT (OAuth Client)  │
└──────┬───────────────────┘
       │ 2. Redirect para login
       ↓
┌─────────────────────────────┐
│  Seu Authorization Server   │
│  - GET /oauth/authorize     │
│  - POST /oauth/token        │
│  - GET /.well-known/*       │
└──────┬──────────────────────┘
       │ 3. Retorna JWT
       ↓
┌──────────────────────────┐
│  ChatGPT armazena JWT    │
└──────┬───────────────────┘
       │ 4. Cada tool call:
       │    Authorization: Bearer <JWT>
       ↓
┌─────────────────────────────┐
│   Apps SDK Server           │
│   - Valida JWT signature    │
│   - Extrai userId do token  │
│   - Retorna dados isolados  │
└─────────────────────────────┘
```

---

### Endpoints OAuth Obrigatórios

#### 1️⃣ **Discovery Endpoints**

```typescript
// /.well-known/oauth-protected-resource
app.get('/.well-known/oauth-protected-resource', (req, res) => {
  res.json({
    servers: [{
      url: process.env.OAUTH_SERVER_URL,
      scopes: ['read:expenses', 'write:expenses']
    }],
    scopes: {
      'read:expenses': 'Visualizar seus gastos',
      'write:expenses': 'Adicionar novos gastos'
    }
  });
});

// /.well-known/openid-configuration
app.get('/.well-known/openid-configuration', (req, res) => {
  res.json({
    issuer: process.env.OAUTH_SERVER_URL,
    authorization_endpoint: `${process.env.OAUTH_SERVER_URL}/oauth/authorize`,
    token_endpoint: `${process.env.OAUTH_SERVER_URL}/oauth/token`,
    jwks_uri: `${process.env.OAUTH_SERVER_URL}/.well-known/jwks.json`,
    registration_endpoint: `${process.env.OAUTH_SERVER_URL}/oauth/register`,
    response_types_supported: ['code'],
    grant_types_supported: ['authorization_code', 'refresh_token'],
    token_endpoint_auth_methods_supported: ['none'], // PKCE
    code_challenge_methods_supported: ['S256']
  });
});
```

#### 2️⃣ **Authorization Endpoint** (Login UI)

```typescript
// GET /oauth/authorize
app.get('/oauth/authorize', (req, res) => {
  const { client_id, redirect_uri, code_challenge, code_challenge_method, scope, state } = req.query;
  
  // Renderizar página de login/registro
  res.render('login', {
    client_id,
    redirect_uri,
    code_challenge,
    state,
    scope
  });
});

// POST /oauth/login (processar login)
app.post('/oauth/login', async (req, res) => {
  const { email, password, code_challenge, redirect_uri, state } = req.body;
  
  // Validar credenciais
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Gerar authorization code
  const authCode = generateAuthCode(user.id, code_challenge);
  
  // Redirect de volta para ChatGPT
  res.redirect(`${redirect_uri}?code=${authCode}&state=${state}`);
});
```

#### 3️⃣ **Token Endpoint** (Gera JWT)

```typescript
// POST /oauth/token
app.post('/oauth/token', async (req, res) => {
  const { grant_type, code, code_verifier, redirect_uri, refresh_token } = req.body;
  
  if (grant_type === 'authorization_code') {
    // Validar authorization code + PKCE
    const { userId } = validateAuthCode(code, code_verifier);
    
    // Gerar JWT
    const accessToken = jwt.sign(
      {
        sub: userId,
        azp: req.body.client_id,
        scope: 'read:expenses write:expenses',
        permissions: ['read:expenses', 'write:expenses']
      },
      PRIVATE_KEY,
      { 
        algorithm: 'RS256',
        expiresIn: '1h',
        issuer: process.env.OAUTH_SERVER_URL
      }
    );
    
    const refreshToken = generateRefreshToken(userId);
    
    res.json({
      access_token: accessToken,
      token_type: 'Bearer',
      expires_in: 3600,
      refresh_token: refreshToken,
      scope: 'read:expenses write:expenses'
    });
  }
  
  if (grant_type === 'refresh_token') {
    // Gerar novo access token
    const { userId } = validateRefreshToken(refresh_token);
    const newAccessToken = jwt.sign(/* ... */);
    res.json({ access_token: newAccessToken, /* ... */ });
  }
});
```

#### 4️⃣ **JWKS Endpoint** (Chaves públicas)

```typescript
// GET /.well-known/jwks.json
app.get('/.well-known/jwks.json', (req, res) => {
  res.json({
    keys: [{
      kty: 'RSA',
      kid: 'my-key-id',
      use: 'sig',
      alg: 'RS256',
      n: PUBLIC_KEY_N, // Expoente público
      e: PUBLIC_KEY_E
    }]
  });
});
```

#### 5️⃣ **Registration Endpoint** (ChatGPT se registra)

```typescript
// POST /oauth/register
app.post('/oauth/register', (req, res) => {
  const { client_name, redirect_uris, grant_types, response_types } = req.body;
  
  // ChatGPT está se registrando como OAuth client
  const clientId = generateClientId();
  
  res.json({
    client_id: clientId,
    client_name,
    redirect_uris,
    grant_types,
    response_types
  });
});
```

---

### Validação de JWT nos Tool Handlers

```typescript
import jwt from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';

const client = jwksClient({
  jwksUri: `${process.env.OAUTH_SERVER_URL}/.well-known/jwks.json`
});

async function validateJWT(token: string) {
  const decoded = jwt.decode(token, { complete: true });
  const key = await client.getSigningKey(decoded.header.kid);
  const publicKey = key.getPublicKey();
  
  const verified = jwt.verify(token, publicKey, {
    algorithms: ['RS256'],
    issuer: process.env.OAUTH_SERVER_URL
  });
  
  return {
    userId: verified.sub,
    scopes: verified.permissions || []
  };
}

// Middleware para tools
async function authenticateToolCall(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const { userId, scopes } = await validateJWT(token);
    req.userId = userId;
    req.scopes = scopes;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}
```

---

### Camada 1 - Simplificação

Para a Camada 1, você pode simplificar:
- ✅ Implementar OAuth completo (é obrigatório)
- ✅ JWT com RS256
- ✅ Login básico (email + senha)
- ⚠️ Sem refresh tokens (usar expiration longa)
- ⚠️ Sem múltiplos scopes (só um scope geral)
- ⚠️ Validação JWT básica (sem revogação)

### Camada 2+ - Recursos Avançados

- ✅ Refresh tokens
- ✅ Token revocation
- ✅ Múltiplos scopes granulares
- ✅ OAuth consent screen personalizado
- ✅ Rate limiting por usuário
- ✅ Audit logs de autenticação

---

## 🚀 Deploy

**Estratégia de Deploy**: Frontend e Backend **separados** para melhor performance e escalabilidade.

```
┌─────────────────────────────────────────┐
│  Frontend (Widgets)                     │
│  📦 Vercel                              │
│  https://widgets.vercel.app             │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  Backend (OAuth + Tools)                │
│  🔧 Render Web Service                  │
│  https://seu-app.onrender.com           │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  Database                               │
│  🗄️ Render PostgreSQL                   │
│  Connected to Backend                   │
└─────────────────────────────────────────┘
```

---

### 1️⃣ PostgreSQL (Render Database)

**Criar Database:**

1. Acessar [dashboard.render.com](https://dashboard.render.com)
2. Click "New +" → "PostgreSQL"
3. Configurações:
   - **Name**: `controle-financeiro-db`
   - **Database**: `financeiro`
   - **User**: (auto-gerado)
   - **Region**: Oregon (US West)
   - **Plan**: Free (0$)
4. Criar database
5. **Copiar `Internal Database URL`** (para o backend)

```bash
# Exemplo de DATABASE_URL gerada:
postgresql://user:password@dpg-xxxxx-a.oregon-postgres.render.com/financeiro_db
```

---

### 2️⃣ Backend (Render Web Service)

**Preparar Código:**

```bash
# Garantir que está commitado
cd backend
git add .
git commit -m "Ready for deploy"
git push origin main
```

**Criar Web Service no Render:**

1. Acessar [dashboard.render.com](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Conectar repositório GitHub
4. Configurações:
   - **Name**: `controle-financeiro-api`
   - **Region**: Oregon (US West)
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free (0$)

5. **Environment Variables**:
   ```bash
   DATABASE_URL=<colar Internal Database URL do passo 1>
   NODE_ENV=production
   PORT=10000
   JWT_SECRET=<gerar secret: openssl rand -base64 32>
   OAUTH_SERVER_URL=https://controle-financeiro-api.onrender.com
   CDN_BASE_URL=https://seu-projeto.vercel.app
   ```

6. Click "Create Web Service"
7. Aguardar deploy (3-5 min)
8. **Copiar URL**: `https://controle-financeiro-api.onrender.com`

**Executar Migrations:**

```bash
# Conectar ao database
cd backend
DATABASE_URL="<colar Internal Database URL>" npx prisma migrate deploy
```

---

### 3️⃣ Frontend (Vercel)

**Opção A: Via CLI (Recomendado)**

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Build do frontend
cd frontend
npm run build

# 3. Deploy
vercel deploy --prod

# 4. Seguir prompts:
# - Set up and deploy? Yes
# - Scope: Your account
# - Link to existing project? No
# - Project name: controle-financeiro-widgets
# - Directory: ./
# - Override settings? No

# 5. URL gerada:
# https://controle-financeiro-widgets.vercel.app
```

**Opção B: Via Git (Automático)**

```bash
# 1. Criar repositório separado para frontend (opcional)
cd frontend
git init
git add .
git commit -m "Initial frontend"
git remote add origin https://github.com/seu-usuario/financeiro-widgets
git push -u origin main

# 2. No Vercel Dashboard:
# - Import Project
# - Conectar GitHub repo
# - Framework: Vite
# - Build command: npm run build
# - Output directory: public
# - Deploy

# 3. URL gerada automaticamente
```

**Atualizar Backend com URL do Frontend:**

```bash
# Atualizar variável de ambiente no Render:
CDN_BASE_URL=https://controle-financeiro-widgets.vercel.app
```

---

### 4️⃣ Conectar no ChatGPT

**ChatGPT Desktop ou Web:**

1. Abrir ChatGPT
2. Click em **Settings** (⚙️)
3. Ir em **Developer** ou **Beta Features**
4. Ativar **Developer mode**
5. Ir em **Connected Apps** ou **Integrations**
6. Click **"Add App"** ou **"Connect App"**
7. Inserir URL: `https://controle-financeiro-api.onrender.com`
8. Click **"Connect"**
9. Será redirecionado para página de login (seu servidor)
10. Fazer login/registro
11. Autorizar app
12. Voltar para ChatGPT
13. ✅ **App conectado!**

**Testar:**

```
Você: "gastei 25 reais no supermercado hoje"
ChatGPT: ✅ Gasto registrado!

Você: "mostre meus gastos"
ChatGPT: [Exibe widget com lista]
```

---

### 📋 Checklist de Deploy

```
Database:
- [ ] PostgreSQL criado no Render
- [ ] DATABASE_URL copiada
- [ ] Migrations executadas

Backend:
- [ ] Código commitado no Git
- [ ] Web Service criado no Render
- [ ] Variáveis de ambiente configuradas
- [ ] Deploy bem-sucedido
- [ ] Health check: https://seu-app.onrender.com/health

Frontend:
- [ ] Build executado (npm run build)
- [ ] Deploy na Vercel (vercel deploy --prod)
- [ ] URL gerada
- [ ] CDN_BASE_URL atualizada no backend

ChatGPT:
- [ ] App conectado
- [ ] Login realizado
- [ ] Teste de adicionar gasto
- [ ] Teste de listar gastos
```

---

### 🔧 Comandos Úteis de Deploy

```bash
# Backend - Redeploy
cd backend
git add .
git commit -m "Update backend"
git push origin main
# Render faz deploy automático

# Frontend - Redeploy
cd frontend
npm run build
vercel deploy --prod

# Logs do Backend (Render Dashboard)
# Logs → View Logs

# Logs do Frontend (Vercel Dashboard)
# Deployments → [Select deployment] → Logs

# Rollback (se necessário)
# Render: Deploy → [Select previous deploy] → Redeploy
# Vercel: Deployments → [Select previous] → Promote to Production
```

---

### ⚠️ Troubleshooting Deploy

**Backend não conecta:**
- Verificar variáveis de ambiente (DATABASE_URL, etc)
- Verificar logs: Render Dashboard → Logs
- Testar endpoint: `curl https://seu-app.onrender.com/health`

**Frontend não carrega:**
- Verificar build: `cd frontend && npm run build`
- Verificar output: pasta `public/` existe?
- Verificar URL no backend (CDN_BASE_URL)

**ChatGPT não conecta:**
- Verificar URL está correta
- Verificar endpoint OAuth: `/.well-known/oauth-protected-resource`
- Verificar CORS configurado no backend

**Database não conecta:**
- Usar Internal Database URL (não External)
- Verificar backend e database na mesma região
- Testar conexão: `psql <DATABASE_URL>`

---

## ✅ Checklist da Camada 1

### 📦 Setup Inicial
- [ ] Inicializar projeto Node.js + TypeScript
- [ ] Instalar dependências:
  - `@openai/apps-sdk` (OpenAI Apps SDK)
  - `express`
  - `@prisma/client` + `prisma`
  - `jsonwebtoken` + `jwks-rsa`
  - `bcrypt`
  - `typescript`, `ts-node`

### 🗄️ Banco de Dados
- [ ] Criar PostgreSQL no Render
- [ ] Copiar `DATABASE_URL`
- [ ] Configurar `schema.prisma` (User + Transaction)
- [ ] Executar `prisma migrate dev`
- [ ] **NÃO** inserir usuário manualmente (OAuth cria automaticamente)

### 🔐 OAuth Server
- [ ] Gerar par de chaves RSA (pública + privada)
- [ ] Implementar `GET /.well-known/oauth-protected-resource`
- [ ] Implementar `GET /.well-known/openid-configuration`
- [ ] Implementar `GET /.well-known/jwks.json` (chave pública)
- [ ] Implementar `POST /oauth/register` (ChatGPT registration)
- [ ] Implementar `GET /oauth/authorize` (tela de login)
- [ ] Implementar `POST /oauth/login` (processar credenciais)
- [ ] Implementar `POST /oauth/token` (gerar JWT)
- [ ] Criar página HTML de login/registro

### 🔧 Apps SDK Server
- [ ] Criar `src/apps-sdk/server.ts`
- [ ] Implementar middleware de validação JWT
- [ ] Criar tool: `add-expense` (com OAuth scopes)
- [ ] Criar tool: `list-expenses` (com OAuth scopes)
- [ ] Testar localmente (localhost:3000)

### 🎨 Widget
- [ ] Criar `widgets/ExpenseList.tsx`
- [ ] Configurar Vite para build HTML
- [ ] Fazer build do widget
- [ ] Upload para CDN (Cloudflare/Vercel)
- [ ] Atualizar URL no código do MCP Server

### 🚀 Deploy
- [ ] Fazer push para GitHub
- [ ] Criar Web Service no Render
- [ ] Configurar variáveis de ambiente:
  - `DATABASE_URL`
  - `API_KEY`
  - `CDN_BASE_URL`
- [ ] Deploy bem-sucedido
- [ ] Testar endpoint: `https://seu-app.onrender.com/health`

### 🤖 ChatGPT
- [ ] Abrir ChatGPT (Desktop ou Web)
- [ ] Settings > Developer > Enable
- [ ] Connectors > Add > MCP Server
- [ ] URL: `https://seu-app.onrender.com/mcp`
- [ ] Auth: Bearer Token (sua API Key)
- [ ] Testar conexão

### 🎯 Testes Finais
- [ ] "gastei 25 reais no supermercado hj" → confirma salvamento
- [ ] "comprei 20 reais em pão na padaria ontem" → confirma salvamento
- [ ] "mostre meus gastos" → exibe widget com 2 itens + total
- [ ] "quanto gastei hoje?" → ChatGPT filtra e responde
- [ ] Verificar no banco se dados foram salvos corretamente

**✅ Camada 1 concluída quando todos os testes passarem!**

---

## 📝 Comandos Úteis

```bash
# Desenvolvimento
pnpm dev                # Roda MCP server em modo watch
pnpm dev:widgets        # Roda Vite dev server para widgets

# Build
pnpm build              # Compila TypeScript
pnpm build:widgets      # Gera bundles dos widgets

# Prisma
pnpm prisma generate    # Gera Prisma Client
pnpm prisma migrate dev # Cria nova migração
pnpm prisma studio      # Abre interface visual do DB

# Deploy
pnpm start              # Produção (após build)
```

---

## 🎯 MVP - Escopo Atual

### Funcionalidades Incluídas
- ✅ Adicionar transações via linguagem natural
- ✅ Listar transações com filtros de período
- ✅ Widget visual com lista + totalizadores
- ✅ Categorias básicas (Alimentação, Transporte, etc.)
- ✅ Separação despesas/receitas
- ✅ Cálculo de saldo
- ✅ Autenticação por API Key
- ✅ Múltiplos usuários isolados

### Próximos Passos (Pós-MVP)

#### Curto Prazo
- [ ] Editar e deletar transações
- [ ] Widget com gráfico de pizza (despesas por categoria)
- [ ] Widget com gráfico de linha (tendência temporal)
- [ ] Mais categorias e customização
- [ ] Exportar dados (CSV/PDF)

#### Médio Prazo
- [ ] Widget de metas financeiras
- [ ] Comparação de períodos
- [ ] Notificações de gastos excessivos
- [ ] Categorização automática com IA
- [ ] Múltiplas moedas

#### Longo Prazo
- [ ] OCR para recibos (upload de fotos)
- [ ] Previsão de gastos com ML
- [ ] Dashboard web tradicional (opcional)
- [ ] App mobile
- [ ] Contas bancárias integradas

---

## 🐛 Troubleshooting

### Widget não aparece no ChatGPT
- Verificar se URL do widget está acessível
- Confirmar que `_meta` está correto na resposta da tool
- Checar CORS do CDN

### Erro de autenticação
- Validar API Key no header
- Verificar se usuário existe no banco
- Confirmar hash da API Key

### MCP Server não conecta
- Verificar SSE endpoint: `GET /mcp`
- Confirmar CORS configurado
- Checar logs no Render

---

## 📚 Referências

### OpenAI Apps SDK (Principal)
- [OpenAI Apps SDK - Documentação Oficial](https://developers.openai.com/apps-sdk)
- [Apps SDK - Build Guide](https://developers.openai.com/apps-sdk/build)
- [Apps SDK - Authentication](https://developers.openai.com/apps-sdk/build/auth)
- [Apps SDK - Examples Gallery](https://github.com/openai/openai-apps-sdk-examples)
- [Apps SDK - Custom UX](https://developers.openai.com/apps-sdk/build/custom-ux)

### OAuth 2.1 + JWT
- [OAuth 2.1 Specification](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-09)
- [PKCE (RFC 7636)](https://datatracker.ietf.org/doc/html/rfc7636)
- [JWT (RFC 7519)](https://datatracker.ietf.org/doc/html/rfc7519)
- [JWKS (RFC 7517)](https://datatracker.ietf.org/doc/html/rfc7517)

### Ferramentas
- [Prisma Docs](https://www.prisma.io/docs)
- [Express.js](https://expressjs.com/)
- [jsonwebtoken (npm)](https://www.npmjs.com/package/jsonwebtoken)
- [jwks-rsa (npm)](https://www.npmjs.com/package/jwks-rsa)

---

## 🔄 Histórico de Versões

### v0.1.0 - Camada 1 (MVP Funcional) - Em Desenvolvimento
**Filosofia**: TODA a infraestrutura funcionando + funcionalidades básicas

**🏗️ Infraestrutura Completa**:
- ✅ PostgreSQL no Render (configurado)
- ✅ MCP Server no Render (deploy)
- ✅ ChatGPT conectado
- ✅ CDN para widgets
- ✅ Arquitetura end-to-end funcionando

**🎨 Funcionalidades Básicas**:
- 🚧 2 MCP Tools: `add-expense`, `list-expenses`
- 🚧 Schema simplificado: User + Transaction (6 campos)
- 🚧 1 Widget básico: ExpenseList (HTML simples)
- 🚧 Autenticação: usuário único com API key fixa
- 🚧 Descrições livres (sem categorias fixas)

**Resultado esperado**: 
```
ChatGPT → "gastei 25 reais no mercado" → Salva
ChatGPT → "mostre meus gastos" → Exibe widget
✅ Funciona end-to-end!
```

**Tempo**: 1-2 semanas

---

### v0.2.0 - Camada 2 (Refinamento) - Planejado
**Filosofia**: Mesma infraestrutura + mais funcionalidades

**🎨 Adiciona**:
- Multi-usuário (registro + bcrypt)
- Receitas além de despesas (type field)
- Categorias fixas (tabela Category)
- Editar e deletar (update-expense, delete-expense)
- Widget profissional (Tailwind CSS)
- Validações robustas (Zod)
- Testes básicos

**Tempo**: 2-3 semanas

---

### v0.3.0 - Camada 3 (Recursos Avançados) - Planejado
**Filosofia**: Mesma infraestrutura + experiência rica

**🎨 Adiciona**:
- Gráficos interativos (Chart.js)
- IA para categorização automática
- Metas financeiras e alertas
- Exportação (CSV/PDF)
- Performance (cache, indexação)
- Comparação de períodos

**Tempo**: 3-4 semanas

---

## 👥 Contribuidores

- **Desenvolvedor Principal**: Felipe
- **Assistente de Desenvolvimento**: Claude (Anthropic)
- **Metodologia**: Desenvolvimento Incremental em Camadas

---

**Última atualização**: 2025-10-17

