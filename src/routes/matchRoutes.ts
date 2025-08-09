import { Router } from 'express';
import { MatchController } from '../controllers/matchController';
import { 
  validatePagination, 
  validateMatchFilters, 
  validateId, 
  validateTopLimit,
  validateMatchStatus
} from '../middleware/validation';
import { searchLimiter } from '../middleware/rateLimiter';

const router = Router();

// GET /api/v1/matches - Buscar todas as partidas
router.get(
  '/',
  validatePagination,
  validateMatchFilters,
  searchLimiter,
  MatchController.getAllMatches
);

// GET /api/v1/matches/upcoming - Buscar próximas partidas
router.get(
  '/upcoming',
  validateTopLimit,
  MatchController.getUpcomingMatches
);

// GET /api/v1/matches/recent - Buscar partidas recentes
router.get(
  '/recent',
  validateTopLimit,
  MatchController.getRecentMatches
);

// GET /api/v1/matches/live - Buscar partidas ao vivo
router.get(
  '/live',
  MatchController.getLiveMatches
);

// GET /api/v1/matches/team/:teamId - Buscar partidas de um time
router.get(
  '/team/:teamId',
  validateId('teamId'),
  MatchController.getMatchesByTeam
);

// GET /api/v1/matches/status/:status - Buscar partidas por status
router.get(
  '/status/:status',
  validateMatchStatus,
  MatchController.getMatchesByStatus
);

// GET /api/v1/matches/round/:round - Buscar partidas por rodada
router.get(
  '/round/:round',
  MatchController.getMatchesByRound
);

// GET /api/v1/matches/head-to-head/:teamId1/:teamId2 - Histórico entre times
router.get(
  '/head-to-head/:teamId1/:teamId2',
  validateId('teamId1'),
  validateId('teamId2'),
  MatchController.getHeadToHead
);

// GET /api/v1/matches/:id - Buscar partida por ID
router.get(
  '/:id',
  validateId(),
  MatchController.getMatchById
);

// GET /api/v1/matches/:id/statistics - Buscar estatísticas da partida
router.get(
  '/:id/statistics',
  validateId(),
  MatchController.getMatchStatistics
);

export default router;