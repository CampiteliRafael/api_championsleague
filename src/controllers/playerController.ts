import { Request, Response } from 'express';
import { PlayerService } from '../services/playerService';
import { ApiResponse, PlayerFilters, PaginationQuery, PlayerPosition } from '../types';
import { AppError, asyncHandler } from '../middleware/errorHandler';

export class PlayerController {
  /**
   * GET /api/v1/players
   * Busca todos os jogadores com filtros e paginação
   */
  static getAllPlayers = asyncHandler(async (req: Request, res: Response) => {
    const filters: PlayerFilters = {
      teamId: req.query.teamId as string,
      position: req.query.position as PlayerPosition,
      nationality: req.query.nationality as string,
      minAge: req.query.minAge ? parseInt(req.query.minAge as string) : undefined,
      maxAge: req.query.maxAge ? parseInt(req.query.maxAge as string) : undefined,
      search: req.query.search as string
    };

    const pagination: PaginationQuery = {
      page: req.query.page ? parseInt(req.query.page as string) : 1,
      limit: req.query.limit ? parseInt(req.query.limit as string) : 10,
      sortBy: req.query.sortBy as string,
      sortOrder: req.query.sortOrder as 'asc' | 'desc'
    };

    const result = await PlayerService.getAllPlayers(filters, pagination);

    const response: ApiResponse<typeof result.players> = {
      success: true,
      data: result.players,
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
   * GET /api/v1/players/:id
   * Busca um jogador por ID
   */
  static getPlayerById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const player = await PlayerService.getPlayerById(id);

    if (!player) {
      throw new AppError('Jogador não encontrado', 404);
    }

    const response: ApiResponse<typeof player> = {
      success: true,
      data: player
    };

    res.json(response);
  });

  /**
   * GET /api/v1/players/team/:teamId
   * Busca jogadores por time
   */
  static getPlayersByTeam = asyncHandler(async (req: Request, res: Response) => {
    const { teamId } = req.params;
    const players = await PlayerService.getPlayersByTeam(teamId);

    const response: ApiResponse<typeof players> = {
      success: true,
      data: players,
      message: `${players.length} jogador(es) encontrado(s) para o time`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/players/position/:position
   * Busca jogadores por posição
   */
  static getPlayersByPosition = asyncHandler(async (req: Request, res: Response) => {
    const { position } = req.params;
    const players = await PlayerService.getPlayersByPosition(position as PlayerPosition);

    const response: ApiResponse<typeof players> = {
      success: true,
      data: players,
      message: `${players.length} jogador(es) encontrado(s) na posição ${position}`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/players/top/scorers
   * Busca os melhores artilheiros
   */
  static getTopScorers = asyncHandler(async (req: Request, res: Response) => {
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
    const players = await PlayerService.getTopScorers(limit);

    const response: ApiResponse<typeof players> = {
      success: true,
      data: players,
      message: `Top ${players.length} artilheiros`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/players/top/assists
   * Busca jogadores com mais assistências
   */
  static getTopAssists = asyncHandler(async (req: Request, res: Response) => {
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
    const players = await PlayerService.getTopAssists(limit);

    const response: ApiResponse<typeof players> = {
      success: true,
      data: players,
      message: `Top ${players.length} assistentes`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/players/:id/statistics
   * Busca estatísticas detalhadas de um jogador
   */
  static getPlayerStatistics = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const statistics = await PlayerService.getPlayerStatistics(id);

    if (!statistics) {
      throw new AppError('Jogador não encontrado', 404);
    }

    const response: ApiResponse<typeof statistics> = {
      success: true,
      data: statistics
    };

    res.json(response);
  });

  /**
   * GET /api/v1/players/top/valuable
   * Busca jogadores mais valiosos
   */
  static getMostValuablePlayers = asyncHandler(async (req: Request, res: Response) => {
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
    const players = await PlayerService.getMostValuablePlayers(limit);

    const response: ApiResponse<typeof players> = {
      success: true,
      data: players,
      message: `Top ${players.length} jogadores mais valiosos`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/players/age/:minAge/:maxAge
   * Busca jogadores por faixa etária
   */
  static getPlayersByAgeRange = asyncHandler(async (req: Request, res: Response) => {
    const { minAge, maxAge } = req.params;
    const players = await PlayerService.getPlayersByAgeRange(
      parseInt(minAge),
      parseInt(maxAge)
    );

    const response: ApiResponse<typeof players> = {
      success: true,
      data: players,
      message: `${players.length} jogador(es) entre ${minAge} e ${maxAge} anos`
    };

    res.json(response);
  });
}