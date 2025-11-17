import { useState, useEffect } from "react";
import axios from "axios";
import styles from "@/components/HomeContent/HomeContent.module.css";
import Loading from "../Loading";

const HomeContent = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get("http://localhost:4000/movies");
        setMovies(response.data.movies);
      } catch (error) {
        console.error(error);
      } finally {
        setTimeout(() => setLoading(false), 3000);
      }
    };
    fetchMovies();
  }, [movies]);

  const openEditModal = (movie) => {
    setSelectedMovie(movie);
  };

  const closeEditModal = () => {
    setSelectedMovie(null);
  };

  return (
    <>
      <div className={styles.homeContent}>
        <div className={styles.listMoviesCard}>
          <div className={styles.title}>
            <h2>Lista de filmes</h2>
          </div>

          {loading ? (
            <Loading loading={loading} />
          ) : (
            <div className={styles.movies} id={styles.movies}>
              {movies.map((movie) => (
                <ul key={movie._id} className={styles.listMovies}>
                  <div className={styles.movieImg}>
                    <img
                      src="images/post1.jpg"
                      alt="Filme em estoque"
                    />
                  </div>

                  <div className={styles.movieInfo}>
                    <h3>{movie.title}</h3>
                    <li>Plataforma: {movie.descriptions.platform}</li>
                    <li>Gênero: {movie.descriptions.genre}</li>
                    <li>Classificação: {movie.descriptions.rating}</li>
                    <li>Ano: {movie.year}</li>
                  </div>
                </ul>
              ))}
            </div>
          )}
        </div>

       
        {selectedMovie && (
          <EditContent movie={selectedMovie} closeEditModal={closeEditModal} />
        )}
      </div>
    </>
  );
};

export default HomeContent;
