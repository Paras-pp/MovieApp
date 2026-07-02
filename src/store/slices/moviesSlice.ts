import { createSlice, createSelector, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';

export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: string;
  rating: number;
  description: string;
  emoji: string;
};

const ALL_MOVIES: Movie[] = [
  { id: 1,  title: 'Inception',                          year: 2010, genre: 'Sci-Fi',    rating: 8.8, description: 'A thief who steals corporate secrets through dream-sharing technology.',                              emoji: '🌀' },
  { id: 2,  title: 'The Dark Knight',                    year: 2008, genre: 'Action',    rating: 9.0, description: 'Batman faces the Joker, a criminal mastermind who brings chaos to Gotham.',                          emoji: '🦇' },
  { id: 3,  title: 'Interstellar',                       year: 2014, genre: 'Sci-Fi',    rating: 8.7, description: 'A team of explorers travel through a wormhole in space to save humanity.',                           emoji: '🚀' },
  { id: 4,  title: 'The Shawshank Redemption',           year: 1994, genre: 'Drama',     rating: 9.3, description: 'Two imprisoned men bond over a number of years finding solace through acts of decency.',              emoji: '⛓️' },
  { id: 5,  title: 'Parasite',                           year: 2019, genre: 'Thriller',  rating: 8.6, description: 'A poor family schemes to become employed by a wealthy family.',                                       emoji: '🏠' },
  { id: 6,  title: 'The Godfather',                      year: 1972, genre: 'Crime',     rating: 9.2, description: 'The aging patriarch of an organized crime dynasty transfers control to his son.',                     emoji: '🌹' },
  { id: 7,  title: 'Avengers: Endgame',                  year: 2019, genre: 'Action',    rating: 8.4, description: 'After Thanos, the Avengers assemble once more to undo his actions and restore order.',                emoji: '⚡' },
  { id: 8,  title: 'Oppenheimer',                        year: 2023, genre: 'Biography', rating: 8.6, description: 'The story of J. Robert Oppenheimer and his role in developing the atomic bomb.',                     emoji: '💥' },
  { id: 9,  title: 'Dune',                               year: 2021, genre: 'Sci-Fi',    rating: 8.0, description: "A noble family embroiled in a war for control over the galaxy's most valuable asset.",               emoji: '🏜️' },
  { id: 10, title: 'Everything Everywhere All at Once',  year: 2022, genre: 'Sci-Fi',    rating: 7.8, description: 'An aging Chinese immigrant is swept up in an insane adventure saving the multiverse.',                emoji: '🌌' },
];

export const GENRES = ['All', 'Sci-Fi', 'Action', 'Drama', 'Thriller', 'Crime', 'Biography'];

type MoviesState = {
  movies: Movie[];
  search: string;
  selectedGenre: string;
};

const initialState: MoviesState = {
  movies: ALL_MOVIES,
  search: '',
  selectedGenre: 'All',
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setGenre(state, action: PayloadAction<string>) {
      state.selectedGenre = action.payload;
    },
    resetFilters(state) {
      state.search = '';
      state.selectedGenre = 'All';
    },
  },
});

export const { setSearch, setGenre, resetFilters } = moviesSlice.actions;
export default moviesSlice.reducer;

// Memoised selector
export const selectFilteredMovies = createSelector(
  (state: RootState) => state.movies.movies,
  (state: RootState) => state.movies.search,
  (state: RootState) => state.movies.selectedGenre,
  (movies, search, genre) =>
    movies.filter((m) => {
      const matchSearch = m.title.toLowerCase().includes(search.toLowerCase());
      const matchGenre = genre === 'All' || m.genre === genre;
      return matchSearch && matchGenre;
    }),
);
