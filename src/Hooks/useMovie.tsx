import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export function useMovie() {
  return useQuery<Movie[]>({
    queryKey: ['movies'],
    queryFn: async () => {
      const res = await axios.get('https://www.omdbapi.com/?s=love&apikey=dde3cb6a');
      // Always return an array
      return res.data.Search || [];
    },
  });
}
