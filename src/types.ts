export interface Movie {
  id: string;
  title: string;
  description: string;
  year: number;
  genre: string[];
  rating: number;
  duration: string;
  posterUrl: string;
  backdropUrl: string;
  progress?: number; // 0 to 100
  timeLeft?: string;
  isFeatured?: boolean;
}

export interface CastMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export const MOCK_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Interstellar Voyage',
    description: 'A team of explorers travel beyond this galaxy to discover whether mankind has a future among the stars in this epic journey through space and time. Confronted with the vast unknown, they must make impossible choices.',
    year: 2024,
    genre: ['Sci-Fi', 'Adventure'],
    rating: 8.9,
    duration: '2h 49m',
    posterUrl: 'https://picsum.photos/seed/interstellar/400/600',
    backdropUrl: 'https://picsum.photos/seed/space-nebula/1920/1080',
    isFeatured: true,
  },
  {
    id: '2',
    title: 'The Silent Night',
    description: 'A psychological thriller set in a remote cabin during a winter storm.',
    year: 2023,
    genre: ['Thriller', 'Drama'],
    rating: 7.5,
    duration: '1h 45m',
    posterUrl: 'https://picsum.photos/seed/night/400/600',
    backdropUrl: 'https://picsum.photos/seed/night-bg/1920/1080',
    progress: 85,
    timeLeft: '45:12 remaining',
  },
  {
    id: '3',
    title: 'Elysium Chronicles',
    description: 'In a future where the wealthy live on a space station, a man takes on a mission that could bring equality to the world.',
    year: 2024,
    genre: ['Sci-Fi', 'Action'],
    rating: 8.2,
    duration: '2h 10m',
    posterUrl: 'https://picsum.photos/seed/elysium/400/600',
    backdropUrl: 'https://picsum.photos/seed/elysium-bg/1920/1080',
    progress: 40,
    timeLeft: '1:54:02 remaining',
  },
  {
    id: '4',
    title: 'Behind the Lens',
    description: 'A documentary exploring the lives of world-renowned cinematographers.',
    year: 2023,
    genre: ['Documentary'],
    rating: 9.1,
    duration: '1h 30m',
    posterUrl: 'https://picsum.photos/seed/lens/400/600',
    backdropUrl: 'https://picsum.photos/seed/lens-bg/1920/1080',
    progress: 10,
    timeLeft: '12:05 remaining',
  },
  {
    id: '5',
    title: 'Neon Nights',
    description: 'A cyberpunk detective story set in a rain-soaked metropolis.',
    year: 2024,
    genre: ['Action', 'Sci-Fi'],
    rating: 8.9,
    duration: '2h 15m',
    posterUrl: 'https://picsum.photos/seed/neon/400/600',
    backdropUrl: 'https://picsum.photos/seed/neon-bg/1920/1080',
  },
  {
    id: '6',
    title: 'Lost in the Abyss',
    description: 'Deep-sea explorers discover an ancient civilization at the bottom of the ocean.',
    year: 2023,
    genre: ['Thriller', 'Adventure'],
    rating: 7.4,
    duration: '2h 05m',
    posterUrl: 'https://picsum.photos/seed/abyss/400/600',
    backdropUrl: 'https://picsum.photos/seed/abyss-bg/1920/1080',
  },
  {
    id: '7',
    title: "Director's Cut",
    description: 'A meta-comedy about a director trying to finish his masterpiece.',
    year: 2024,
    genre: ['Comedy', 'Drama'],
    rating: 9.1,
    duration: '1h 55m',
    posterUrl: 'https://picsum.photos/seed/director/400/600',
    backdropUrl: 'https://picsum.photos/seed/director-bg/1920/1080',
  },
  {
    id: '8',
    title: 'Shadow Protocol',
    description: 'A spy thriller involving high-stakes international espionage.',
    year: 2023,
    genre: ['Sci-Fi', 'Action'],
    rating: 8.2,
    duration: '2h 20m',
    posterUrl: 'https://picsum.photos/seed/shadow/400/600',
    backdropUrl: 'https://picsum.photos/seed/shadow-bg/1920/1080',
  },
  {
    id: '9',
    title: 'Technicolor Dream',
    description: 'An animated fantasy world where dreams come to life.',
    year: 2024,
    genre: ['Fantasy', 'Animation'],
    rating: 8.5,
    duration: '1h 40m',
    posterUrl: 'https://picsum.photos/seed/dream/400/600',
    backdropUrl: 'https://picsum.photos/seed/dream-bg/1920/1080',
  },
  {
    id: '10',
    title: 'Speed of Light',
    description: 'A racing movie set in the near future with light-speed vehicles.',
    year: 2024,
    genre: ['Action', 'Sci-Fi'],
    rating: 4.2,
    duration: '1h 50m',
    posterUrl: 'https://picsum.photos/seed/speed/400/600',
    backdropUrl: 'https://picsum.photos/seed/speed-bg/1920/1080',
  },
];

export const MOCK_CAST: CastMember[] = [
  { id: 'c1', name: 'James Cooper', role: 'Lead Pilot', imageUrl: 'https://picsum.photos/seed/man1/200' },
  { id: 'c2', name: 'Sarah Jenkins', role: 'Chief Scientist', imageUrl: 'https://picsum.photos/seed/woman1/200' },
  { id: 'c3', name: 'David Miller', role: 'Engineer', imageUrl: 'https://picsum.photos/seed/man2/200' },
  { id: 'c4', name: 'Elena Vance', role: 'Commander', imageUrl: 'https://picsum.photos/seed/woman2/200' },
];
