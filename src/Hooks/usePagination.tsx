import { useQuery, keepPreviousData } from '@tanstack/react-query';
import axios from 'axios';

export interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export function usePagination(searchTerm: string, page: number) {
  return useQuery<Movie[]>({
    queryKey: ['movies', searchTerm, page],
    queryFn: async () => {
      if (!searchTerm) return [];
      const res = await axios.get(
        `https://www.omdbapi.com/?s=${searchTerm}&apikey=dde3cb6a&page=${page}`
      );
      return res.data.Search ? res.data.Search.slice(1, 3) : [];
    },
    placeholderData: keepPreviousData,
  });
}
