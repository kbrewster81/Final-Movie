import { BrowserRouter, Route, Routes } from "react-router-dom";
import Movies from "./Movies";
import HomePage from "./Pages/HomePage.jsx";
import MovieDetail from "./components/ui/MovieDetail.jsx";
import Footer from "./components/ui/Footer.jsx";
import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movie-details/:id" element={<MovieDetail />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
