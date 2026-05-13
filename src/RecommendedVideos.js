import React, { useEffect, useState } from "react";
import "./RecommendedVideos.css";
import axios from "axios";

function RecommendedVideos() {

  const [videos, setVideos] = useState([]);
  const [shorts, setShorts] = useState([]);

  // Fetch Videos
  useEffect(() => {

    axios
      .get("http://localhost:5000/videos")
      .then((res) => setVideos(res.data))
      .catch((err) => console.log(err));

  }, []);

  // Fetch Shorts
  useEffect(() => {

    axios
      .get("http://localhost:5000/shorts")
      .then((res) => setShorts(res.data))
      .catch((err) => console.log(err));

  }, []);

  return (
    <div className="recommendedVideos">

      <h2>Recommended</h2>

      <div className="recommendedVideos__videos">

        {videos.map((video, index) => (

          <div className="videoCard" key={index}>

            <img src={video.image} alt="video" />

            <div className="videoCard__info">

              <h4>{video.title}</h4>

              <p>{video.channel}</p>

              <p>{video.views}</p>

            </div>

          </div>

        ))}

      </div>

      {/* Shorts Section */}

      <div className="shortsSection">

        <h2>Shorts</h2>

        <div className="shortsContainer">

          {shorts.map((short, index) => (

            <div className="shortCard" key={index}>

              <img src={short.image} alt="shorts" />

              <div className="shortCard__info">

                <h4>{short.title}</h4>

                <p>{short.views}</p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default RecommendedVideos;