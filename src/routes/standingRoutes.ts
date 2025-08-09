import { Router } from 'express';
import { StandingController } from '../controllers/standingController';
import { validateId } from '../middleware/validation';
import { simulationLimiter } from '../middleware/rateLimiter';

const router = Router();

// GET /api/v1/standings - Buscar todas as classificações
router.get(
  '/',
  StandingController.getAllStandings
);

// GET /api/v1/standings/overall - Buscar classificação geral
router.get(
  '/overall',
  StandingController.getOverallStandings
);

// GET /api/v1/standings/qualified - Buscar times classificados
router.get(
  '/qualified',
  StandingController.getQualifiedTeams
);

// GET /api/v1/standings/qualification-zone - Buscar times na zona de classificação
router.get(
  '/qualification-zone',
  StandingController.getQualificationZoneTeams
);

// GET /api/v1/standings/statistics - Buscar estatísticas da competição
router.get(
  '/statistics',
  StandingController.getCompetitionStatistics
);

// GET /api/v1/standings/form - Buscar forma recente dos times
router.get(
  '/form',
  StandingController.getTeamsForm
);

// POST /api/v1/standings/simulate - Simular próxima rodada
router.post(
  '/simulate',
  simulationLimiter,
  StandingController.simulateNextRound
);

// GET /api/v1/standings/group/:groupName - Buscar classificação por grupo
router.get(
  '/group/:groupName',
  StandingController.getStandingsByGroup
);

// GET /api/v1/standings/team/:teamId - Buscar posição de um time
router.get(
  '/team/:teamId',
  validateId('teamId'),
  StandingController.getTeamPosition
);

export default router;