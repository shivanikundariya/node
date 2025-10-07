const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://shivanikundariya_db_user:Shivani@shivani.warhtbc.mongodb.net/?retryWrites=true&w=majority&appName=shivani", {
  
});

const studentSchema=new mongoose.Schema({
    name:String,
    department:String,
    StartYear:Number,
    endYear:Number,
    enrollment: Number,
    address:String,
});

const Student =mongoose.model("Student",studentSchema);

const student = new Student({
    name:"raj",
    department:"computer",
    StartYear:2024,
    endYear:2026,
    enrollment:1121547152,
    address:'atmiya',
});

student
  .save()
  .then(() => {
    console.log("Student saved successfully");
  })
  .catch((error) => {
    console.error("Error saving Student", error);
  });
