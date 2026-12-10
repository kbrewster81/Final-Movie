import { useState, useEffect } from "react";
import Nav from "./Nav";
import Movies from "../Movies";
import terminator1 from "../assets/The Terminator.jpg";
import terminator2 from "../assets/Terminator-2.jpg";
import terminator3 from "../assets/Terminator-3.jpg";
import terminator4 from "../assets/Terminator-Salvation.jpg";
import terminator5 from "../assets/Terminator-Genisys.jpg";
import terminator6 from "../assets/Terminator Dark Fate.jpg";

function Layout() {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    getMovies().then((data) => {
      console.log(data);
      setMovies(data);
    });
  }, []);

  function getMovies() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            imdbID: "tt0088247",
            Title: "The Terminator",
            Poster: terminator1,
            Year: 1984,
          },
          {
            imdbID: "tt0103064",
            Title: "Terminator 2: Judgment Day",
            Poster: terminator2,
            Year: 1991,
          },
          {
            imdbID: "tt0181852",
            Title: "Terminator 3: Rise of the Machines",
            Poster: terminator3,
            Year: 2003,
          },
          {
            imdbID: "tt0438488",
            Title: "Terminator Salvation",
            Poster: terminator4,
            Year: 2009,
          },
          {
            imdbID: "tt1340138",
            Title: "Terminator Genisys",
            Poster: terminator5,
            Year: 2015,
          },
          {
            imdbID: "tt6450804",
            Title: "Terminator: Dark Fate",
            Poster: terminator6,
            Year: 2019,
          },
        ]);
      });
    });
  }

  return (
    <>
      <Nav setMovies={setMovies} />
      <Movies movies={movies} setMovies={setMovies} />
    </>
  );
}

export default Layout;
