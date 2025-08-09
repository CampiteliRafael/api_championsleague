// Tipos principais da API da Champions League

export interface Team {
  id: string;
  name: string;
  country: string;
  founded: number;
  stadium: string;
  capacity: number;
  coach: string;
  logo: string;
  colors: {
    primary: string;
    secondary: string;
  };
  statistics: TeamStatistics;
}

export interface TeamStatistics {
  matchesPlayed: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  cleanSheets: number;
  yellowCards: number;
  redCards: number;
}

export interface Player {
  id: string;
  name: string;
  age: number;
  nationality: string;
  position: PlayerPosition;
  teamId: string;
  jerseyNumber: number;
  height: number;
  weight: number;
  marketValue: number;
  statistics: PlayerStatistics;
}

export interface PlayerStatistics {
  matchesPlayed: number;
  goals: number;
  assists: number;
  yellowCards: number;
  redCards: number;
  minutesPlayed: number;
  saves?: number; // Para goleiros
  cleanSheets?: number; // Para goleiros
  passAccuracy?: number;
  shotsOnTarget?: number;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  date: Date;
  venue: string;
  round: string;
  status: MatchStatus;
  score: {
    home: number;
    away: number;
  };
  events: MatchEvent[];
  statistics: MatchStatistics;
}

export interface MatchEvent {
  id: string;
  type: EventType;
  minute: number;
  player: Player;
  team: Team;
  description: string;
}

export interface MatchStatistics {
  possession: {
    home: number;
    away: number;
  };
  shots: {
    home: number;
    away: number;
  };
  shotsOnTarget: {
    home: number;
    away: number;
  };
  corners: {
    home: number;
    away: number;
  };
  fouls: {
    home: number;
    away: number;
  };
  yellowCards: {
    home: number;
    away: number;
  };
  redCards: {
    home: number;
    away: number;
  };
}

export interface Standing {
  position: number;
  team: Team;
  matchesPlayed: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: string[]; // Últimos 5 jogos: 'W', 'D', 'L'
}

export interface Group {
  name: string;
  teams: Standing[];
}

// Enums
export enum PlayerPosition {
  GOALKEEPER = 'GK',
  DEFENDER = 'DEF',
  MIDFIELDER = 'MID',
  FORWARD = 'FWD'
}

export enum MatchStatus {
  SCHEDULED = 'scheduled',
  LIVE = 'live',
  FINISHED = 'finished',
  POSTPONED = 'postponed',
  CANCELLED = 'cancelled'
}

export enum EventType {
  GOAL = 'goal',
  YELLOW_CARD = 'yellow_card',
  RED_CARD = 'red_card',
  SUBSTITUTION = 'substitution',
  PENALTY = 'penalty',
  OWN_GOAL = 'own_goal'
}

// Tipos de resposta da API
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
}

// Tipos de filtros e queries
export interface TeamFilters {
  country?: string;
  group?: string;
  search?: string;
}

export interface PlayerFilters {
  teamId?: string;
  position?: PlayerPosition;
  nationality?: string;
  minAge?: number;
  maxAge?: number;
  search?: string;
}

export interface MatchFilters {
  teamId?: string;
  round?: string;
  status?: MatchStatus;
  dateFrom?: string;
  dateTo?: string;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}