const mongoose = require("mongoose");

const videoSchema = mongoose.Schema({
  title: String,
  channel: String,
  views: String,
  image: String,
});

module.exports = mongoose.model("Video", videoSchema);