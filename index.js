const express = require('express');
const app = express();
const path = require('path');
const sqlite3 = require('sqlite3');
let sql;


let db  = new sqlite3.Database('clinic.db', sqlite3.OPEN_READWRITE, (err) => {
  if (err) {
    console.log("Error Occurred - " + err.message);
  } else {
    console.log("DataBase Connected");
  }
});
app.use(express.static(path.join(__dirname, 'public')));

app.listen(4000 , ()=>{
    console.log("Server started");
})