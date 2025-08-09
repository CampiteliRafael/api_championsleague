import { Request, Response } from 'express';
import { TeamService } from '../services/teamService';
import { ApiResponse, TeamFilters, PaginationQuery } from '../types';
import { AppError, asyncHandler } from '../middleware/errorHandler';

export class TeamController {
  /**
   * GET /api/v1/teams
   * Busca todos os times com filtros e paginação
   */
  static getAllTeams = asyncHandler(async (req: Request, res: Response) => {
    const filters: TeamFilters = {
      country: req.query.country as string,
      search: req.query.search as string
    };

    const pagination: PaginationQuery = {
      page: req.query.page ? parseInt(req.query.page as string) : 1,
      limit: req.query.limit ? parseInt(req.query.limit as string) : 10,
      sortBy: req.query.sortBy as string,
      sortOrder: req.query.sortOrder as 'asc' | 'desc'
    };

    const result = await TeamService.getAllTeams(filters, pagination);

    const response: ApiResponse<typeof result.teams> = {
      success: true,
      data: result.teams,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages
      }
    };

    res.json(response);
  });

  /**
   * GET /api/v1/teams/:id
   * Busca um time por ID
   */
  static getTeamById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const team = await TeamService.getTeamById(id);

    if (!team) {
      throw new AppError('Time não encontrado', 404);
    }

    const response: ApiResponse<typeof team> = {
      success: true,
      data: team
    };

    res.json(response);
  });

  /**
   * GET /api/v1/teams/country/:country
   * Busca times por país
   */
  static getTeamsByCountry = asyncHandler(async (req: Request, res: Response) => {
    const { country } = req.params;
    const teams = await TeamService.getTeamsByCountry(country);

    const response: ApiResponse<typeof teams> = {
      success: true,
      data: teams,
      message: `${teams.length} time(s) encontrado(s) para ${country}`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/teams/:id/statistics
   * Busca estatísticas detalhadas de um time
   */
  static getTeamStatistics = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const statistics = await TeamService.getTeamStatistics(id);

    if (!statistics) {
      throw new AppError('Time não encontrado', 404);
    }

    const response: ApiResponse<typeof statistics> = {
      success: true,
      data: statistics
    };

    res.json(response);
  });

  /**
   * GET /api/v1/teams/top/:criteria
   * Busca os melhores times por critério
   */
  static getTopTeams = asyncHandler(async (req: Request, res: Response) => {
    const { criteria } = req.params;
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 5;

    if (!['points', 'goals', 'goalDifference'].includes(criteria)) {
      throw new AppError('Critério inválido. Use: points, goals, goalDifference', 400);
    }

    const teams = await TeamService.getTopTeams(
      criteria as 'points' | 'goals' | 'goalDifference',
      limit
    );

    const response: ApiResponse<typeof teams> = {
      success: true,
      data: teams,
      message: `Top ${teams.length} times por ${criteria}`
    };

    res.json(response);
  });
}