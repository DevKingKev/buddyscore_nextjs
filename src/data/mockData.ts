
import { Match, Player, Prediction, Tournament } from '@/types/football';

export const mockMatches: Match[] = [
  // Live matches
  {
    id: '1',
    homeTeam: 'England',
    awayTeam: 'France',
    homeScore: 2,
    awayScore: 1,
    status: 'live',
    kickoff: new Date( '2024-06-23T20:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    awayFlag: '🇫🇷'
  },
  // Finished matches (10+)
  {
    id: '2',
    homeTeam: 'Italy',
    awayTeam: 'Portugal',
    homeScore: 1,
    awayScore: 2,
    status: 'finished',
    kickoff: new Date( '2024-06-22T21:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇮🇹',
    awayFlag: '🇵🇹'
  },
  {
    id: '3',
    homeTeam: 'Spain',
    awayTeam: 'Croatia',
    homeScore: 3,
    awayScore: 0,
    status: 'finished',
    kickoff: new Date( '2024-06-21T18:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇪🇸',
    awayFlag: '🇭🇷'
  },
  {
    id: '4',
    homeTeam: 'Germany',
    awayTeam: 'Poland',
    homeScore: 2,
    awayScore: 1,
    status: 'finished',
    kickoff: new Date( '2024-06-20T20:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇩🇪',
    awayFlag: '🇵🇱'
  },
  {
    id: '5',
    homeTeam: 'Netherlands',
    awayTeam: 'Belgium',
    homeScore: 1,
    awayScore: 1,
    status: 'finished',
    kickoff: new Date( '2024-06-19T15:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇳🇱',
    awayFlag: '🇧🇪'
  },
  {
    id: '6',
    homeTeam: 'Austria',
    awayTeam: 'Switzerland',
    homeScore: 2,
    awayScore: 0,
    status: 'finished',
    kickoff: new Date( '2024-06-18T17:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇦🇹',
    awayFlag: '🇨🇭'
  },
  {
    id: '7',
    homeTeam: 'Denmark',
    awayTeam: 'Sweden',
    homeScore: 0,
    awayScore: 2,
    status: 'finished',
    kickoff: new Date( '2024-06-17T19:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇩🇰',
    awayFlag: '🇸🇪'
  },
  {
    id: '8',
    homeTeam: 'Norway',
    awayTeam: 'Finland',
    homeScore: 3,
    awayScore: 1,
    status: 'finished',
    kickoff: new Date( '2024-06-16T16:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇳🇴',
    awayFlag: '🇫🇮'
  },
  {
    id: '9',
    homeTeam: 'Turkey',
    awayTeam: 'Greece',
    homeScore: 1,
    awayScore: 0,
    status: 'finished',
    kickoff: new Date( '2024-06-15T20:30:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇹🇷',
    awayFlag: '🇬🇷'
  },
  {
    id: '10',
    homeTeam: 'Czech Republic',
    awayTeam: 'Slovakia',
    homeScore: 2,
    awayScore: 2,
    status: 'finished',
    kickoff: new Date( '2024-06-14T18:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇨🇿',
    awayFlag: '🇸🇰'
  },
  {
    id: '11',
    homeTeam: 'Hungary',
    awayTeam: 'Romania',
    homeScore: 1,
    awayScore: 3,
    status: 'finished',
    kickoff: new Date( '2024-06-13T21:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇭🇺',
    awayFlag: '🇷🇴'
  },
  {
    id: '12',
    homeTeam: 'Serbia',
    awayTeam: 'Slovenia',
    homeScore: 0,
    awayScore: 1,
    status: 'finished',
    kickoff: new Date( '2024-06-12T19:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇷🇸',
    awayFlag: '🇸🇮'
  },
  // Upcoming matches (10+)
  {
    id: '13',
    homeTeam: 'Spain',
    awayTeam: 'Germany',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-06-24T18:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇪🇸',
    awayFlag: '🇩🇪'
  },
  {
    id: '14',
    homeTeam: 'Netherlands',
    awayTeam: 'Belgium',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-06-25T15:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇳🇱',
    awayFlag: '🇧🇪'
  },
  {
    id: '15',
    homeTeam: 'Portugal',
    awayTeam: 'Croatia',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-06-26T20:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇵🇹',
    awayFlag: '🇭🇷'
  },
  {
    id: '16',
    homeTeam: 'France',
    awayTeam: 'Italy',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-06-27T17:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇫🇷',
    awayFlag: '🇮🇹'
  },
  {
    id: '17',
    homeTeam: 'England',
    awayTeam: 'Switzerland',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-06-28T19:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    awayFlag: '🇨🇭'
  },
  {
    id: '18',
    homeTeam: 'Austria',
    awayTeam: 'Denmark',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-06-29T16:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇦🇹',
    awayFlag: '🇩🇰'
  },
  {
    id: '19',
    homeTeam: 'Sweden',
    awayTeam: 'Poland',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-06-30T18:30:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇸🇪',
    awayFlag: '🇵🇱'
  },
  {
    id: '20',
    homeTeam: 'Norway',
    awayTeam: 'Turkey',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-07-01T21:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇳🇴',
    awayFlag: '🇹🇷'
  },
  {
    id: '21',
    homeTeam: 'Finland',
    awayTeam: 'Greece',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-07-02T15:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇫🇮',
    awayFlag: '🇬🇷'
  },
  {
    id: '22',
    homeTeam: 'Czech Republic',
    awayTeam: 'Hungary',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-07-03T17:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇨🇿',
    awayFlag: '🇭🇺'
  },
  {
    id: '23',
    homeTeam: 'Slovakia',
    awayTeam: 'Romania',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-07-04T19:30:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇸🇰',
    awayFlag: '🇷🇴'
  },
  {
    id: '24',
    homeTeam: 'Slovenia',
    awayTeam: 'Serbia',
    homeScore: 0,
    awayScore: 0,
    status: 'upcoming',
    kickoff: new Date( '2024-07-05T20:00:00' ),
    competition: 'UEFA Euro 2024',
    homeFlag: '🇸🇮',
    awayFlag: '🇷🇸'
  }
];

export const mockPlayers: Player[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@email.com',
    points: 18,
    correctPredictions: 9,
    totalPredictions: 15,
    avatar: '👤',
    role: 'administrator',
    wagers: [
      {
        id: '1',
        name: 'Dinner at Fancy Restaurant',
        description: 'Winner gets to choose a fancy restaurant for a group dinner',
        price: 150,
        motivation: 'Great food and good company!'
      },
      {
        id: '2',
        name: 'Premium Coffee Subscription',
        description: '3-month subscription to premium coffee beans',
        price: 75,
        motivation: 'I love good coffee and want to share the experience'
      }
    ]
  },
  {
    id: '2',
    name: 'Sarah Smith',
    email: 'sarah.smith@email.com',
    points: 15,
    correctPredictions: 8,
    totalPredictions: 14,
    avatar: '👩',
    role: 'player',
    wagers: [
      {
        id: '3',
        name: 'Movie Theater Tickets',
        description: 'Premium movie tickets for the latest blockbuster',
        price: 80,
        motivation: 'Love watching movies with friends on the big screen'
      },
      {
        id: '4',
        name: 'Board Game Collection',
        description: 'Selection of popular board games for game nights',
        price: 120,
        motivation: 'Board games bring people together and create great memories'
      }
    ]
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@email.com',
    points: 12,
    correctPredictions: 6,
    totalPredictions: 13,
    avatar: '👨',
    role: 'player',
    wagers: [
      {
        id: '5',
        name: 'Craft Beer Tasting Kit',
        description: 'Selection of craft beers from local breweries',
        price: 90,
        motivation: 'Passionate about craft beer and want to share new flavors'
      },
      {
        id: '6',
        name: 'Cooking Class Experience',
        description: 'Professional cooking class for Italian cuisine',
        price: 200,
        motivation: 'Learning new skills while having fun with friends'
      }
    ]
  },
  {
    id: '4',
    name: 'Emma Wilson',
    email: 'emma.wilson@email.com',
    points: 10,
    correctPredictions: 5,
    totalPredictions: 12,
    avatar: '👱‍♀️',
    role: 'player',
    wagers: [
      {
        id: '7',
        name: 'Spa Day Package',
        description: 'Relaxing spa day with massage and treatments',
        price: 180,
        motivation: 'Everyone deserves some relaxation and self-care'
      },
      {
        id: '8',
        name: 'Artisan Chocolate Box',
        description: 'Premium handcrafted chocolates from local chocolatier',
        price: 60,
        motivation: 'Life is too short for bad chocolate!'
      }
    ]
  },
  {
    id: '5',
    name: 'Sarah Williams',
    email: 'sarah.williams@email.com',
    points: 27,
    correctPredictions: 9,
    totalPredictions: 15,
    avatar: '👩‍💼',
    role: 'player',
    wagers: []
  },
  {
    id: '6',
    name: 'David Brown',
    email: 'david.brown@email.com',
    points: 24,
    correctPredictions: 8,
    totalPredictions: 15,
    avatar: '👨‍💼',
    role: 'player',
    wagers: []
  },
  {
    id: '7',
    name: 'Jane Smith',
    email: 'jane.smith@email.com',
    points: 33,
    correctPredictions: 11,
    totalPredictions: 15,
    avatar: '👩‍🎓',
    role: 'player',
    wagers: []
  }
];

export const mockPredictions: Prediction[] = [
  // Predictions for finished matches - ensuring they match the player stats
  // Italy vs Portugal (match 2) - Final: 1-2
  {
    id: '1',
    matchId: '2',
    userId: 'John Doe',
    homeScore: 1,
    awayScore: 2,
    timestamp: new Date( '2024-06-22T19:00:00' ),
  },
  {
    id: '2',
    matchId: '2',
    userId: 'Sarah Smith',
    homeScore: 1,
    awayScore: 2,
    timestamp: new Date( '2024-06-22T19:15:00' ),
  },
  {
    id: '3',
    matchId: '2',
    userId: 'Mike Johnson',
    homeScore: 2,
    awayScore: 1,
    timestamp: new Date( '2024-06-22T19:30:00' ),
  },
  {
    id: '4',
    matchId: '2',
    userId: 'Emma Wilson',
    homeScore: 1,
    awayScore: 2,
    timestamp: new Date( '2024-06-22T19:45:00' ),
  },

  // Spain vs Croatia (match 3) - Final: 3-0
  {
    id: '5',
    matchId: '3',
    userId: 'John Doe',
    homeScore: 3,
    awayScore: 0,
    timestamp: new Date( '2024-06-21T16:00:00' ),
  },
  {
    id: '6',
    matchId: '3',
    userId: 'Sarah Smith',
    homeScore: 2,
    awayScore: 0,
    timestamp: new Date( '2024-06-21T16:15:00' ),
  },
  {
    id: '7',
    matchId: '3',
    userId: 'Mike Johnson',
    homeScore: 1,
    awayScore: 1,
    timestamp: new Date( '2024-06-21T16:30:00' ),
  },
  {
    id: '8',
    matchId: '3',
    userId: 'Emma Wilson',
    homeScore: 2,
    awayScore: 1,
    timestamp: new Date( '2024-06-21T16:45:00' ),
  },

  // Germany vs Poland (match 4) - Final: 2-1
  {
    id: '9',
    matchId: '4',
    userId: 'John Doe',
    homeScore: 2,
    awayScore: 1,
    timestamp: new Date( '2024-06-20T18:00:00' ),
  },
  {
    id: '10',
    matchId: '4',
    userId: 'Sarah Smith',
    homeScore: 2,
    awayScore: 1,
    timestamp: new Date( '2024-06-20T18:15:00' ),
  },
  {
    id: '11',
    matchId: '4',
    userId: 'Mike Johnson',
    homeScore: 1,
    awayScore: 0,
    timestamp: new Date( '2024-06-20T18:30:00' ),
  },
  {
    id: '12',
    matchId: '4',
    userId: 'Emma Wilson',
    homeScore: 1,
    awayScore: 2,
    timestamp: new Date( '2024-06-20T18:45:00' ),
  },

  // Netherlands vs Belgium (match 5) - Final: 1-1
  {
    id: '13',
    matchId: '5',
    userId: 'John Doe',
    homeScore: 1,
    awayScore: 1,
    timestamp: new Date( '2024-06-19T13:00:00' ),
  },
  {
    id: '14',
    matchId: '5',
    userId: 'Sarah Smith',
    homeScore: 1,
    awayScore: 1,
    timestamp: new Date( '2024-06-19T13:15:00' ),
  },
  {
    id: '15',
    matchId: '5',
    userId: 'Mike Johnson',
    homeScore: 2,
    awayScore: 0,
    timestamp: new Date( '2024-06-19T13:30:00' ),
  },
  {
    id: '16',
    matchId: '5',
    userId: 'Emma Wilson',
    homeScore: 0,
    awayScore: 1,
    timestamp: new Date( '2024-06-19T13:45:00' ),
  },

  // Austria vs Switzerland (match 6) - Final: 2-0
  {
    id: '17',
    matchId: '6',
    userId: 'John Doe',
    homeScore: 2,
    awayScore: 0,
    timestamp: new Date( '2024-06-18T15:00:00' ),
  },
  {
    id: '18',
    matchId: '6',
    userId: 'Sarah Smith',
    homeScore: 1,
    awayScore: 0,
    timestamp: new Date( '2024-06-18T15:15:00' ),
  },
  {
    id: '19',
    matchId: '6',
    userId: 'Mike Johnson',
    homeScore: 1,
    awayScore: 1,
    timestamp: new Date( '2024-06-18T15:30:00' ),
  },
  {
    id: '20',
    matchId: '6',
    userId: 'Emma Wilson',
    homeScore: 2,
    awayScore: 0,
    timestamp: new Date( '2024-06-18T15:45:00' ),
  },

  // Denmark vs Sweden (match 7) - Final: 0-2
  {
    id: '21',
    matchId: '7',
    userId: 'John Doe',
    homeScore: 0,
    awayScore: 2,
    timestamp: new Date( '2024-06-17T17:00:00' ),
  },
  {
    id: '22',
    matchId: '7',
    userId: 'Sarah Smith',
    homeScore: 1,
    awayScore: 2,
    timestamp: new Date( '2024-06-17T17:15:00' ),
  },
  {
    id: '23',
    matchId: '7',
    userId: 'Mike Johnson',
    homeScore: 0,
    awayScore: 1,
    timestamp: new Date( '2024-06-17T17:30:00' ),
  },
  {
    id: '24',
    matchId: '7',
    userId: 'Emma Wilson',
    homeScore: 1,
    awayScore: 1,
    timestamp: new Date( '2024-06-17T17:45:00' ),
  },

  // Norway vs Finland (match 8) - Final: 3-1
  {
    id: '25',
    matchId: '8',
    userId: 'John Doe',
    homeScore: 3,
    awayScore: 1,
    timestamp: new Date( '2024-06-16T14:00:00' ),
  },
  {
    id: '26',
    matchId: '8',
    userId: 'Sarah Smith',
    homeScore: 2,
    awayScore: 1,
    timestamp: new Date( '2024-06-16T14:15:00' ),
  },
  {
    id: '27',
    matchId: '8',
    userId: 'Mike Johnson',
    homeScore: 2,
    awayScore: 0,
    timestamp: new Date( '2024-06-16T14:30:00' ),
  },
  {
    id: '28',
    matchId: '8',
    userId: 'Emma Wilson',
    homeScore: 1,
    awayScore: 2,
    timestamp: new Date( '2024-06-16T14:45:00' ),
  },

  // Turkey vs Greece (match 9) - Final: 1-0
  {
    id: '29',
    matchId: '9',
    userId: 'John Doe',
    homeScore: 1,
    awayScore: 0,
    timestamp: new Date( '2024-06-15T18:30:00' ),
  },
  {
    id: '30',
    matchId: '9',
    userId: 'Sarah Smith',
    homeScore: 1,
    awayScore: 0,
    timestamp: new Date( '2024-06-15T18:45:00' ),
  },
  {
    id: '31',
    matchId: '9',
    userId: 'Mike Johnson',
    homeScore: 0,
    awayScore: 1,
    timestamp: new Date( '2024-06-15T19:00:00' ),
  },
  {
    id: '32',
    matchId: '9',
    userId: 'Emma Wilson',
    homeScore: 2,
    awayScore: 1,
    timestamp: new Date( '2024-06-15T19:15:00' ),
  },

  // Czech Republic vs Slovakia (match 10) - Final: 2-2
  {
    id: '33',
    matchId: '10',
    userId: 'John Doe',
    homeScore: 2,
    awayScore: 2,
    timestamp: new Date( '2024-06-14T16:00:00' ),
  },
  {
    id: '34',
    matchId: '10',
    userId: 'Sarah Smith',
    homeScore: 1,
    awayScore: 1,
    timestamp: new Date( '2024-06-14T16:15:00' ),
  },
  {
    id: '35',
    matchId: '10',
    userId: 'Mike Johnson',
    homeScore: 1,
    awayScore: 2,
    timestamp: new Date( '2024-06-14T16:30:00' ),
  },
  {
    id: '36',
    matchId: '10',
    userId: 'Emma Wilson',
    homeScore: 0,
    awayScore: 0,
    timestamp: new Date( '2024-06-14T16:45:00' ),
  },

  // Hungary vs Romania (match 11) - Final: 1-3
  {
    id: '37',
    matchId: '11',
    userId: 'John Doe',
    homeScore: 1,
    awayScore: 3,
    timestamp: new Date( '2024-06-13T19:00:00' ),
  },
  {
    id: '38',
    matchId: '11',
    userId: 'Sarah Smith',
    homeScore: 0,
    awayScore: 2,
    timestamp: new Date( '2024-06-13T19:15:00' ),
  },
  {
    id: '39',
    matchId: '11',
    userId: 'Mike Johnson',
    homeScore: 2,
    awayScore: 1,
    timestamp: new Date( '2024-06-13T19:30:00' ),
  },
  {
    id: '40',
    matchId: '11',
    userId: 'Emma Wilson',
    homeScore: 1,
    awayScore: 2,
    timestamp: new Date( '2024-06-13T19:45:00' ),
  },

  // Serbia vs Slovenia (match 12) - Final: 0-1
  {
    id: '41',
    matchId: '12',
    userId: 'John Doe',
    homeScore: 0,
    awayScore: 1,
    timestamp: new Date( '2024-06-12T17:00:00' ),
  },
  {
    id: '42',
    matchId: '12',
    userId: 'Sarah Smith',
    homeScore: 1,
    awayScore: 1,
    timestamp: new Date( '2024-06-12T17:15:00' ),
  },
  {
    id: '43',
    matchId: '12',
    userId: 'Mike Johnson',
    homeScore: 1,
    awayScore: 0,
    timestamp: new Date( '2024-06-12T17:30:00' ),
  },
  {
    id: '44',
    matchId: '12',
    userId: 'Emma Wilson',
    homeScore: 0,
    awayScore: 1,
    timestamp: new Date( '2024-06-12T17:45:00' ),
  },

  // Predictions for live match (England vs France - match 1)
  {
    id: '45',
    matchId: '1',
    userId: 'John Doe',
    homeScore: 2,
    awayScore: 1,
    timestamp: new Date( '2024-06-23T18:00:00' ),
  },
  {
    id: '46',
    matchId: '1',
    userId: 'Sarah Smith',
    homeScore: 1,
    awayScore: 1,
    timestamp: new Date( '2024-06-23T18:15:00' ),
  },
  {
    id: '47',
    matchId: '1',
    userId: 'Mike Johnson',
    homeScore: 3,
    awayScore: 0,
    timestamp: new Date( '2024-06-23T18:30:00' ),
  },
  {
    id: '48',
    matchId: '1',
    userId: 'Emma Wilson',
    homeScore: 1,
    awayScore: 2,
    timestamp: new Date( '2024-06-23T18:45:00' ),
  },

  // Predictions for upcoming matches
  {
    id: '49',
    matchId: '13',
    userId: 'John Doe',
    homeScore: 2,
    awayScore: 1,
    timestamp: new Date( '2024-06-24T16:00:00' ),
  },
  {
    id: '50',
    matchId: '13',
    userId: 'Sarah Smith',
    homeScore: 1,
    awayScore: 2,
    timestamp: new Date( '2024-06-24T16:15:00' ),
  },
  {
    id: '51',
    matchId: '14',
    userId: 'Mike Johnson',
    homeScore: 2,
    awayScore: 2,
    timestamp: new Date( '2024-06-25T13:00:00' ),
  },
  {
    id: '52',
    matchId: '14',
    userId: 'Emma Wilson',
    homeScore: 1,
    awayScore: 0,
    timestamp: new Date( '2024-06-25T13:30:00' ),
  },
];

export const mockTournaments: Tournament[] = [
  {
    id: '1',
    name: 'Euro 2024 Championship',
    status: 'ongoing',
    startDate: new Date( '2024-06-14' ),
    endDate: new Date( '2024-07-14' ),
    participants: [
      { userId: '1', email: 'john.doe@email.com', points: 36, correctPredictions: 12, totalPredictions: 15 },
      { userId: '7', email: 'jane.smith@email.com', points: 33, correctPredictions: 11, totalPredictions: 15 },
      { userId: '3', email: 'mike.johnson@email.com', points: 30, correctPredictions: 10, totalPredictions: 15 },
      { userId: '5', email: 'sarah.williams@email.com', points: 27, correctPredictions: 9, totalPredictions: 15 },
      { userId: '6', email: 'david.brown@email.com', points: 24, correctPredictions: 8, totalPredictions: 15 },
    ]
  },
  {
    id: '2',
    name: 'World Cup 2022 Predictions',
    status: 'completed',
    startDate: new Date( '2022-11-20' ),
    endDate: new Date( '2022-12-18' ),
    participants: [
      { userId: '7', email: 'jane.smith@email.com', points: 102, correctPredictions: 34, totalPredictions: 48 },
      { userId: '1', email: 'john.doe@email.com', points: 99, correctPredictions: 33, totalPredictions: 48 },
      { userId: '5', email: 'sarah.williams@email.com', points: 96, correctPredictions: 32, totalPredictions: 48 },
      { userId: '3', email: 'mike.johnson@email.com', points: 90, correctPredictions: 30, totalPredictions: 48 },
      { userId: '6', email: 'david.brown@email.com', points: 84, correctPredictions: 28, totalPredictions: 48 },
    ]
  },
  {
    id: '3',
    name: 'Copa America 2024',
    status: 'completed',
    startDate: new Date( '2024-06-20' ),
    endDate: new Date( '2024-07-14' ),
    participants: [
      { userId: '3', email: 'mike.johnson@email.com', points: 75, correctPredictions: 25, totalPredictions: 32 },
      { userId: '5', email: 'sarah.williams@email.com', points: 72, correctPredictions: 24, totalPredictions: 32 },
      { userId: '1', email: 'john.doe@email.com', points: 69, correctPredictions: 23, totalPredictions: 32 },
      { userId: '6', email: 'david.brown@email.com', points: 66, correctPredictions: 22, totalPredictions: 32 },
      { userId: '7', email: 'jane.smith@email.com', points: 63, correctPredictions: 21, totalPredictions: 32 },
    ]
  }
];
