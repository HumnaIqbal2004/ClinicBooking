const express = require('express');
const app = express();
const path = require('path');
const sqlite3 = require('sqlite3');
let sql;
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));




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
});

app.get('/api/doctors', (req, res) => {
  db.all('SELECT * FROM doctors', (err, rows) => {
    if(err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows)
  })
});

app.get('/api/doctor_schedule', (req, res) => {
  db.all('SELECT * FROM doctor_schedule', (err, rows) => {
    if(err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows)
  })
});

app.get('/api/booked-slots', (req, res) => {
  db.all(
    "SELECT DoctorID, Appointment_date, Time_slot FROM appointments WHERE Status != 'Cancelled'",
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    }
  );
});