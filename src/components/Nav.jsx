import movieReel from "../assets/movie-reel.jpg";

function Nav({ setMovies }) {
  async function searchMovies() {
    const searchInput = document.querySelector(".input__search");
    const searchTerm = searchInput.value.trim();

    if (!searchTerm) return;

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${searchTerm}&apikey=cc724532`,
      );

      const data = await response.json();
      console.log(data.Search);
      setMovies(data.Search || []);
    } catch (error) {
      console.error("Error searching movies:", error);
    }
  }

  return (
    <header>
      <div>
        <img className="background-image" src={movieReel} alt="" />
      </div>
      <div className="header__container">
        <div className="header__description">
          <h1>The best movie library in America</h1>
          <p>Browse through our collection and discover new favorites.</p>
        </div>
        <div className="input__wrapper">
          <input
            className="input__search"
            type="text"
            placeholder="Search for a movie"
          />
          <button className="btn__search" onClick={searchMovies}>
            <i className="fas fa-search"></i>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Nav;
