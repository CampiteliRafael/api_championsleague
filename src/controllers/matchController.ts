import { Request, Response } from 'express';
import { MatchService } from '../services/matchService';
import { ApiResponse, MatchFilters, PaginationQuery, MatchStatus } from '../types';
import { AppError, asyncHandler } from '../middleware/errorHandler';

export class MatchController {
  /**
   * GET /api/v1/matches
   * Busca todas as partidas com filtros e paginação
   */
  static getAllMatches = asyncHandler(async (req: Request, res: Response) => {
    const filters: MatchFilters = {
      teamId: req.query.teamId as string,
      round: req.query.round as string,
      status: req.query.status as MatchStatus,
      dateFrom: req.query.dateFrom as string,
      dateTo: req.query.dateTo as string
    };

    const pagination: PaginationQuery = {
      page: req.query.page ? parseInt(req.query.page as string) : 1,
      limit: req.query.limit ? parseInt(req.query.limit as string) : 10,
      sortBy: req.query.sortBy as string,
      sortOrder: req.query.sortOrder as 'asc' | 'desc'
    };

    const result = await MatchService.getAllMatches(filters, pagination);

    const response: ApiResponse<typeof result.matches> = {
      success: true,
      data: result.matches,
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
   * GET /api/v1/matches/:id
   * Busca uma partida por ID
   */
  static getMatchById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const match = await MatchService.getMatchById(id);

    if (!match) {
      throw new AppError('Partida não encontrada', 404);
    }

    const response: ApiResponse<typeof match> = {
      success: true,
      data: match
    };

    res.json(response);
  });

  /**
   * GET /api/v1/matches/team/:teamId
   * Busca partidas de um time específico
   */
  static getMatchesByTeam = asyncHandler(async (req: Request, res: Response) => {
    const { teamId } = req.params;
    const matches = await MatchService.getMatchesByTeam(teamId);

    const response: ApiResponse<typeof matches> = {
      success: true,
      data: matches,
      message: `${matches.length} partida(s) encontrada(s) para o time`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/matches/status/:status
   * Busca partidas por status
   */
  static getMatchesByStatus = asyncHandler(async (req: Request, res: Response) => {
    const { status } = req.params;
    const matches = await MatchService.getMatchesByStatus(status as MatchStatus);

    const response: ApiResponse<typeof matches> = {
      success: true,
      data: matches,
      message: `${matches.length} partida(s) com status ${status}`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/matches/upcoming
   * Busca próximas partidas
   */
  static getUpcomingMatches = asyncHandler(async (req: Request, res: Response) => {
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
    const matches = await MatchService.getUpcomingMatches(limit);

    const response: ApiResponse<typeof matches> = {
      success: true,
      data: matches,
      message: `${matches.length} próxima(s) partida(s)`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/matches/recent
   * Busca partidas recentes
   */
  static getRecentMatches = asyncHandler(async (req: Request, res: Response) => {
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
    const matches = await MatchService.getRecentMatches(limit);

    const response: ApiResponse<typeof matches> = {
      success: true,
      data: matches,
      message: `${matches.length} partida(s) recente(s)`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/matches/live
   * Busca partidas ao vivo
   */
  static getLiveMatches = asyncHandler(async (req: Request, res: Response) => {
    const matches = await MatchService.getLiveMatches();

    const response: ApiResponse<typeof matches> = {
      success: true,
      data: matches,
      message: `${matches.length} partida(s) ao vivo`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/matches/:id/statistics
   * Busca estatísticas detalhadas de uma partida
   */
  static getMatchStatistics = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const statistics = await MatchService.getMatchStatistics(id);

    if (!statistics) {
      throw new AppError('Partida não encontrada', 404);
    }

    const response: ApiResponse<typeof statistics> = {
      success: true,
      data: statistics
    };

    res.json(response);
  });

  /**
   * GET /api/v1/matches/head-to-head/:teamId1/:teamId2
   * Busca histórico entre dois times
   */
  static getHeadToHead = asyncHandler(async (req: Request, res: Response) => {
    const { teamId1, teamId2 } = req.params;
    const headToHead = await MatchService.getHeadToHead(teamId1, teamId2);

    const response: ApiResponse<typeof headToHead> = {
      success: true,
      data: headToHead,
      message: `Histórico entre os times: ${headToHead.summary.totalMatches} partida(s)`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/matches/round/:round
   * Busca partidas por rodada
   */
  static getMatchesByRound = asyncHandler(async (req: Request, res: Response) => {
    const { round } = req.params;
    const matches = await MatchService.getMatchesByRound(round);

    const response: ApiResponse<typeof matches> = {
      success: true,
      data: matches,
      message: `${matches.length} partida(s) na rodada ${round}`
    };

    res.json(response);
  });
}