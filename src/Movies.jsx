import { useEffect, useState } from "react";
import Home from "./Pages/Home";
import MovieList from "./Pages/MovieList";
import { Link } from "react-router-dom";
import Nav from "./components/Nav";

const Movies = ({ movies, setMovies }) => {
  function filterMovies(event) {
    const filter = event.target.value;
    const sortedMovies = [...movies];

    if (filter === "LOW_TO_HIGH") {
      sortedMovies.sort((a, b) => Number(a.Year) - Number(b.Year));
    } else if (filter === "HIGH_TO_LOW") {
      sortedMovies.sort((a, b) => Number(b.Year) - Number(a.Year));
    }
     else if (filter === "A_TO_Z") {
      sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (filter === "Z_TO_A") {
      sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
    }

    setMovies(sortedMovies);
  }

  const sortMovies = () => {
    const sortedMovies = [...movies];

    if (sort === "A_TO_Z") {
      sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sort === "Z_TO_A") {
      sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
    }

    setMovies(sortedMovies);
  };

  return (
    <>
      <nav>
        <div className="nav__container">
          <ul className="nav__links">
            <li>
              <a href="#" className="nav__link">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="nav__link">
                Contact
              </a>
            </li>
            <li>
              <a href="#" className="nav__link">
                Movies
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <main id="movies__main">
        <section>
          <div className="container">
            <div className="row">
              <div className="movies__header">
                <h2 className="section__title movies__header--title">
                  All <span className="purple">Movies</span>
                </h2>
                <select id="filter" onChange={filterMovies}>
                  <option value="SORT">Sort</option>
                  <option value="LOW_TO_HIGH">Year, Low to High</option>
                  <option value="HIGH_TO_LOW">Year, High to Low</option>
                  <option value="A_TO_Z">Title, A to Z</option>
                  <option value="Z_TO_A">Title, Z to A</option>
                </select>
                <h3 className="Featured Movies">
                  Featured <span className="red">Movies</span>
                </h3>
              </div>
              <div className="movies">
                {movies.map((movie) => (
                  <Link
                    to={`/movie-details/${movie.imdbID}`}
                    className="movie"
                    key={movie.imdbID}
                  >
                    <figure className="movie__img--wrapper">
                      <img
                        className="movie__img"
                        src={movie.Poster}
                        alt={movie.Title}
                      />
                    </figure>
                    <div className="movie__info">
                      <div className="movie__description">
                        <h1>{movie.Title}</h1>
                        <p>{movie.Year}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Movies;
