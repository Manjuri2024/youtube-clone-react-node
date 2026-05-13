const mongoose = require("mongoose");
const Video = require("./models/Video");

mongoose.connect("YOUR_MONGODB_URL");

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

  {
    title: "React JS Tutorial",
    thumbnail: "https://i.ytimg.com/vi/bMknfKXIFA8/hqdefault.jpg",
    channel: "Codevolution",
    views: "1M views",
    timestamp: "2 days ago",
  },

  {
    title: "Node JS Full Course",
    thumbnail: "https://i.ytimg.com/vi/Oe421EPjeBE/hqdefault.jpg",
    channel: "freeCodeCamp",
    views: "500K views",
    timestamp: "1 week ago",
  },

  {
    title: "MongoDB Tutorial",
    thumbnail: "https://i.ytimg.com/vi/c2M-rlkkT5o/hqdefault.jpg",
    channel: "Programming with Mosh",
    views: "700K views",
    timestamp: "3 weeks ago",
  },

  {
    title: "JavaScript Full Course",
    thumbnail: "https://i.ytimg.com/vi/PkZNo7MFNFg/hqdefault.jpg",
    channel: "freeCodeCamp",
    views: "2M views",
    timestamp: "5 days ago",
  },

  {
    title: "HTML & CSS Crash Course",
    thumbnail: "https://i.ytimg.com/vi/mU6anWqZJcc/hqdefault.jpg",
    channel: "Traversy Media",
    views: "900K views",
    timestamp: "1 month ago",
  },

  {
    title: "React Projects Tutorial",
    thumbnail: "https://i.ytimg.com/vi/a_7Z7C_JCyo/hqdefault.jpg",
    channel: "JavaScript Mastery",
    views: "800K views",
    timestamp: "6 days ago",
  },

  {
    title: "Build YouTube Clone",
    thumbnail: "https://i.ytimg.com/vi/FHTbsZEJspU/hqdefault.jpg",
    channel: "Clever Programmer",
    views: "600K views",
    timestamp: "2 weeks ago",
  },

  {
    title: "Learn Express JS",
    thumbnail: "https://i.ytimg.com/vi/L72fhGm1tfE/hqdefault.jpg",
    channel: "Web Dev Simplified",
    views: "300K views",
    timestamp: "4 days ago",
  },
];
Video.deleteMany({})
  .then(() => {
    return Video.insertMany(videos);
  })

Video.insertMany(videos)
  .then(() => {
    console.log("Videos Added");
    mongoose.connection.close();
  })
  .catch((err) => console.log(err));