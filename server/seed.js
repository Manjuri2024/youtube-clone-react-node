const mongoose = require("mongoose");
const Video = require("./models/Video");

mongoose.connect("mongodb://127.0.0.1:27017/youtube");

const videos = [
  {
    title: "React JS Tutorial",
    thumbnail:
      "https://i.ytimg.com/vi/bMknfKXIFA8/hqdefault.jpg",
    channel: "Codevolution",
    views: "1M views",
    timestamp: "2 days ago",
  },
  {
    title: "Node JS Full Course",
    thumbnail:
      "https://i.ytimg.com/vi/Oe421EPjeBE/hqdefault.jpg",
    channel: "freeCodeCamp",
    views: "500K views",
    timestamp: "1 week ago",
  },
  {
    title: "MongoDB Tutorial",
    thumbnail:
      "https://i.ytimg.com/vi/c2M-rlkkT5o/hqdefault.jpg",
    channel: "Programming with Mosh",
    views: "700K views",
    timestamp: "3 weeks ago",
  },
];

Video.insertMany(videos)
  .then(() => {
    console.log("Videos Added");
    mongoose.connection.close();
  })
  .catch((err) => console.log(err));