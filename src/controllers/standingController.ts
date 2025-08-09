import { Request, Response } from 'express';
import { StandingService } from '../services/standingService';
import { ApiResponse } from '../types';
import { AppError, asyncHandler } from '../middleware/errorHandler';

export class StandingController {
  /**
   * GET /api/v1/standings
   * Busca todas as classificações por grupos
   */
  static getAllStandings = asyncHandler(async (req: Request, res: Response) => {
    const standings = await StandingService.getAllStandings();

    const response: ApiResponse<typeof standings> = {
      success: true,
      data: standings,
      message: `${standings.length} grupo(s) encontrado(s)`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/standings/group/:groupName
   * Busca classificação de um grupo específico
   */
  static getStandingsByGroup = asyncHandler(async (req: Request, res: Response) => {
    const { groupName } = req.params;
    const standing = await StandingService.getStandingsByGroup(groupName);

    if (!standing) {
      throw new AppError('Grupo não encontrado', 404);
    }

    const response: ApiResponse<typeof standing> = {
      success: true,
      data: standing
    };

    res.json(response);
  });

  /**
   * GET /api/v1/standings/overall
   * Busca classificação geral (todos os times ordenados por pontos)
   */
  static getOverallStandings = asyncHandler(async (req: Request, res: Response) => {
    const standings = await StandingService.getOverallStandings();

    const response: ApiResponse<typeof standings> = {
      success: true,
      data: standings,
      message: `Classificação geral com ${standings.length} time(s)`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/standings/team/:teamId
   * Busca posição de um time específico
   */
  static getTeamPosition = asyncHandler(async (req: Request, res: Response) => {
    const { teamId } = req.params;
    const position = await StandingService.getTeamPosition(teamId);

    if (!position.standing) {
      throw new AppError('Time não encontrado na classificação', 404);
    }

    const response: ApiResponse<typeof position> = {
      success: true,
      data: position
    };

    res.json(response);
  });

  /**
   * GET /api/v1/standings/qualified
   * Busca times classificados (primeiros colocados de cada grupo)
   */
  static getQualifiedTeams = asyncHandler(async (req: Request, res: Response) => {
    const teams = await StandingService.getQualifiedTeams();

    const response: ApiResponse<typeof teams> = {
      success: true,
      data: teams,
      message: `${teams.length} time(s) classificado(s)`
    };

    res.json(response);
  });

  /**
   * GET /api/v1/standings/qualification-zone
   * Busca times em zona de classificação (top 2 de cada grupo)
   */
  static getQualificationZoneTeams = asyncHandler(async (req: Request, res: Response) => {
    const teams = await StandingService.getQualificationZoneTeams();

    const response: ApiResponse<typeof teams> = {
      success: true,
      data: teams,
      message: 'Times na zona de classificação'
    };

    res.json(response);
  });

  /**
   * GET /api/v1/standings/statistics
   * Busca estatísticas gerais da competição
   */
  static getCompetitionStatistics = asyncHandler(async (req: Request, res: Response) => {
    const statistics = await StandingService.getCompetitionStatistics();

    const response: ApiResponse<typeof statistics> = {
      success: true,
      data: statistics,
      message: 'Estatísticas gerais da competição'
    };

    res.json(response);
  });

  /**
   * POST /api/v1/standings/simulate
   * Simula próxima rodada de jogos e atualiza classificação
   */
  static simulateNextRound = asyncHandler(async (req: Request, res: Response) => {
    const result = await StandingService.simulateNextRound();

    const response: ApiResponse<typeof result.updatedStandings> = {
      success: true,
      data: result.updatedStandings,
      message: result.message
    };

    res.json(response);
  });

  /**
   * GET /api/v1/standings/form
   * Busca forma recente dos times (últimos 5 jogos)
   */
  static getTeamsForm = asyncHandler(async (req: Request, res: Response) => {
    const form = await StandingService.getTeamsForm();

    const response: ApiResponse<typeof form> = {
      success: true,
      data: form,
      message: 'Forma recente dos times (últimos 5 jogos)'
    };

    res.json(response);
  });
}