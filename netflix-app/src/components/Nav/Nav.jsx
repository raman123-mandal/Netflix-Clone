import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Nav.css';

const Nav = () => {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShow(true);
      } else {
        setShow(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`nav ${show && 'nav-black'}`}>
      <div className="nav-left">
        <img className="nav-logo" src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" />
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/series">TV Shows</Link></li>
          <li><Link to="/movies">Movies</Link></li>
          <li><Link to="/new">New & Popular</Link></li>
          <li><Link to="/mylist">My List</Link></li>
        </ul>
      </div>
      <div className="nav-right">
        <span className="nav-search" onClick={() => navigate('/search')}>🔍</span>
        <img className="nav-avatar" src="https://i.pinimg.com/originals/0d/dc/ca/0ddccae723d85a703b798a5e682c23c1.png" alt="Avatar" />
      </div>
    </div>
  );
};

export default Nav;
