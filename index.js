//express server setup, SQLite(better-sqlite3) for connection with clinic.db

const express = require('express');
const app = express()
const port = 3000
const database = require('better-sqlite3')

app.use(express.json())
const db = new database('clinic.db', {
    readonly: false,
    fileMustExist: true,
    timeout: 5000,
    verbose: console.log
});

app.get('/', (req, res) => {
    res.redirect('/main.html');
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

app.get('/api/doctor_schedule', (req, res) => { //route with doctor_schedule
    try {
        const scheduleres = db.prepare('SELECT DoctorID, Work_days, Start_time, End_time FROM doctor_schedule').all()
        res.json(scheduleres)
    }

    catch(error) {
        res.status(500).json({ error : error.message });
    }

});

app.get('/api/appointments', (req, res) => { //route with appointments
    try {
        const appointmentres = db.prepare(`SELECT DoctorID, Appointment_date, Time_slot,Status FROM appointments WHERE Status != 'Cancelled'`).all()
        res.json(appointmentres)
    }

    catch(error) {
        res.status(500).json({ error : error.message });
    }

});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    try {

    const employee = db.prepare(
        'SELECT * FROM employees WHERE Employee_email = ? AND Employee_password = ?'
    ).get(email, password);

    if (employee) {
        res.json({ message: 'Logged in!' });
    } else {
        res.status(401).json({ message: 'Invalid login' });
    }

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Login failed' });
    }
});

//Join b/w doctors and appointments so that the staff dashboard can display doctor name
app.get('/api/doctors-with-appointment', (req, res) => {
    
    try {
    const sql = `SELECT a.AppointmentID, d.Name, a.Appointment_date, a.Time_slot, a.Patient_name, a.Status
FROM doctors as d INNER JOIN 
appointments as a ON
d.DoctorID = a.DoctorID
ORDER BY a.Appointment_date, a.Time_slot;`;

    const rows = db.prepare(sql).all(); //compiles the SQL
    res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Could not load appointments' });
    }
    
    
});

function getTodayDateString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

app.post('/api/appointments-send', (req, res) => {
    const {DoctorID, Patient_name, Patient_phoneno, Patient_email, Appointment_date, Time_slot, Visit_reason} = req.body;

    if (!Patient_name || !DoctorID || !Patient_phoneno || !Patient_email || !Appointment_date || !Time_slot || !Visit_reason) {
        return res.status(400).json({ error: 'All fields are required :(' })
    }

    if (Appointment_date < getTodayDateString()) {
        return res.status(400).json({ error: 'Cannot book a date in the past' });
    }

    try {
        //making sure appointment doesn't collide with an already existing appointment
        const clash = db.prepare(`
            SELECT 1 FROM appointments
            WHERE DoctorID = ? AND Appointment_date = ? AND Time_slot = ?
            AND Status != 'Cancelled'
        `).get(DoctorID, Appointment_date, Time_slot);
        
        if (clash) {
            return res.status(409).json({ error: 'That slot is already booked' });
        }

        const stmt = db.prepare(`
            INSERT INTO appointments (DoctorID, Patient_name, Patient_phoneno, Patient_email, Appointment_date, Time_slot, Visit_reason) VALUES
            (?, ?, ?, ?, ?, ?, ?)
            `);

        const result = stmt.run(DoctorID, Patient_name, Patient_phoneno, Patient_email, Appointment_date, Time_slot, Visit_reason);

        res.status(201).json({ id: result.lastInsertRowid });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Could not save appointment' });
    }
});

app.put('/api/appointments/:id', (req, res) => {
    console.log(req.body);
    const id = req.params.id;
    const { Patient_name, Appointment_date, Time_slot, Status } = req.body


    const allowStatuses = ['Scheduled', 'Complete', 'Cancelled'];
    if (!Patient_name || !Appointment_date || !Time_slot || !allowStatuses.includes(Status)) {
        return res.status(400).json({ error: 'Invalid or missing fields' });
    }

    try { 
        const existing = db.prepare('SELECT DoctorID FROM appointments WHERE AppointmentID = ?').get(id);
        if (!existing) return res.status(404).json({ error: 'Appointment not found' });

        const clash = db.prepare(  `
            SELECT 1 FROM appointments
            WHERE DoctorID = ? AND Appointment_date = ? AND Time_slot = ? 
            AND Status != 'Cancelled' AND AppointmentID != ?`).get(existing.DoctorID, Appointment_date, Time_slot, id);

        if (clash) return res.status(409).json({ error: 'That slot is already booked' });

        db.prepare(`
            UPDATE appointments
            SET Patient_name = ?, Appointment_date = ?, Time_slot = ?, Status = ?
            WHERE AppointmentID = ?
        `).run(Patient_name, Appointment_date, Time_slot, Status, id);

        res.json({ success: true });
        } 
    
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Could not update appointment' });
        
    }
});


app.listen(port, () => {
    console.log(`Example app listening at port ${port}`)
});