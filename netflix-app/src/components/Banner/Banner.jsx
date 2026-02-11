import { useState, useEffect } from 'react';
import './Banner.css';

const Banner = () => {
  const [movie, setMovie] = useState({});

  useEffect(() => {
    setMovie({
      title: "Stranger Things",
      description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl. A love letter to the '80s classics that captivated a generation.",
      backdrop_path: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg"
    });
  }, []);

  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  };

  return (
    <header className="banner" style={{
      backgroundSize: "cover",
      backgroundImage: `url(${movie?.backdrop_path})`,
      backgroundPosition: "center center"
    }}>
      <div className="banner-contents">
        <h1 className="banner-title">{movie?.title}</h1>
        <div className="banner-buttons">
          <button className="banner-button play">▶ Play</button>
          <button className="banner-button info">ⓘ More Info</button>
        </div>
        <h1 className="banner-description">{truncate(movie?.description, 150)}</h1>
      </div>
      <div className="banner-fadeBottom" />
    </header>
  );
};

export default Banner;
