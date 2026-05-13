import React, { useState } from "react";
import './App.css';
import Header from "./header";
import Sidebar from "./sidebar";
import RecommendedVideos from "./RecommendedVideos";

function App() {

  const [showSidebar, setShowSidebar] = useState(true);

  return (
    <div className="app">
      {/* Header */}
      <Header toggleSidebar={() => setShowSidebar(!showSidebar)} />

      {/* Main Body */}
      <div className="app__page">

        {/* Sidebar */}
        {showSidebar && <Sidebar />}

        {/* Videos Section */}
        <RecommendedVideos />

      </div>
    </div>
  );
}

export default App;
