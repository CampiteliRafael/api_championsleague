# Champions League API

API REST em Node.js, Express e TypeScript para consultar dados demonstrativos sobre equipes, jogadores, partidas e classificações da Champions League.

## Recursos

- Listagem e consulta de equipes, jogadores, partidas e classificações.
- Filtros, busca, paginação e ordenação.
- Consultas de estatísticas, partidas recentes e próximas.
- Simulação da próxima rodada.
- Rate limiting, compressão, Helmet, CORS e validação de dados.

## Requisitos

- Node.js 16 ou superior
- npm ou Yarn

## Executar localmente

```bash
git clone https://github.com/CampiteliRafael/api_championsleague.git
cd api_championsleague
npm install
cp .env.example .env
npm run dev
```

Para compilar e iniciar a versão de produção:

```bash
npm run build
npm start
```

## Endpoints principais

| Recurso | Exemplos |
|---|---|
| Equipes | `/api/v1/teams`, `/api/v1/teams/:id/statistics`, `/api/v1/teams/country/:country` |
| Jogadores | `/api/v1/players`, `/api/v1/players/team/:teamId`, `/api/v1/players/top/scorers` |
| Partidas | `/api/v1/matches`, `/api/v1/matches/upcoming`, `/api/v1/matches/head-to-head/:teamId1/:teamId2` |
| Classificações | `/api/v1/standings`, `/api/v1/standings/overall`, `/api/v1/standings/qualified` |
| Simulação | `POST /api/v1/standings/simulate` |

Listagens aceitam filtros e parâmetros de paginação. Consulte as rotas do projeto para os parâmetros disponíveis.

## Exemplo

```bash
curl "http://localhost:3000/api/v1/teams?page=1&limit=10&sortBy=statistics.points&sortOrder=desc"
```

## Formato de resposta

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```
