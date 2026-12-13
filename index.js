const express = require('express');
const app = express()
const port = 3000
const database = require('better-sqlite3')
const db = new database('clinic.db', {
    readonly: false,
    fileMustExist: true,
    timeout: 5000,
    verbose: console.log
});

app.get('/', (req, res) => {
    res.send('Hello World!')
});

app.use(express.static('public'));

app.get('/api/doctors', (req, res) => { //setting up route with doctors in sqlite
    try {
        const doctorresponse = db.prepare('SELECT * FROM doctors').all();
        res.json(doctorresponse);

    }

    catch(error) {
        res.status(500).json({ error : error.message });
    }
});

app.get('/api/doctor_schedule', (req, res) => {
    try {
        const scheduleres = db.prepare('SELECT DoctorID, Work_days, Start_time, End_time FROM doctor_schedule').all()
        res.json(scheduleres)
    }

    catch(error) {
        res.status(500).json({ error : error.message });
    }

});

app.get('/api/appointments', (req, res) => {
    try {
        const appointmentres = db.prepare(`SELECT DoctorID, Appointment_date, Time_slot,Status FROM appointments WHERE Status = 'Scheduled'`).all()
        res.json(appointmentres)
    }

    catch(error) {
        res.status(500).json({ error : error.message });
    }

});



app.listen(port, () => {
    console.log(`Example app listening at port ${port}`)
})