import { Match, MatchFilters, PaginationQuery, MatchStatus } from '../types';
import { matches, teams } from '../data/mockData';

export class MatchService {
  /**
   * Busca todas as partidas com filtros opcionais
   */
  static async getAllMatches(filters: MatchFilters = {}, pagination: PaginationQuery = {}): Promise<{
    matches: Match[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    let filteredMatches = [...matches];

    // Aplicar filtros
    if (filters.teamId) {
      filteredMatches = filteredMatches.filter(match => 
        match.homeTeam.id === filters.teamId || match.awayTeam.id === filters.teamId
      );
    }

    if (filters.round) {
      filteredMatches = filteredMatches.filter(match => 
        match.round.toLowerCase().includes(filters.round!.toLowerCase())
      );
    }

    if (filters.status) {
      filteredMatches = filteredMatches.filter(match => match.status === filters.status);
    }

    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom);
      filteredMatches = filteredMatches.filter(match => match.date >= fromDate);
    }

    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo);
      filteredMatches = filteredMatches.filter(match => match.date <= toDate);
    }

    // Ordenação (padrão por data)
    filteredMatches.sort((a, b) => {
      if (pagination.sortBy === 'date' || !pagination.sortBy) {
        return pagination.sortOrder === 'desc' 
          ? b.date.getTime() - a.date.getTime()
          : a.date.getTime() - b.date.getTime();
      }
      
      const aValue = this.getNestedValue(a, pagination.sortBy);
      const bValue = this.getNestedValue(b, pagination.sortBy);
      
      if (pagination.sortOrder === 'desc') {
        return bValue > aValue ? 1 : -1;
      }
      return aValue > bValue ? 1 : -1;
    });

    // Paginação
    const page = pagination.page || 1;
    const limit = pagination.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedMatches = filteredMatches.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredMatches.length / limit);

    return {
      matches: paginatedMatches,
      total: filteredMatches.length,
      page,
      limit,
      totalPages
    };
  }

  /**
   * Busca uma partida por ID
   */
  static async getMatchById(id: string): Promise<Match | null> {
    return matches.find(match => match.id === id) || null;
  }

  /**
   * Busca partidas de um time específico
   */
  static async getMatchesByTeam(teamId: string): Promise<Match[]> {
    return matches.filter(match => 
      match.homeTeam.id === teamId || match.awayTeam.id === teamId
    );
  }

  /**
   * Busca partidas por status
   */
  static async getMatchesByStatus(status: MatchStatus): Promise<Match[]> {
    return matches.filter(match => match.status === status);
  }

  /**
   * Busca próximas partidas
   */
  static async getUpcomingMatches(limit: number = 10): Promise<Match[]> {
    const now = new Date();
    return matches
      .filter(match => match.date > now && match.status === MatchStatus.SCHEDULED)
      .sort((a, b) => a.date.getTime() - b.date.getTime())
      .slice(0, limit);
  }

  /**
   * Busca partidas recentes
   */
  static async getRecentMatches(limit: number = 10): Promise<Match[]> {
    const now = new Date();
    return matches
      .filter(match => match.date <= now && match.status === MatchStatus.FINISHED)
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, limit);
  }

  /**
   * Busca partidas ao vivo
   */
  static async getLiveMatches(): Promise<Match[]> {
    return matches.filter(match => match.status === MatchStatus.LIVE);
  }

  /**
   * Busca estatísticas detalhadas de uma partida
   */
  static async getMatchStatistics(id: string) {
    const match = await this.getMatchById(id);
    if (!match) return null;

    return {
      match: {
        id: match.id,
        homeTeam: { id: match.homeTeam.id, name: match.homeTeam.name },
        awayTeam: { id: match.awayTeam.id, name: match.awayTeam.name },
        date: match.date,
        round: match.round,
        status: match.status,
        score: match.score
      },
      statistics: match.statistics,
      events: match.events,
      analysis: this.analyzeMatch(match)
    };
  }

  /**
   * Busca histórico entre dois times
   */
  static async getHeadToHead(teamId1: string, teamId2: string): Promise<{
    matches: Match[];
    summary: {
      totalMatches: number;
      team1Wins: number;
      team2Wins: number;
      draws: number;
      team1Goals: number;
      team2Goals: number;
    };
  }> {
    const headToHeadMatches = matches.filter(match => 
      (match.homeTeam.id === teamId1 && match.awayTeam.id === teamId2) ||
      (match.homeTeam.id === teamId2 && match.awayTeam.id === teamId1)
    );

    let team1Wins = 0;
    let team2Wins = 0;
    let draws = 0;
    let team1Goals = 0;
    let team2Goals = 0;

    headToHeadMatches.forEach(match => {
      if (match.status === MatchStatus.FINISHED) {
        const isTeam1Home = match.homeTeam.id === teamId1;
        const team1Score = isTeam1Home ? match.score.home : match.score.away;
        const team2Score = isTeam1Home ? match.score.away : match.score.home;

        team1Goals += team1Score;
        team2Goals += team2Score;

        if (team1Score > team2Score) {
          team1Wins++;
        } else if (team2Score > team1Score) {
          team2Wins++;
        } else {
          draws++;
        }
      }
    });

    return {
      matches: headToHeadMatches.sort((a, b) => b.date.getTime() - a.date.getTime()),
      summary: {
        totalMatches: headToHeadMatches.filter(m => m.status === MatchStatus.FINISHED).length,
        team1Wins,
        team2Wins,
        draws,
        team1Goals,
        team2Goals
      }
    };
  }

  /**
   * Busca partidas por rodada
   */
  static async getMatchesByRound(round: string): Promise<Match[]> {
    return matches.filter(match => 
      match.round.toLowerCase().includes(round.toLowerCase())
    );
  }

  /**
   * Analisa uma partida
   */
  private static analyzeMatch(match: Match) {
    const stats = match.statistics;
    
    return {
      dominance: {
        possession: stats.possession.home > stats.possession.away ? 'home' : 'away',
        shots: stats.shots.home > stats.shots.away ? 'home' : 'away',
        shotsOnTarget: stats.shotsOnTarget.home > stats.shotsOnTarget.away ? 'home' : 'away'
      },
      efficiency: {
        home: stats.shotsOnTarget.home > 0 ? Math.round((match.score.home / stats.shotsOnTarget.home) * 100) : 0,
        away: stats.shotsOnTarget.away > 0 ? Math.round((match.score.away / stats.shotsOnTarget.away) * 100) : 0
      },
      discipline: {
        home: stats.yellowCards.home + (stats.redCards.home * 2),
        away: stats.yellowCards.away + (stats.redCards.away * 2)
      },
      intensity: Math.round((stats.fouls.home + stats.fouls.away) / 2),
      competitiveness: Math.abs(match.score.home - match.score.away) <= 1 ? 'high' : 'moderate'
    };
  }

  /**
   * Obtém valor aninhado de um objeto usando notação de ponto
   */
  private static getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }
}