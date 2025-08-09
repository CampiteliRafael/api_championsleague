# Champions League API

Uma API completa e eficiente para acessar e manipular dados da Champions League, desenvolvida com Node.js, Express e TypeScript.

## 🚀 Características

- **Dados Completos**: Informações detalhadas sobre times, jogadores, partidas e classificações
- **TypeScript**: Tipagem forte para maior segurança e produtividade
- **Performance**: Rate limiting, compressão e otimizações
- **Segurança**: Helmet, CORS e validação de dados
- **Flexibilidade**: Filtros avançados, paginação e ordenação
- **Simulação**: Capacidade de simular rodadas futuras

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd champions-league-api
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Execute em modo de desenvolvimento:
```bash
npm run dev
```

5. Para produção:
```bash
npm run build
npm start
```

## 📚 Endpoints da API

### Times (`/api/v1/teams`)

- `GET /` - Lista todos os times (com filtros e paginação)
- `GET /:id` - Busca time por ID
- `GET /:id/statistics` - Estatísticas detalhadas do time
- `GET /country/:country` - Times por país
- `GET /top/:criteria` - Melhores times por critério (points, goals, goalDifference)

### Jogadores (`/api/v1/players`)

- `GET /` - Lista todos os jogadores (com filtros e paginação)
- `GET /:id` - Busca jogador por ID
- `GET /:id/statistics` - Estatísticas detalhadas do jogador
- `GET /team/:teamId` - Jogadores por time
- `GET /position/:position` - Jogadores por posição
- `GET /top/scorers` - Artilheiros
- `GET /top/assists` - Jogadores com mais assistências
- `GET /top/valuable` - Jogadores mais valiosos
- `GET /age/:minAge/:maxAge` - Jogadores por faixa etária

### Partidas (`/api/v1/matches`)

- `GET /` - Lista todas as partidas (com filtros e paginação)
- `GET /:id` - Busca partida por ID
- `GET /:id/statistics` - Estatísticas detalhadas da partida
- `GET /team/:teamId` - Partidas de um time
- `GET /status/:status` - Partidas por status
- `GET /upcoming` - Próximas partidas
- `GET /recent` - Partidas recentes
- `GET /live` - Partidas ao vivo
- `GET /round/:round` - Partidas por rodada
- `GET /head-to-head/:teamId1/:teamId2` - Histórico entre times

### Classificações (`/api/v1/standings`)

- `GET /` - Todas as classificações por grupos
- `GET /overall` - Classificação geral
- `GET /group/:groupName` - Classificação por grupo
- `GET /team/:teamId` - Posição de um time
- `GET /qualified` - Times classificados
- `GET /qualification-zone` - Times na zona de classificação
- `GET /statistics` - Estatísticas da competição
- `GET /form` - Forma recente dos times
- `POST /simulate` - Simular próxima rodada

## 🔍 Exemplos de Uso

### Buscar todos os times com paginação:
```bash
GET /api/v1/teams?page=1&limit=10&sortBy=statistics.points&sortOrder=desc
```

### Buscar jogadores por posição:
```bash
GET /api/v1/players/position/FWD
```

### Buscar próximas partidas:
```bash
GET /api/v1/matches/upcoming?limit=5
```

### Buscar classificação geral:
```bash
GET /api/v1/standings/overall
```

## 📊 Filtros Disponíveis

### Times
- `country`: Filtrar por país
- `search`: Busca por nome, país ou técnico

### Jogadores
- `teamId`: Filtrar por time
- `position`: Filtrar por posição (GK, DEF, MID, FWD)
- `nationality`: Filtrar por nacionalidade
- `minAge`/`maxAge`: Filtrar por faixa etária
- `search`: Busca por nome ou nacionalidade

### Partidas
- `teamId`: Filtrar por time
- `round`: Filtrar por rodada
- `status`: Filtrar por status (scheduled, live, finished, postponed, cancelled)
- `dateFrom`/`dateTo`: Filtrar por período

## 🔒 Rate Limiting

- **Geral**: 100 requests por 15 minutos
- **Busca**: 30 requests por minuto
- **Simulação**: 5 requests por minuto

## 📝 Estrutura de Resposta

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

## 🛠️ Scripts Disponíveis

- `npm run dev` - Executa em modo desenvolvimento
- `npm run build` - Compila o TypeScript
- `npm start` - Executa a versão compilada
- `npm run lint` - Executa o linter
- `npm run lint:fix` - Corrige problemas do linter
- `npm test` - Executa os testes

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🆘 Suporte

Para suporte, abra uma issue no GitHub ou entre em contato através do email.

---

Desenvolvido com ❤️ para os fãs da Champions League!