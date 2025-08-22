import React from 'react';
import logo from "../../logo.png";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa"; 
import {ImSearch} from "react-icons/im";

const Header = () => {
  //Changes 
  return (
    <nav className="header">
      <img src={logo} alt="logo" />
      <div>
        <Link to="/tvshows">Tv shows</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/latest">Latest</Link>
        <Link to="/mylist">My List</Link>
        <FaSearch style={{ marginLeft: "10px", cursor: "pointer" }} /> 
      </div>

      <ImSearch />
    </nav>
  );
};

export default Header;
