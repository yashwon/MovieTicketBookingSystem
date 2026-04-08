export interface Movie {
  id: string;
  title: string;
  tagline: string;
  description: string;
  genre: string[];
  rating: number;
  duration: string;
  year: number;
  poster: string;
  backdrop: string;
  accentColor: string;
}

export const MOVIES: Movie[] = [
  {
    id: "interstellar",
    title: "Interstellar",
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    description: "When Earth becomes uninhabitable, a team of astronauts travels through a wormhole near Saturn to find a new home for humanity, confronting the mysteries of space and time.",
    genre: ["Sci-Fi", "Drama", "Adventure"],
    rating: 8.7,
    duration: "2h 49m",
    year: 2014,
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    accentColor: "#4f86c6",
  },
  {
    id: "the-dark-knight",
    title: "The Dark Knight",
    tagline: "Why so serious?",
    description: "Batman raises the stakes in his war on crime as the Joker, a menacing anarchist with a flair for chaos, unleashes havoc and psychological terror on Gotham City.",
    genre: ["Action", "Crime", "Drama"],
    rating: 9.0,
    duration: "2h 32m",
    year: 2008,
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg",
    accentColor: "#e8a020",
  },
  {
    id: "inception",
    title: "Inception",
    tagline: "Your mind is the scene of the crime.",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    genre: ["Sci-Fi", "Action", "Thriller"],
    rating: 8.8,
    duration: "2h 28m",
    year: 2010,
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
    accentColor: "#6366f1",
  },
  {
    id: "avengers-endgame",
    title: "Avengers: Endgame",
    tagline: "Whatever it takes.",
    description: "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos's actions and restore balance to the universe — whatever it takes.",
    genre: ["Action", "Adventure", "Sci-Fi"],
    rating: 8.4,
    duration: "3h 1m",
    year: 2019,
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
    accentColor: "#ef4444",
  },
  {
    id: "spider-man-no-way-home",
    title: "Spider-Man: No Way Home",
    tagline: "The multiverse unleashed.",
    description: "Peter Parker's identity is revealed, so he asks Doctor Strange to make the world forget — but the spell goes wrong, pulling in villains from across the multiverse.",
    genre: ["Action", "Adventure", "Sci-Fi"],
    rating: 8.2,
    duration: "2h 28m",
    year: 2021,
    poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg",
    accentColor: "#e63946",
  },
  {
    id: "joker",
    title: "Joker",
    tagline: "Put on a happy face.",
    description: "Failed comedian Arthur Fleck descends into madness and transforms into the Joker, an iconic villain who becomes a symbol of chaos in a corrupt Gotham City.",
    genre: ["Crime", "Drama", "Thriller"],
    rating: 8.4,
    duration: "2h 2m",
    year: 2019,
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg",
    accentColor: "#eab308",
  },
  {
    id: "tenet",
    title: "Tenet",
    tagline: "Time runs out.",
    description: "A secret agent is given a single word as his weapon and must navigate the twilight world of international espionage on a mission that will unfold in something beyond real time.",
    genre: ["Action", "Sci-Fi", "Thriller"],
    rating: 7.3,
    duration: "2h 30m",
    year: 2020,
    poster: "https://image.tmdb.org/t/p/w500/k68nPLbIST6NP96JmTxmZijAbFT.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/wzJRB4MKi3yK138bJyuL9nx47y6.jpg",
    accentColor: "#06b6d4",
  },
  {
    id: "dune",
    title: "Dune: Part Two",
    tagline: "Long live the fighters.",
    description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family, facing a choice between the love of his life and the fate of the universe.",
    genre: ["Sci-Fi", "Adventure", "Drama"],
    rating: 8.5,
    duration: "2h 46m",
    year: 2024,
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    accentColor: "#d97706",
  },
];

export function getMovieById(id: string): Movie | undefined {
  return MOVIES.find((m) => m.id === id);
}
