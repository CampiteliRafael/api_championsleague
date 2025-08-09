import { Router } from 'express';
import { TeamController } from '../controllers/teamController';
import { 
  validatePagination, 
  validateTeamFilters, 
  validateId, 
  validateTopLimit 
} from '../middleware/validation';
import { searchLimiter } from '../middleware/rateLimiter';

const router = Router();

// GET /api/v1/teams - Buscar todos os times
router.get(
  '/',
  validatePagination,
  validateTeamFilters,
  searchLimiter,
  TeamController.getAllTeams
);

// GET /api/v1/teams/top/:criteria - Buscar melhores times por critério
router.get(
  '/top/:criteria',
  validateTopLimit,
  TeamController.getTopTeams
);

// GET /api/v1/teams/country/:country - Buscar times por país
router.get(
  '/country/:country',
  TeamController.getTeamsByCountry
);

// GET /api/v1/teams/:id - Buscar time por ID
router.get(
  '/:id',
  validateId(),
  TeamController.getTeamById
);

// GET /api/v1/teams/:id/statistics - Buscar estatísticas do time
router.get(
  '/:id/statistics',
  validateId(),
  TeamController.getTeamStatistics
);

export default router;