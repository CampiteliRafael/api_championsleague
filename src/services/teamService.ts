import { Team, TeamFilters, PaginationQuery } from '../types';
import { teams } from '../data/mockData';

export class TeamService {
  /**
   * Busca todos os times com filtros opcionais
   */
  static async getAllTeams(filters: TeamFilters = {}, pagination: PaginationQuery = {}): Promise<{
    teams: Team[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    let filteredTeams = [...teams];

    // Aplicar filtros
    if (filters.country) {
      filteredTeams = filteredTeams.filter(team => 
        team.country.toLowerCase().includes(filters.country!.toLowerCase())
      );
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredTeams = filteredTeams.filter(team =>
        team.name.toLowerCase().includes(searchTerm) ||
        team.country.toLowerCase().includes(searchTerm) ||
        team.coach.toLowerCase().includes(searchTerm)
      );
    }

    // Ordenação
    if (pagination.sortBy) {
      filteredTeams.sort((a, b) => {
        const aValue = this.getNestedValue(a, pagination.sortBy!);
        const bValue = this.getNestedValue(b, pagination.sortBy!);
        
        if (pagination.sortOrder === 'desc') {
          return bValue > aValue ? 1 : -1;
        }
        return aValue > bValue ? 1 : -1;
      });
    }

    // Paginação
    const page = pagination.page || 1;
    const limit = pagination.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedTeams = filteredTeams.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredTeams.length / limit);

    return {
      teams: paginatedTeams,
      total: filteredTeams.length,
      page,
      limit,
      totalPages
    };
  }

  /**
   * Busca um time por ID
   */
  static async getTeamById(id: string): Promise<Team | null> {
    return teams.find(team => team.id === id) || null;
  }

  /**
   * Busca times por país
   */
  static async getTeamsByCountry(country: string): Promise<Team[]> {
    return teams.filter(team => 
      team.country.toLowerCase() === country.toLowerCase()
    );
  }

  /**
   * Busca estatísticas de um time
   */
  static async getTeamStatistics(id: string) {
    const team = await this.getTeamById(id);
    if (!team) return null;

    return {
      team: {
        id: team.id,
        name: team.name,
        country: team.country
      },
      statistics: team.statistics,
      ranking: this.calculateTeamRanking(team),
      performance: this.calculatePerformanceMetrics(team)
    };
  }

  /**
   * Busca os melhores times por critério
   */
  static async getTopTeams(criteria: 'points' | 'goals' | 'goalDifference' = 'points', limit: number = 5): Promise<Team[]> {
    const sortedTeams = [...teams].sort((a, b) => {
      switch (criteria) {
        case 'points':
          return b.statistics.points - a.statistics.points;
        case 'goals':
          return b.statistics.goalsFor - a.statistics.goalsFor;
        case 'goalDifference':
          return b.statistics.goalDifference - a.statistics.goalDifference;
        default:
          return b.statistics.points - a.statistics.points;
      }
    });

    return sortedTeams.slice(0, limit);
  }

  /**
   * Calcula o ranking do time
   */
  private static calculateTeamRanking(team: Team): number {
    const sortedTeams = [...teams].sort((a, b) => b.statistics.points - a.statistics.points);
    return sortedTeams.findIndex(t => t.id === team.id) + 1;
  }

  /**
   * Calcula métricas de performance
   */
  private static calculatePerformanceMetrics(team: Team) {
    const stats = team.statistics;
    const matchesPlayed = stats.matchesPlayed || 1; // Evitar divisão por zero

    return {
      winRate: Math.round((stats.wins / matchesPlayed) * 100),
      averageGoalsFor: Math.round((stats.goalsFor / matchesPlayed) * 100) / 100,
      averageGoalsAgainst: Math.round((stats.goalsAgainst / matchesPlayed) * 100) / 100,
      cleanSheetRate: Math.round((stats.cleanSheets / matchesPlayed) * 100),
      disciplineScore: this.calculateDisciplineScore(stats.yellowCards, stats.redCards, matchesPlayed)
    };
  }

  /**
   * Calcula pontuação de disciplina
   */
  private static calculateDisciplineScore(yellowCards: number, redCards: number, matchesPlayed: number): number {
    const totalCards = yellowCards + (redCards * 2);
    const averageCards = totalCards / matchesPlayed;
    return Math.max(0, Math.round((5 - averageCards) * 20)); // Escala de 0-100
  }

  /**
   * Obtém valor aninhado de um objeto usando notação de ponto
   */
  private static getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }
}