# 📚 Documentação da Champions League API

## 🌟 Visão Geral

A Champions League API é uma solução completa para acessar dados da Liga dos Campeões da UEFA. Desenvolvida com Node.js, Express e TypeScript, oferece endpoints robustos para times, jogadores, partidas e classificações.

## 🚀 Como Executar

### Pré-requisitos
- Node.js 16+
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone <url-do-repositorio>
cd champions-league-api

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env

# Execute em desenvolvimento
npm run dev

# Ou compile e execute em produção
npm run build
npm start
```

A API estará disponível em `http://localhost:3000`

## 📋 Endpoints Principais

### 🏆 Times (`/api/v1/teams`)

#### Listar todos os times
```http
GET /api/v1/teams
```

**Parâmetros de Query:**
- `page` (number): Página (padrão: 1)
- `limit` (number): Itens por página (padrão: 10, máx: 100)
- `country` (string): Filtrar por país
- `search` (string): Buscar por nome, país ou técnico
- `sortBy` (string): Campo para ordenação
- `sortOrder` (string): 'asc' ou 'desc'

**Exemplo:**
```bash
curl "http://localhost:3000/api/v1/teams?page=1&limit=5&country=Spain&sortBy=statistics.points&sortOrder=desc"
```

**Resposta:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Real Madrid",
      "country": "Spain",
      "founded": 1902,
      "stadium": "Santiago Bernabéu",
      "capacity": 81044,
      "coach": "Carlo Ancelotti",
      "statistics": {
        "matchesPlayed": 6,
        "wins": 4,
        "draws": 1,
        "losses": 1,
        "points": 13
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 5,
    "total": 6,
    "totalPages": 2
  }
}
```

#### Buscar time por ID
```http
GET /api/v1/teams/:id
```

#### Estatísticas do time
```http
GET /api/v1/teams/:id/statistics
```

#### Times por país
```http
GET /api/v1/teams/country/:country
```

#### Melhores times
```http
GET /api/v1/teams/top/:criteria?limit=5
```
- `criteria`: 'points', 'goals', 'goalDifference'

### ⚽ Jogadores (`/api/v1/players`)

#### Listar todos os jogadores
```http
GET /api/v1/players
```

**Parâmetros de Query:**
- `teamId` (string): Filtrar por time
- `position` (string): 'GK', 'DEF', 'MID', 'FWD'
- `nationality` (string): Filtrar por nacionalidade
- `minAge` / `maxAge` (number): Faixa etária (16-50)
- `search` (string): Buscar por nome ou nacionalidade

**Exemplo:**
```bash
curl "http://localhost:3000/api/v1/players?position=FWD&minAge=20&maxAge=30&limit=3"
```

#### Artilheiros
```http
GET /api/v1/players/top/scorers?limit=10
```

#### Jogadores com mais assistências
```http
GET /api/v1/players/top/assists?limit=10
```

#### Jogadores mais valiosos
```http
GET /api/v1/players/top/valuable?limit=10
```

#### Jogadores por time
```http
GET /api/v1/players/team/:teamId
```

#### Jogadores por posição
```http
GET /api/v1/players/position/:position
```

#### Jogadores por faixa etária
```http
GET /api/v1/players/age/:minAge/:maxAge
```

### 🏟️ Partidas (`/api/v1/matches`)

#### Listar todas as partidas
```http
GET /api/v1/matches
```

**Parâmetros de Query:**
- `teamId` (string): Filtrar por time
- `round` (string): Filtrar por rodada
- `status` (string): 'scheduled', 'live', 'finished', 'postponed', 'cancelled'
- `dateFrom` / `dateTo` (string): Período (formato ISO 8601)

**Exemplo:**
```bash
curl "http://localhost:3000/api/v1/matches?status=finished&dateFrom=2024-01-01&limit=5"
```

#### Próximas partidas
```http
GET /api/v1/matches/upcoming?limit=10
```

#### Partidas recentes
```http
GET /api/v1/matches/recent?limit=10
```

#### Partidas ao vivo
```http
GET /api/v1/matches/live
```

#### Partidas de um time
```http
GET /api/v1/matches/team/:teamId
```

#### Histórico entre times
```http
GET /api/v1/matches/head-to-head/:teamId1/:teamId2
```

**Resposta:**
```json
{
  "success": true,
  "data": {
    "matches": [...],
    "summary": {
      "totalMatches": 5,
      "team1Wins": 2,
      "team2Wins": 1,
      "draws": 2,
      "team1Goals": 8,
      "team2Goals": 6
    }
  }
}
```

### 📊 Classificações (`/api/v1/standings`)

#### Todas as classificações
```http
GET /api/v1/standings
```

#### Classificação geral
```http
GET /api/v1/standings/overall
```

#### Classificação por grupo
```http
GET /api/v1/standings/group/:groupName
```

#### Posição de um time
```http
GET /api/v1/standings/team/:teamId
```

#### Times classificados
```http
GET /api/v1/standings/qualified
```

#### Estatísticas da competição
```http
GET /api/v1/standings/statistics
```

#### Forma recente dos times
```http
GET /api/v1/standings/form
```

#### Simular próxima rodada
```http
POST /api/v1/standings/simulate
```

## 🔒 Rate Limiting

A API implementa rate limiting para garantir performance:

- **Geral**: 100 requests por 15 minutos
- **Busca**: 30 requests por minuto  
- **Simulação**: 5 requests por minuto

## 📝 Estrutura de Resposta

### Sucesso
```json
{
  "success": true,
  "data": [...],
  "message": "Mensagem opcional",
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

### Erro
```json
{
  "success": false,
  "error": {
    "code": "404",
    "message": "Recurso não encontrado",
    "details": "..." // Apenas em desenvolvimento
  }
}
```

## 🔍 Exemplos Práticos

### 1. Dashboard de Times
```javascript
// Buscar top 5 times por pontos
const topTeams = await fetch('/api/v1/teams/top/points?limit=5');

// Buscar estatísticas de um time específico
const teamStats = await fetch('/api/v1/teams/1/statistics');
```

### 2. Página de Jogadores
```javascript
// Buscar artilheiros
const scorers = await fetch('/api/v1/players/top/scorers?limit=10');

// Buscar jogadores por posição
const forwards = await fetch('/api/v1/players/position/FWD');
```

### 3. Calendário de Jogos
```javascript
// Próximas partidas
const upcoming = await fetch('/api/v1/matches/upcoming?limit=5');

// Partidas ao vivo
const live = await fetch('/api/v1/matches/live');
```

### 4. Tabela de Classificação
```javascript
// Classificação geral
const standings = await fetch('/api/v1/standings/overall');

// Forma recente
const form = await fetch('/api/v1/standings/form');
```

## 🛠️ Códigos de Status HTTP

- `200` - Sucesso
- `400` - Dados inválidos
- `404` - Recurso não encontrado
- `429` - Rate limit excedido
- `500` - Erro interno do servidor

## 🧪 Testando a API

### Com cURL
```bash
# Health check
curl http://localhost:3000/api/v1/health

# Buscar times
curl "http://localhost:3000/api/v1/teams?limit=3"

# Buscar artilheiros
curl http://localhost:3000/api/v1/players/top/scorers
```

### Com JavaScript/Fetch
```javascript
const response = await fetch('http://localhost:3000/api/v1/teams');
const data = await response.json();
console.log(data);
```

### Com Postman
Importe a coleção usando a URL base: `http://localhost:3000/api/v1`

## 🚨 Tratamento de Erros

A API retorna erros estruturados:

```javascript
try {
  const response = await fetch('/api/v1/teams/999');
  if (!response.ok) {
    const error = await response.json();
    console.error('Erro:', error.error.message);
  }
} catch (error) {
  console.error('Erro de rede:', error);
}
```

## 📈 Performance

- **Compressão**: Respostas comprimidas com gzip
- **Cache**: Headers de cache apropriados
- **Paginação**: Limite máximo de 100 itens por página
- **Validação**: Validação de entrada para evitar processamento desnecessário

## 🔧 Configuração

Variáveis de ambiente disponíveis:

```env
PORT=3000
NODE_ENV=development
API_VERSION=v1
API_PREFIX=/api
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
CORS_ORIGIN=*
```

**Desenvolvido com ❤️ para os fãs da Champions League!**