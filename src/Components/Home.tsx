import { useMovie } from '../Hooks/useMovie';
import '../App.css'
const Home = () => {
  const { data, isLoading, isError } = useMovie();

  if (isLoading) return <p>Loading ...</p>;
  if (isError) return <p>Error ...</p>;
  if (!data || data.length === 0) return <p>No movies found</p>;

  return (
    <div>
      <h2>Home Page</h2>
      <h4>Movies Name</h4>
      {data.map((movie) => (
        <div className='main' key={movie.imdbID}>
            <h3>{movie.Title}</h3>
            <h6><b>{movie.Year}</b></h6>
            <img src={movie.Poster} alt="img" />
            
        </div>
        
       
        
      ))}
      <br />
    </div>
  );
};

export default Home;
