import { Group, Standing } from '../types';
import { groups, teams } from '../data/mockData';

export class StandingService {
  /**
   * Busca todas as classificações por grupos
   */
  static async getAllStandings(): Promise<Group[]> {
    return groups;
  }

  /**
   * Busca classificação de um grupo específico
   */
  static async getStandingsByGroup(groupName: string): Promise<Group | null> {
    return groups.find(group => 
      group.name.toLowerCase() === groupName.toLowerCase()
    ) || null;
  }

  /**
   * Busca classificação geral (todos os times ordenados por pontos)
   */
  static async getOverallStandings(): Promise<Standing[]> {
    // Combina todos os times de todos os grupos
    const allStandings: Standing[] = [];
    
    groups.forEach(group => {
      allStandings.push(...group.teams);
    });

    // Ordena por pontos, depois por saldo de gols, depois por gols marcados
    return allStandings.sort((a, b) => {
      if (b.points !== a.points) {
        return b.points - a.points;
      }
      if (b.goalDifference !== a.goalDifference) {
        return b.goalDifference - a.goalDifference;
      }
      return b.goalsFor - a.goalsFor;
    }).map((standing, index) => ({
      ...standing,
      position: index + 1
    }));
  }

  /**
   * Busca posição de um time específico
   */
  static async getTeamPosition(teamId: string): Promise<{
    group: Group | null;
    position: number;
    standing: Standing | null;
  }> {
    for (const group of groups) {
      const standing = group.teams.find(team => team.team.id === teamId);
      if (standing) {
        return {
          group,
          position: standing.position,
          standing
        };
      }
    }

    return {
      group: null,
      position: 0,
      standing: null
    };
  }

  /**
   * Busca times classificados (primeiros colocados de cada grupo)
   */
  static async getQualifiedTeams(): Promise<Standing[]> {
    return groups.map(group => 
      group.teams.find(team => team.position === 1)!
    ).filter(Boolean);
  }

  /**
   * Busca times em zona de classificação (top 2 de cada grupo)
   */
  static async getQualificationZoneTeams(): Promise<{
    group: string;
    teams: Standing[];
  }[]> {
    return groups.map(group => ({
      group: group.name,
      teams: group.teams.filter(team => team.position <= 2)
    }));
  }

  /**
   * Busca estatísticas gerais da competição
   */
  static async getCompetitionStatistics() {
    const allStandings = await this.getOverallStandings();
    
    const totalMatches = allStandings.reduce((sum, standing) => sum + standing.matchesPlayed, 0);
    const totalGoals = allStandings.reduce((sum, standing) => sum + standing.goalsFor, 0);
    const totalTeams = allStandings.length;

    // Encontra estatísticas extremas
    const mostPoints = Math.max(...allStandings.map(s => s.points));
    const leastPoints = Math.min(...allStandings.map(s => s.points));
    const mostGoals = Math.max(...allStandings.map(s => s.goalsFor));
    const bestDefense = Math.min(...allStandings.map(s => s.goalsAgainst));
    const bestGoalDifference = Math.max(...allStandings.map(s => s.goalDifference));

    // Encontra os times com essas estatísticas
    const topScorer = allStandings.find(s => s.goalsFor === mostGoals);
    const bestDefender = allStandings.find(s => s.goalsAgainst === bestDefense);
    const leader = allStandings.find(s => s.points === mostPoints);

    return {
      overview: {
        totalTeams,
        totalMatches: Math.floor(totalMatches / 2), // Cada partida conta para 2 times
        totalGoals,
        averageGoalsPerMatch: Math.round((totalGoals / (totalMatches / 2)) * 100) / 100
      },
      leaders: {
        points: leader ? { team: leader.team.name, value: leader.points } : null,
        goals: topScorer ? { team: topScorer.team.name, value: topScorer.goalsFor } : null,
        defense: bestDefender ? { team: bestDefender.team.name, value: bestDefender.goalsAgainst } : null,
        goalDifference: allStandings[0] ? { team: allStandings[0].team.name, value: allStandings[0].goalDifference } : null
      },
      records: {
        mostPoints,
        leastPoints,
        mostGoals,
        bestDefense,
        bestGoalDifference
      }
    };
  }

  /**
   * Simula próxima rodada de jogos e atualiza classificação
   */
  static async simulateNextRound(): Promise<{
    message: string;
    updatedStandings: Group[];
  }> {
    // Esta é uma simulação simples - em uma aplicação real,
    // isso seria baseado em partidas reais
    const updatedGroups = groups.map(group => ({
      ...group,
      teams: group.teams.map(standing => {
        // Simula resultado aleatório
        const randomResult = Math.random();
        let pointsGained = 0;
        let goalsScored = 0;
        let goalsConceded = 0;

        if (randomResult > 0.6) {
          // Vitória
          pointsGained = 3;
          goalsScored = Math.floor(Math.random() * 3) + 1;
          goalsConceded = Math.floor(Math.random() * 2);
        } else if (randomResult > 0.3) {
          // Empate
          pointsGained = 1;
          goalsScored = Math.floor(Math.random() * 2) + 1;
          goalsConceded = goalsScored;
        } else {
          // Derrota
          pointsGained = 0;
          goalsScored = Math.floor(Math.random() * 2);
          goalsConceded = Math.floor(Math.random() * 3) + 1;
        }

        return {
          ...standing,
          matchesPlayed: standing.matchesPlayed + 1,
          wins: standing.wins + (pointsGained === 3 ? 1 : 0),
          draws: standing.draws + (pointsGained === 1 ? 1 : 0),
          losses: standing.losses + (pointsGained === 0 ? 1 : 0),
          goalsFor: standing.goalsFor + goalsScored,
          goalsAgainst: standing.goalsAgainst + goalsConceded,
          goalDifference: (standing.goalsFor + goalsScored) - (standing.goalsAgainst + goalsConceded),
          points: standing.points + pointsGained,
          form: [...standing.form.slice(-4), pointsGained === 3 ? 'W' : pointsGained === 1 ? 'D' : 'L']
        };
      }).sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
        return b.goalsFor - a.goalsFor;
      }).map((standing, index) => ({
        ...standing,
        position: index + 1
      }))
    }));

    return {
      message: 'Próxima rodada simulada com sucesso!',
      updatedStandings: updatedGroups
    };
  }

  /**
   * Busca forma recente dos times (últimos 5 jogos)
   */
  static async getTeamsForm(): Promise<{
    team: string;
    form: string[];
    formString: string;
    points: number;
  }[]> {
    const allStandings = await this.getOverallStandings();
    
    return allStandings.map(standing => ({
      team: standing.team.name,
      form: standing.form,
      formString: standing.form.join(''),
      points: standing.form.reduce((sum, result) => {
        return sum + (result === 'W' ? 3 : result === 'D' ? 1 : 0);
      }, 0)
    })).sort((a, b) => b.points - a.points);
  }
}