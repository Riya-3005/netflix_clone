import React, { useEffect, useState } from "react";
import "./Home/home.scss";
import axios from "axios";
import { Link } from "react-router-dom";
import { BiPlay } from "react-icons/bi";
import { AiOutlinePlus } from "react-icons/ai";

const apikey = "145f2ba716f7b05f1570ca43de3115d5";
const url = "https://api.themoviedb.org/3";
const imgUrl = "https://image.tmdb.org/t/p/original";

const Card = ({ img }) => (
  <div className="card">
    <img src={img} alt="poster" />
  </div>
);

const Row = ({ title, arr = [] }) => (
  <div className="row">
    <h2>{title}</h2>
    <div className="row__posters">
      {arr.map((item, index) => (
        <Card key={index} img={`${imgUrl}${item.poster_path}`} />
      ))}
    </div>
  </div>
);

const Home = () => {
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [genre, setGenre] = useState([]);

  useEffect(() => {
    const fetchData = async (type, setter) => {
      try {
        const {
          data: { results },
        } = await axios.get(`${url}/movie/${type}?api_key=${apikey}`);
        setter(results);
      } catch (error) {
        console.error(`Failed to fetch ${type}`, error);
      }
    };

    fetchData("upcoming", setUpcomingMovies);
    fetchData("now_playing", setNowPlayingMovies);
    fetchData("popular", setPopularMovies);
    fetchData("top_rated", setTopRatedMovies);

    const fetchGenres = async () => {
      const {
        data: { genres },
      } = await axios.get(`${url}/genre/movie/list?api_key=${apikey}`);
      setGenre(genres);
    };

    fetchGenres();
  }, []);

  return (
    <section className="home">
      <div
        className="banner"
        style={{
          backgroundImage: popularMovies[0]
            ? `url(${imgUrl}${popularMovies[0].backdrop_path})`
            : "rgb(16,16,16)",
        }}
      >
        <div className="banner__content">
          {popularMovies[0] && <h1>{popularMovies[0].original_title}</h1>}
          {popularMovies[0] && <p>{popularMovies[0].overview}</p>}
          <div className="banner__buttons">
            <button><BiPlay /> Play</button>
            <button>My List <AiOutlinePlus /></button>
          </div>
        </div>
      </div>

      <Row title="Upcoming Movies" arr={upcomingMovies} />
      <Row title="Now Playing" arr={nowPlayingMovies} />
      <Row title="Popular" arr={popularMovies} />
      <Row title="Top Rated" arr={topRatedMovies} />

      <div className="genre__box">
        {genre.map((item) => (
          <Link key={item.id} to={`/genre/${item.id}`}>
            {item.name}
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Home;
