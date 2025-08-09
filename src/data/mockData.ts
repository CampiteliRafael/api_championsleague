import { Team, Player, Match, Group, PlayerPosition, MatchStatus, EventType } from '../types';

// Times da Champions League
export const teams: Team[] = [
  {
    id: '1',
    name: 'Real Madrid',
    country: 'Spain',
    founded: 1902,
    stadium: 'Santiago Bernabéu',
    capacity: 81044,
    coach: 'Carlo Ancelotti',
    logo: 'https://logos.com/real-madrid.png',
    colors: {
      primary: '#FFFFFF',
      secondary: '#000080'
    },
    statistics: {
      matchesPlayed: 6,
      wins: 4,
      draws: 1,
      losses: 1,
      goalsFor: 12,
      goalsAgainst: 6,
      goalDifference: 6,
      points: 13,
      cleanSheets: 2,
      yellowCards: 8,
      redCards: 0
    }
  },
  {
    id: '2',
    name: 'Manchester City',
    country: 'England',
    founded: 1880,
    stadium: 'Etihad Stadium',
    capacity: 55017,
    coach: 'Pep Guardiola',
    logo: 'https://logos.com/manchester-city.png',
    colors: {
      primary: '#6CABDD',
      secondary: '#FFFFFF'
    },
    statistics: {
      matchesPlayed: 6,
      wins: 3,
      draws: 2,
      losses: 1,
      goalsFor: 10,
      goalsAgainst: 5,
      goalDifference: 5,
      points: 11,
      cleanSheets: 3,
      yellowCards: 6,
      redCards: 1
    }
  },
  {
    id: '3',
    name: 'Bayern Munich',
    country: 'Germany',
    founded: 1900,
    stadium: 'Allianz Arena',
    capacity: 75024,
    coach: 'Thomas Tuchel',
    logo: 'https://logos.com/bayern-munich.png',
    colors: {
      primary: '#DC052D',
      secondary: '#FFFFFF'
    },
    statistics: {
      matchesPlayed: 6,
      wins: 5,
      draws: 0,
      losses: 1,
      goalsFor: 15,
      goalsAgainst: 4,
      goalDifference: 11,
      points: 15,
      cleanSheets: 4,
      yellowCards: 5,
      redCards: 0
    }
  },
  {
    id: '4',
    name: 'Paris Saint-Germain',
    country: 'France',
    founded: 1970,
    stadium: 'Parc des Princes',
    capacity: 47929,
    coach: 'Luis Enrique',
    logo: 'https://logos.com/psg.png',
    colors: {
      primary: '#004170',
      secondary: '#ED1C24'
    },
    statistics: {
      matchesPlayed: 6,
      wins: 3,
      draws: 1,
      losses: 2,
      goalsFor: 9,
      goalsAgainst: 8,
      goalDifference: 1,
      points: 10,
      cleanSheets: 1,
      yellowCards: 12,
      redCards: 1
    }
  },
  {
    id: '5',
    name: 'Arsenal',
    country: 'England',
    founded: 1886,
    stadium: 'Emirates Stadium',
    capacity: 60704,
    coach: 'Mikel Arteta',
    logo: 'https://logos.com/arsenal.png',
    colors: {
      primary: '#EF0107',
      secondary: '#FFFFFF'
    },
    statistics: {
      matchesPlayed: 6,
      wins: 4,
      draws: 0,
      losses: 2,
      goalsFor: 11,
      goalsAgainst: 7,
      goalDifference: 4,
      points: 12,
      cleanSheets: 2,
      yellowCards: 9,
      redCards: 0
    }
  },
  {
    id: '6',
    name: 'Barcelona',
    country: 'Spain',
    founded: 1899,
    stadium: 'Camp Nou',
    capacity: 99354,
    coach: 'Xavi Hernández',
    logo: 'https://logos.com/barcelona.png',
    colors: {
      primary: '#A50044',
      secondary: '#004D98'
    },
    statistics: {
      matchesPlayed: 6,
      wins: 2,
      draws: 3,
      losses: 1,
      goalsFor: 8,
      goalsAgainst: 6,
      goalDifference: 2,
      points: 9,
      cleanSheets: 2,
      yellowCards: 7,
      redCards: 0
    }
  }
];

