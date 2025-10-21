
export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: 'upcoming' | 'live' | 'finished';
  kickoff: Date;
  competition: string;
  homeFlag: string;
  awayFlag: string;
}

export interface Player {
  id: string;
  name: string;
  email: string;
  alias?: string;
  points: number;
  correctPredictions: number;
  totalPredictions: number;
  avatar: string;
  role: 'administrator' | 'player';
  wagers?: Wager[];
}

export interface Prediction {
  id: string;
  matchId: string;
  userId: string;
  homeScore: number;
  awayScore: number;
  timestamp: Date;
}

export interface Wager {
  id: string;
  name: string;
  description: string;
  price: number;
  motivation: string;
  image?: string;
  link?: string;
}

export interface TournamentParticipant {
  userId: string;
  email: string;
  displayName?: string;
  points: number;
  correctPredictions: number;
  totalPredictions: number;
}

export interface Tournament {
  id: string;
  name: string;
  status: 'ongoing' | 'completed';
  startDate: Date;
  endDate: Date;
  participants: TournamentParticipant[];
}

export interface Country {
  country_id: string;
  country_name: string;
  continent_id: string;
  country_flag: string;
  fifa_code?: string;
  iso_code?: string;
}

export interface Continent {
  continent_id: string;
  continent_name: string;
  fifa_confederation: string;
  confederation_code: string;
}
