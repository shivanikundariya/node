//console.log("hello")


// const express = require('express');
// const app = express();


// app.get('/', (req, res) => {
//     res.send('welcom');
// });


// app.listen(3000, () => {
//     console.log('Server is running on http://localhost:3000');
// });

// const path=require("path");
// const moment = require('moment');
// const fs=require("fs");
// console.log(path.dirname(__filename));
// console.log(path.extname("myfile.txt"));

// console.log(moment().format("DD/MM/YYYY"))
// console.log(moment().format("dddd"));
// console.log(moment());

// fs.writeFile("text.txt", "hello", function(err) {
//     if (err) throw err;
//     console.log("File saved successfully");
// });


// fs.readFile("text.txt", "utf8", function(err, data) {
//     if (err) throw err;
//     console.log("File content:", data);
// });
const express = require("express")
const stuRoute = require("./Routes/stuRoute");
const app = express();
const PORT = 80;
app.use(express.json());


app.use("/stu",stuRoute);


app.listen(PORT, () =>{
    console.log(`server is running at http://localhost:${PORT}/`);
});