// Jogadores
export const players: Player[] = [
  {
    id: '1',
    name: 'Karim Benzema',
    age: 36,
    nationality: 'France',
    position: PlayerPosition.FORWARD,
    teamId: '1',
    jerseyNumber: 9,
    height: 185,
    weight: 81,
    marketValue: 25000000,
    statistics: {
      matchesPlayed: 5,
      goals: 8,
      assists: 3,
      yellowCards: 1,
      redCards: 0,
      minutesPlayed: 450,
      passAccuracy: 85,
      shotsOnTarget: 12
    }
  },
  {
    id: '2',
    name: 'Erling Haaland',
    age: 23,
    nationality: 'Norway',
    position: PlayerPosition.FORWARD,
    teamId: '2',
    jerseyNumber: 9,
    height: 194,
    weight: 88,
    marketValue: 180000000,
    statistics: {
      matchesPlayed: 6,
      goals: 7,
      assists: 1,
      yellowCards: 0,
      redCards: 0,
      minutesPlayed: 540,
      passAccuracy: 78,
      shotsOnTarget: 15
    }
  },
  {
    id: '3',
    name: 'Harry Kane',
    age: 30,
    nationality: 'England',
    position: PlayerPosition.FORWARD,
    teamId: '3',
    jerseyNumber: 9,
    height: 188,
    weight: 86,
    marketValue: 100000000,
    statistics: {
      matchesPlayed: 6,
      goals: 9,
      assists: 4,
      yellowCards: 2,
      redCards: 0,
      minutesPlayed: 540,
      passAccuracy: 82,
      shotsOnTarget: 18
    }
  },
  {
    id: '4',
    name: 'Kylian Mbappé',
    age: 25,
    nationality: 'France',
    position: PlayerPosition.FORWARD,
    teamId: '4',
    jerseyNumber: 7,
    height: 178,
    weight: 73,
    marketValue: 180000000,
    statistics: {
      matchesPlayed: 5,
      goals: 6,
      assists: 2,
      yellowCards: 1,
      redCards: 0,
      minutesPlayed: 450,
      passAccuracy: 80,
      shotsOnTarget: 11
    }
  },
  {
    id: '5',
    name: 'Bukayo Saka',
    age: 22,
    nationality: 'England',
    position: PlayerPosition.FORWARD,
    teamId: '5',
    jerseyNumber: 7,
    height: 178,
    weight: 70,
    marketValue: 120000000,
    statistics: {
      matchesPlayed: 6,
      goals: 4,
      assists: 5,
      yellowCards: 2,
      redCards: 0,
      minutesPlayed: 540,
      passAccuracy: 88,
      shotsOnTarget: 8
    }
  },
  {
    id: '6',
    name: 'Robert Lewandowski',
    age: 35,
    nationality: 'Poland',
    position: PlayerPosition.FORWARD,
    teamId: '6',
    jerseyNumber: 9,
    height: 185,
    weight: 81,
    marketValue: 45000000,
    statistics: {
      matchesPlayed: 6,
      goals: 5,
      assists: 1,
      yellowCards: 1,
      redCards: 0,
      minutesPlayed: 540,
      passAccuracy: 83,
      shotsOnTarget: 10
    }
  }
];

// Partidas
export const matches: Match[] = [
  {
    id: '1',
    homeTeam: teams[0], // Real Madrid
    awayTeam: teams[1], // Manchester City
    date: new Date('2024-04-09T20:00:00Z'),
    venue: 'Santiago Bernabéu',
    round: 'Quarter-finals',
    status: MatchStatus.FINISHED,
    score: {
      home: 3,
      away: 3
    },
    events: [
      {
        id: '1',
        type: EventType.GOAL,
        minute: 12,
        player: players[0],
        team: teams[0],
        description: 'Karim Benzema scores from close range'
      },
      {
        id: '2',
        type: EventType.GOAL,
        minute: 23,
        player: players[1],
        team: teams[1],
        description: 'Erling Haaland equalizes with a header'
      }
    ],
    statistics: {
      possession: { home: 48, away: 52 },
      shots: { home: 15, away: 12 },
      shotsOnTarget: { home: 8, away: 6 },
      corners: { home: 7, away: 5 },
      fouls: { home: 12, away: 14 },
      yellowCards: { home: 3, away: 2 },
      redCards: { home: 0, away: 0 }
    }
  },
  {
    id: '2',
    homeTeam: teams[2], // Bayern Munich
    awayTeam: teams[3], // PSG
    date: new Date('2024-04-10T20:00:00Z'),
    venue: 'Allianz Arena',
    round: 'Quarter-finals',
    status: MatchStatus.FINISHED,
    score: {
      home: 1,
      away: 0
    },
    events: [
      {
        id: '3',
        type: EventType.GOAL,
        minute: 67,
        player: players[2],
        team: teams[2],
        description: 'Harry Kane scores the winner'
      }
    ],
    statistics: {
      possession: { home: 58, away: 42 },
      shots: { home: 18, away: 8 },
      shotsOnTarget: { home: 7, away: 3 },
      corners: { home: 9, away: 3 },
      fouls: { home: 8, away: 16 },
      yellowCards: { home: 1, away: 4 },
      redCards: { home: 0, away: 1 }
    }
  }
];

// Grupos (simulando fase de grupos)
export const groups: Group[] = [
  {
    name: 'Group A',
    teams: [
      {
        position: 1,
        team: teams[2], // Bayern Munich
        matchesPlayed: 6,
        wins: 5,
        draws: 0,
        losses: 1,
        goalsFor: 15,
        goalsAgainst: 4,
        goalDifference: 11,
        points: 15,
        form: ['W', 'W', 'W', 'L', 'W']
      },
      {
        position: 2,
        team: teams[0], // Real Madrid
        matchesPlayed: 6,
        wins: 4,
        draws: 1,
        losses: 1,
        goalsFor: 12,
        goalsAgainst: 6,
        goalDifference: 6,
        points: 13,
        form: ['W', 'D', 'W', 'W', 'L']
      }
    ]
  },
  {
    name: 'Group B',
    teams: [
      {
        position: 1,
        team: teams[4], // Arsenal
        matchesPlayed: 6,
        wins: 4,
        draws: 0,
        losses: 2,
        goalsFor: 11,
        goalsAgainst: 7,
        goalDifference: 4,
        points: 12,
        form: ['W', 'W', 'L', 'W', 'L']
      },
      {
        position: 2,
        team: teams[1], // Manchester City
        matchesPlayed: 6,
        wins: 3,
        draws: 2,
        losses: 1,
        goalsFor: 10,
        goalsAgainst: 5,
        goalDifference: 5,
        points: 11,
        form: ['D', 'W', 'W', 'D', 'L']
      }
    ]
  }
];