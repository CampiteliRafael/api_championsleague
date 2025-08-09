import { Router } from 'express';
import { PlayerController } from '../controllers/playerController';
import { 
  validatePagination, 
  validatePlayerFilters, 
  validateId, 
  validateTopLimit,
  validateAgeRange,
  validatePosition
} from '../middleware/validation';
import { searchLimiter } from '../middleware/rateLimiter';

const router = Router();

// GET /api/v1/players - Buscar todos os jogadores
router.get(
  '/',
  validatePagination,
  validatePlayerFilters,
  searchLimiter,
  PlayerController.getAllPlayers
);

// GET /api/v1/players/top/scorers - Buscar artilheiros
router.get(
  '/top/scorers',
  validateTopLimit,
  PlayerController.getTopScorers
);

// GET /api/v1/players/top/assists - Buscar jogadores com mais assistências
router.get(
  '/top/assists',
  validateTopLimit,
  PlayerController.getTopAssists
);

// GET /api/v1/players/top/valuable - Buscar jogadores mais valiosos
router.get(
  '/top/valuable',
  validateTopLimit,
  PlayerController.getMostValuablePlayers
);

// GET /api/v1/players/team/:teamId - Buscar jogadores por time
router.get(
  '/team/:teamId',
  validateId('teamId'),
  PlayerController.getPlayersByTeam
);

// GET /api/v1/players/position/:position - Buscar jogadores por posição
router.get(
  '/position/:position',
  validatePosition,
  PlayerController.getPlayersByPosition
);

// GET /api/v1/players/age/:minAge/:maxAge - Buscar jogadores por faixa etária
router.get(
  '/age/:minAge/:maxAge',
  validateAgeRange,
  PlayerController.getPlayersByAgeRange
);

// GET /api/v1/players/:id - Buscar jogador por ID
router.get(
  '/:id',
  validateId(),
  PlayerController.getPlayerById
);

// GET /api/v1/players/:id/statistics - Buscar estatísticas do jogador
router.get(
  '/:id/statistics',
  validateId(),
  PlayerController.getPlayerStatistics
);

export default router;