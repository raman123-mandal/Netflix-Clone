import { useState } from 'react';
import './Search.css';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results] = useState([
    { id: 1, poster_path: "https://image.tmdb.org/t/p/original/pThyQovXQrw2m0s9x82twj48Jq4.jpg", name: "Wednesday" },
    { id: 2, poster_path: "https://image.tmdb.org/t/p/original/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg", name: "Squid Game" },
    { id: 3, poster_path: "https://image.tmdb.org/t/p/original/xAKMj134XHQVNHLC6rWsccLMenG.jpg", name: "The Witcher" },
    { id: 4, poster_path: "https://image.tmdb.org/t/p/original/qZtAf4Z1lazGQoYVXiHOrvLr5lI.jpg", name: "Money Heist" },
    { id: 5, poster_path: "https://image.tmdb.org/t/p/original/clnyhPqj1SNgpAdeSS6a6fwE6Bo.jpg", name: "Breaking Bad" },
    { id: 6, poster_path: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg", name: "Stranger Things" },
    { id: 7, poster_path: "https://image.tmdb.org/t/p/original/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg", name: "Dark" },
    { id: 8, poster_path: "https://image.tmdb.org/t/p/original/wcaDIAG1QdXQLRaj4vC1EFdBT2.jpg", name: "The Crown" },
    { id: 9, poster_path: "https://image.tmdb.org/t/p/original/6kbAMLteGO8yyewYau6bJ683sw7.jpg", name: "The Umbrella Academy" },
    { id: 10, poster_path: "https://image.tmdb.org/t/p/original/9yBVqNruk6Ykrwc32qrK2TIE5xw.jpg", name: "Lucifer" },
    { id: 11, poster_path: "https://image.tmdb.org/t/p/original/suopoADq0k8YZr4dQXcU6pToj6s.jpg", name: "The Last of Us" },
    { id: 12, poster_path: "https://image.tmdb.org/t/p/original/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg", name: "The Walking Dead" },
    { id: 13, poster_path: "https://image.tmdb.org/t/p/original/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg", name: "Game of Thrones" },
    { id: 14, poster_path: "https://image.tmdb.org/t/p/original/xnopI5Xtky18MPhK40cZAGAOVeV.jpg", name: "Interstellar" },
    { id: 15, poster_path: "https://image.tmdb.org/t/p/original/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg", name: "Peaky Blinders" },
    { id: 16, poster_path: "https://image.tmdb.org/t/p/original/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg", name: "Avatar" }
  ]);

  const filteredResults = searchTerm ? results.filter(movie =>
    movie.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) : results;

  return (
    <div className="search-page">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for movies, TV shows..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
          autoFocus
        />
      </div>
      <div className="search-results">
        {searchTerm && (
          <h2>Results for "{searchTerm}"</h2>
        )}
        <div className="results-grid">
          {filteredResults.map(movie => (
            <div key={movie.id} className="result-item">
              <img
                src={movie.poster_path}
                alt={movie.name}
                className="result-poster"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="poster-fallback" style={{ display: 'none' }}>
                <p>{movie.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Search;
