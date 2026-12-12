const mongoose = require("mongoose") //3:16:34


const postSchema = new mongoose.Schema({
    image: String,
    caption: String,
})

const postModel = mongoose.model("post", postSchema)

module.exports =postModel