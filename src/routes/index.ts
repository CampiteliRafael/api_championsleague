import { Router } from 'express';
import teamRoutes from './teamRoutes';
import playerRoutes from './playerRoutes';
import matchRoutes from './matchRoutes';
import standingRoutes from './standingRoutes';

const router = Router();

// Rotas principais da API
router.use('/teams', teamRoutes);
router.use('/players', playerRoutes);
router.use('/matches', matchRoutes);
router.use('/standings', standingRoutes);

// Rota de health check
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Champions League API está funcionando!',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Rota de informações da API
router.get('/info', (req, res) => {
  res.json({
    success: true,
    data: {
      name: 'Champions League API',
      version: '1.0.0',
      description: 'API completa para acessar dados da Champions League',
      endpoints: {
        teams: '/api/v1/teams',
        players: '/api/v1/players',
        matches: '/api/v1/matches',
        standings: '/api/v1/standings'
      },
      features: [
        'Informações detalhadas sobre times',
        'Estatísticas de jogadores',
        'Dados de partidas e resultados',
        'Classificações e tabelas',
        'Filtros avançados e paginação',
        'Rate limiting e validação',
        'Simulação de rodadas'
      ]
    }
  });
});

export default router;