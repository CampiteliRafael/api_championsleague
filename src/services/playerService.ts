import { Player, PlayerFilters, PaginationQuery, PlayerPosition } from '../types';
import { players, teams } from '../data/mockData';

export class PlayerService {
  /**
   * Busca todos os jogadores com filtros opcionais
   */
  static async getAllPlayers(filters: PlayerFilters = {}, pagination: PaginationQuery = {}): Promise<{
    players: Player[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    let filteredPlayers = [...players];

    // Aplicar filtros
    if (filters.teamId) {
      filteredPlayers = filteredPlayers.filter(player => player.teamId === filters.teamId);
    }

    if (filters.position) {
      filteredPlayers = filteredPlayers.filter(player => player.position === filters.position);
    }

    if (filters.nationality) {
      filteredPlayers = filteredPlayers.filter(player => 
        player.nationality.toLowerCase().includes(filters.nationality!.toLowerCase())
      );
    }

    if (filters.minAge) {
      filteredPlayers = filteredPlayers.filter(player => player.age >= filters.minAge!);
    }

    if (filters.maxAge) {
      filteredPlayers = filteredPlayers.filter(player => player.age <= filters.maxAge!);
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredPlayers = filteredPlayers.filter(player =>
        player.name.toLowerCase().includes(searchTerm) ||
        player.nationality.toLowerCase().includes(searchTerm)
      );
    }

    // Ordenação
    if (pagination.sortBy) {
      filteredPlayers.sort((a, b) => {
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
    
    const paginatedPlayers = filteredPlayers.slice(startIndex, endIndex);
    const totalPages = Math.ceil(filteredPlayers.length / limit);

    return {
      players: paginatedPlayers,
      total: filteredPlayers.length,
      page,
      limit,
      totalPages
    };
  }

  /**
   * Busca um jogador por ID
   */
  static async getPlayerById(id: string): Promise<Player | null> {
    const player = players.find(p => p.id === id);
    return player || null;
  }

  /**
   * Busca jogadores por time
   */
  static async getPlayersByTeam(teamId: string): Promise<Player[]> {
    return players.filter(player => player.teamId === teamId);
  }

  /**
   * Busca jogadores por posição
   */
  static async getPlayersByPosition(position: PlayerPosition): Promise<Player[]> {
    return players.filter(player => player.position === position);
  }

  /**
   * Busca os melhores artilheiros
   */
  static async getTopScorers(limit: number = 10): Promise<Player[]> {
    return [...players]
      .sort((a, b) => b.statistics.goals - a.statistics.goals)
      .slice(0, limit);
  }

  /**
   * Busca os jogadores com mais assistências
   */
  static async getTopAssists(limit: number = 10): Promise<Player[]> {
    return [...players]
      .sort((a, b) => b.statistics.assists - a.statistics.assists)
      .slice(0, limit);
  }

  /**
   * Busca estatísticas detalhadas de um jogador
   */
  static async getPlayerStatistics(id: string) {
    const player = await this.getPlayerById(id);
    if (!player) return null;

    const team = teams.find(t => t.id === player.teamId);
    
    return {
      player: {
        id: player.id,
        name: player.name,
        age: player.age,
        nationality: player.nationality,
        position: player.position,
        team: team ? { id: team.id, name: team.name } : null
      },
      statistics: player.statistics,
      performance: this.calculatePlayerPerformance(player),
      ranking: {
        goals: this.getPlayerRanking(player, 'goals'),
        assists: this.getPlayerRanking(player, 'assists'),
        marketValue: this.getPlayerRanking(player, 'marketValue')
      }
    };
  }

  /**
   * Busca jogadores mais valiosos
   */
  static async getMostValuablePlayers(limit: number = 10): Promise<Player[]> {
    return [...players]
      .sort((a, b) => b.marketValue - a.marketValue)
      .slice(0, limit);
  }

  /**
   * Busca jogadores por faixa etária
   */
  static async getPlayersByAgeRange(minAge: number, maxAge: number): Promise<Player[]> {
    return players.filter(player => player.age >= minAge && player.age <= maxAge);
  }

  /**
   * Calcula performance do jogador
   */
  private static calculatePlayerPerformance(player: Player) {
    const stats = player.statistics;
    const matchesPlayed = stats.matchesPlayed || 1;

    return {
      goalsPerMatch: Math.round((stats.goals / matchesPlayed) * 100) / 100,
      assistsPerMatch: Math.round((stats.assists / matchesPlayed) * 100) / 100,
      minutesPerGoal: stats.goals > 0 ? Math.round(stats.minutesPlayed / stats.goals) : 0,
      minutesPerAssist: stats.assists > 0 ? Math.round(stats.minutesPlayed / stats.assists) : 0,
      disciplineScore: this.calculateDisciplineScore(stats.yellowCards, stats.redCards, matchesPlayed),
      efficiency: this.calculateEfficiency(player)
    };
  }

  /**
   * Calcula ranking do jogador em uma categoria
   */
  private static getPlayerRanking(player: Player, category: 'goals' | 'assists' | 'marketValue'): number {
    let sortedPlayers: Player[];
    
    switch (category) {
      case 'goals':
        sortedPlayers = [...players].sort((a, b) => b.statistics.goals - a.statistics.goals);
        break;
      case 'assists':
        sortedPlayers = [...players].sort((a, b) => b.statistics.assists - a.statistics.assists);
        break;
      case 'marketValue':
        sortedPlayers = [...players].sort((a, b) => b.marketValue - a.marketValue);
        break;
    }
    
    return sortedPlayers.findIndex(p => p.id === player.id) + 1;
  }

  /**
   * Calcula pontuação de disciplina
   */
  private static calculateDisciplineScore(yellowCards: number, redCards: number, matchesPlayed: number): number {
    const totalCards = yellowCards + (redCards * 2);
    const averageCards = totalCards / matchesPlayed;
    return Math.max(0, Math.round((5 - averageCards) * 20));
  }

  /**
   * Calcula eficiência geral do jogador
   */
  private static calculateEfficiency(player: Player): number {
    const stats = player.statistics;
    const matchesPlayed = stats.matchesPlayed || 1;
    
    // Fórmula baseada em gols, assistências e tempo jogado
    const goalsWeight = 3;
    const assistsWeight = 2;
    const minutesWeight = 1;
    
    const goalsScore = (stats.goals / matchesPlayed) * goalsWeight;
    const assistsScore = (stats.assists / matchesPlayed) * assistsWeight;
    const minutesScore = (stats.minutesPlayed / (matchesPlayed * 90)) * minutesWeight;
    
    const totalScore = goalsScore + assistsScore + minutesScore;
    return Math.min(100, Math.round(totalScore * 10));
  }

  /**
   * Obtém valor aninhado de um objeto usando notação de ponto
   */
  private static getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }
}