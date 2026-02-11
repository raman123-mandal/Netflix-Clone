import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Nav from './components/Nav/Nav'
import Home from './pages/Home'
import TVShows from './pages/TVShows'
import Movies from './pages/Movies'
import NewPopular from './pages/NewPopular'
import MyList from './pages/MyList'
import Search from './pages/Search'

function App() {
  return (
    <Router>
      <div className="app">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/series" element={<TVShows />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/new" element={<NewPopular />} />
          <Route path="/mylist" element={<MyList />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
