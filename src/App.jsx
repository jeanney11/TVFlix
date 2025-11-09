import React, { useEffect, useState } from 'react';
import axios from 'axios';
import YouTube from 'react-youtube';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import './App.css';

function App() {
  
  const IMAGE_PATH = 'https://image.tmdb.org/t/p/original';
  const URL_IMAGE = 'https://image.tmdb.org/t/p/original';

  const [movies, setMovies] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [trailer, setTrailer] = useState(null);
  const [movie, setMovie] = useState({ title: "Loading Movies" });
  const [playing, setPlaying] = useState(false);
  const [category, setCategory] = useState("movie");
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);

  // 🔐 Cargar usuario guardado
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const fetchMovies = async (searchKey) => {
  try {
    const endpoint = searchKey
      ? `http://localhost:3001/api/peliculas?query=${searchKey}&category=${category}`
      : `http://localhost:3001/api/peliculas?category=${category}`;

    const { data } = await axios.get(endpoint);

    setMovies(data);
    setMovie(data[0]);
    if (data.length) await fetchMovie(data[0].id);
  } catch (error) {
    console.error("Error al obtener películas desde el backend:", error);
  }
};


  const fetchMovie = async (id) => {
  try {
    const { data } = await axios.get(`http://localhost:3001/api/peliculas/${id}?category=${category}`);
    
    if (data.videos && data.videos.results) {
      const trailer = data.videos.results.find(
        (vid) => vid.name === "Official Trailer" || vid.type === "Trailer"
      );
      setTrailer(trailer ? trailer : data.videos.results[0]);
    }
    setMovie(data);
  } catch (error) {
    console.error("Error al obtener detalles desde el backend:", error);
  }
};


  const selectMovie = async (movie) => {
    fetchMovie(movie.id);
    setMovie(movie);
    window.scrollTo(0, 0);
  };

  const searchMovies = (e) => {
    e.preventDefault();
    fetchMovies(searchKey);
    setSearchKey("");
  };

  useEffect(() => {
    fetchMovies();
  }, [category]);

  return (
    <div className="App">
      <Navbar
        user={user}
        onLogout={handleLogout}
        onLoginClick={() => setShowAuth(true)}
        onChangeCategory={(cat) => setCategory(cat)}
      />

      {showAuth && <AuthModal onLogin={handleLogin} onClose={() => setShowAuth(false)} />}

      <h2 className="titleHead">
        {category === "movie" ? "🎥 Movies" : "📺 Series"}
      </h2>

      <form className="container mb-4" onSubmit={searchMovies}>
        <input
          type="text"
          placeholder="Search..."
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
        />
        <button className="btn btn-primary">Search</button>
      </form>

      {/* Reproductor */}
      <main>
        {movie ? (
          <div className='viewtrailer'
          style={{ backgroundImage: `url("${IMAGE_PATH}${movie.backdrop_path}")` }}>
            {playing ? (
              <>
                <YouTube videoId={trailer?.key}
                  className='reproductor container'
                  opts={{
                    width:"100%",
                    height:"100%",
                    playerVars: { autoplay: 1, controls: 1 },
                  }}
                />
                <button onClick={() => setPlaying(false)} className='boton'>
                  Close
                </button>
              </>
            ) : (
              <div className='container'>
                {trailer ? (
                  <button className='boton' onClick={()=> setPlaying(true)} type="button">
                    Play Trailer
                  </button>
                ) : "Sorry, no trailer available"}
                <h1 className='text-white'>{movie.title || movie.name}</h1>
                <p className='text-white'>{movie.overview}</p>
              </div>
            )}
          </div>
        ) : null}
      </main>

      {/* Lista de películas o series */}
      <div className='container mt-3'>
        <div className='row'>
          {movies.map((movie)=>(
            <div key={movie.id} className='col-md-4 mb-3' onClick={()=> selectMovie(movie)}>
              <img src={`${URL_IMAGE + movie.poster_path}`} alt="" height={400} width="100%" />
              <h4 className='text-center'>{movie.title || movie.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App