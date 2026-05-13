import React, { useState } from "react";
import "./sidebar.css";

import HomeIcon from "@mui/icons-material/Home";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import SubscriptionsIcon from "@mui/icons-material/Subscriptions";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
import HistoryIcon from "@mui/icons-material/History";
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo";
import WatchLaterIcon from "@mui/icons-material/WatchLater";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import MovieIcon from "@mui/icons-material/Movie";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import SchoolIcon from "@mui/icons-material/School";


function Sidebar() {

  const [showMore, setShowMore] = useState(false);

  return (
    <div className="sidebar">

      <div className="sidebarRow selected">
        <HomeIcon />
        <h2>Home</h2>
      </div>

      <div className="sidebarRow">
        <WhatshotIcon />
        <h2>Trending</h2>
      </div>

      <div className="sidebarRow">
        <SubscriptionsIcon />
        <h2>Subscription</h2>
      </div>

      <hr />

      <div className="sidebarRow">
        <VideoLibraryIcon />
        <h2>Library</h2>
      </div>

      <div className="sidebarRow">
        <HistoryIcon />
        <h2>History</h2>
      </div>

      <div className="sidebarRow">
        <OndemandVideoIcon />
        <h2>Your videos</h2>
      </div>

      <div className="sidebarRow">
        <WatchLaterIcon />
        <h2>Watch Later</h2>
      </div>

      <div className="sidebarRow">
        <ThumbUpIcon />
        <h2>Liked videos</h2>
      </div>

      {/* Show More Button */}
      <div
        className="sidebarRow"
        onClick={() => setShowMore(!showMore)}
      >
        {showMore ? <ExpandLessIcon /> : <ExpandMoreIcon />}

        <h2>{showMore ? "Show less" : "Show more"}</h2>
      </div>

      {/* Hidden Section */}
      {showMore && (
        <>
          <hr />

          <div className="sidebarRow">
            <ShoppingBagIcon />
            <h2>Shopping</h2>
          </div>

          <div className="sidebarRow">
            <MusicNoteIcon />
            <h2>Music</h2>
          </div>

          <div className="sidebarRow">
            <MovieIcon />
            <h2>Films</h2>
          </div>

          <div className="sidebarRow">
            <SportsEsportsIcon />
            <h2>Gaming</h2>
          </div>

          <div className="sidebarRow">
            <NewspaperIcon />
            <h2>News</h2>
          </div>

          <div className="sidebarRow">
            <EmojiEventsIcon />
            <h2>Sports</h2>
          </div>

          <div className="sidebarRow">
            <SchoolIcon />
            <h2>Courses</h2>
          </div>
        </>
      )}
    </div>
  );
}

export default Sidebar;