import { useState, useEffect } from 'react';
import './Row.css';

const Row = ({ title, isLargeRow }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const sampleMovies = [
      { id: 1, poster_path: "https://image.tmdb.org/t/p/original/pThyQovXQrw2m0s9x82twj48Jq4.jpg", name: "Wednesday" },
      { id: 2, poster_path: "https://image.tmdb.org/t/p/original/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg", name: "Squid Game" },
      { id: 3, poster_path: "https://image.tmdb.org/t/p/original/xAKMj134XHQVNHLC6rWsccLMenG.jpg", name: "The Witcher" },
      { id: 4, poster_path: "https://image.tmdb.org/t/p/original/qZtAf4Z1lazGQoYVXiHOrvLr5lI.jpg", name: "Money Heist" },
      { id: 5, poster_path: "https://image.tmdb.org/t/p/original/clnyhPqj1SNgpAdeSS6a6fwE6Bo.jpg", name: "Breaking Bad" },
      { id: 6, poster_path: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg", name: "Stranger Things" },
      { id: 7, poster_path: "https://image.tmdb.org/t/p/original/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg", name: "Dark" },
      { id: 8, poster_path: "https://image.tmdb.org/t/p/original/wcaDIAG1QdXQLRaj4vC1EFdBT2.jpg", name: "The Crown" },
      { id: 9, poster_path: "https://image.tmdb.org/t/p/original/6kbAMLteGO8yyewYau6bJ683sw7.jpg", name: "The Umbrella Academy" },
      { id: 10, poster_path: "https://image.tmdb.org/t/p/original/9yBVqNruk6Ykrwc32qrK2TIE5xw.jpg", name: "Ozark" }
    ];
    setMovies(sampleMovies);
  }, []);

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row-posters">
        {movies.map(movie => (
          <img
            key={movie.id}
            className={`row-poster ${isLargeRow && "row-posterLarge"}`}
            src={movie.poster_path}
            alt={movie.name}
          />
        ))}
      </div>
    </div>
  );
};

export default Row;
