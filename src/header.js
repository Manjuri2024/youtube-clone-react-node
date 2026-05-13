import React, { useState } from "react";
import "./header.css";

import MenuSharpIcon from "@mui/icons-material/MenuSharp";
import VideocamSharpIcon from "@mui/icons-material/VideocamSharp";
import AppsIcon from "@mui/icons-material/Apps";
import NotificationsNoneSharpIcon from "@mui/icons-material/NotificationsNoneSharp";
import SearchIcon from "@mui/icons-material/Search";

function Header({ toggleSidebar }) {

  const [search, setSearch] = useState("");

  const handleSearch = () => {

    window.location.href =
      `http://localhost:3000/search/${search}`;

  };

  return (
    <div className="header">

      {/* Left Section */}

      <div className="header__left">

        <MenuSharpIcon
          className="menuIcon"
          onClick={toggleSidebar}
        />

        <img
          className="header__logo"
          src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
          alt="youtube"
        />

      </div>

      {/* Middle Section */}

      <div className="header__middle">

        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={handleSearch}>

          <SearchIcon />

        </button>

      </div>

      {/* Right Section */}

      <div className="header__right">

        <VideocamSharpIcon className="material-icons" />

        <AppsIcon className="material-icons" />

        <NotificationsNoneSharpIcon className="material-icons" />

        <img
          className="header__avatar"
          src="https://lh3.googleusercontent.com/a/ACg8ocLAjV0Cgtn3ZbJMYRg6QD-vzjz5Zy22Oml-jX-NEkup_ffp7iNa-Q=s400-c"
          alt="profile"
        />

      </div>

    </div>
  );
}

export default Header;