const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Video = require("./models/Video");

const app = express();

app.use(cors());
app.use(express.json());

/* MongoDB Connection */

mongoose
  .connect("mongodb://127.0.0.1:27017/youtubeClone")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* Home Route */

app.get("/", (req, res) => {
  res.send("Backend Running");
});

/* Videos API */

app.get("/videos", async (req, res) => {

  const videos = [
    {
      title: "React JS Full Course",
      channel: "Programming With Mosh",
      views: "2M views • 1 year ago",
      image:
        "https://i.ytimg.com/vi/Ke90Tje7VS0/maxresdefault.jpg",
    },

    {
      title: "JavaScript Tutorial",
      channel: "CodeWithHarry",
      views: "1.5M views • 8 months ago",
      image:
        "https://i.ytimg.com/vi/jS4aFq5-91M/maxresdefault.jpg",
    },

    {
      title: "Node JS Crash Course",
      channel: "Traversy Media",
      views: "900K views • 6 months ago",
      image:
        "https://i.ytimg.com/vi/fBNz5xF-Kx4/maxresdefault.jpg",
    },

    {
      title: "MongoDB Tutorial",
      channel: "FreeCodeCamp",
      views: "780K views • 1 year ago",
      image:
        "https://i.ytimg.com/vi/ofme2o29ngU/maxresdefault.jpg",
    },
  ];

  res.json(videos);

});

/* Shorts API */

app.get("/shorts", async (req, res) => {

  const shorts = [
    {
      title: "React in 30 Seconds",
      views: "3.2M views",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=600&auto=format&fit=crop",
    },

    {
      title: "JavaScript Tips",
      views: "1.1M views",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop",
    },

    {
      title: "Frontend Roadmap",
      views: "4.6M views",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop",
    },
  ];

  res.json(shorts);

});

/* Search API */

app.get("/search", async (req, res) => {

  const keyword = req.query.q;

  const videos = await Video.find({
    title: { $regex: keyword, $options: "i" },
  });

  res.json(videos);

});

/* Start Server */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});