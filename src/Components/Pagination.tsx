
import { useState } from 'react';
import { usePagination } from '../Hooks/usePagination';
import type { Movie } from '../Hooks/usePagination';


const Pagination = () => {
    const [page, setPage] = useState(1);
    const searchTerm = 'love';
    const {data:movies,isLoading,isError} = usePagination(searchTerm,page);

    if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error fetching movies</p>;

  return (
    <>
    <div>
      <h1>Movies (Page {page})</h1>
      <div style={{ display: 'flex', gap: '2rem', paddingLeft:'280px' }}>
        {movies?.map((movie:Movie) => (
          <div key={movie.imdbID}>
            <img src={movie.Poster} alt={movie.Title} width={100} />
            <p>{movie.Title}</p>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '1rem' }}>
        <button onClick={() => setPage((p) => Math.max(p - 1, 1))}>Prev</button>
        <button onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </div>
    </>
  )
}

export default Pagination