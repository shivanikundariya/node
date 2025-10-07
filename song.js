const { string } = require("joi");
const mongoose =require("mongoose");
mongoose.connect("mongodb+srv://shivanikundariya_db_user:Shivani@shivani.warhtbc.mongodb.net/?retryWrites=true&w=majority&appName=shivani", {
});

const songSchema =new mongoose.Schema({
    title:String,
    artist:String,
    category:String,
    album:String,
    url:String,
    photo:String,
    year:Number,
});

const Song = mongoose.model("Song",SongSchema);
console.log("Song model create successfully");

Song.find()
     .then((allSongs)=>{
         console.log("All song retrieved successfully",allSongs);
     })     
     .catch((error)=>{
         console.error("Error retrieving song",error);
     });

Song.find({category:"Bollywood"})   
    .then((allsongs)=>{
        console.log("All songs retrieved successfully",allSongs);
    })
    .catch((error)=>{
        console.error("Error retrieving song",error);
    });

    