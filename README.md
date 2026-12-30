![SQLite](https://img.shields.io/badge/Database-SQLite-blue?style=for-the-badge&logo=mysql&logoColor=white)
![HTML | CSS | JS](https://img.shields.io/badge/FrontEnd-%20HTML|CSS|JS-green?style=for-the-badge)
![NODE.JS | Express](https://img.shields.io/badge/BackEnd-Node.JS|Express-orange?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)

A full-stack clinic appointment scheduling web application

>🎓This project was created as part of the Project: Java and Web Development (DLBCSPJWD01) course at IU International University of Applied Sciences.

---
## **Technical Specification**

●Front-End: HTML5, CSS3 (Flexbox & Grid, responsive desktop/tablet/mobile), JavaScript (fetch() with async/await) <br>
●Back-End: Node.js + Express (express.static, express.json) <br>
●Database Management System: SQLite via better-sqlite3 <br>
●Database File: clinic.db <br>
●Local Server Port: 3000 (http://localhost:3000) <br>

---

## **📌 Project Overview**
The goal of this application was to replace manual phone scheduling and spreadsheets with a streamlined online booking workflow for patients and a centralized schedule dashboard for clinic staff.

**Patient Booking Workflow:** Patients browse doctors on the clinic homepage, select a doctor and date, view dynamically generated 30-minute open time slots without reloading the page, and submit their booking details to receive instant confirmation.<br>
**Staff Management Workflow:** Clinic staff sign in with employee credentials to view all appointments, filter schedules live by doctor, and edit appointment details or statuses (Scheduled, Complete, Cancelled).

---

## **📁 Files**
1) **index.js** <br>
Express server entry point. Configures JSON parsing and static file serving, connects to clinic.db via better-sqlite3, and implements all API routes and validation rules.

2) **clinic.db** <br>
Pre-populated SQLite database containing the doctors, doctor_schedule, employees, and appointments tables along with synthetic test records.

3) **package.json** <br>
Defines project metadata and Node.js dependencies (express, better-sqlite3).

4) **public/ (Front-End Pages & Scripts)** <br>
**● main.html / main.css** — Clinic homepage with clinic info, doctor cards, and navigation. <br>
**● booking.html / booking.css / booking.js** — Dynamic doctor lookup, 30-minute slot generator, validation, and booking confirmation view. <br>
**● staff-login.html / staff-login.css / staff-login.js** — Staff authentication form connected to POST /api/login. <br>
**● staff.html / staff.css / staff.js** — Staff schedule table with live doctor filtering and inline appointment editing (PUT /api/appointments/:id). <br>
**● shared-style.css** — Shared navigation, footer, and base styling. <br>

5) SQL files- sql commands in txt format (for referential purposes)

---

## **⚡ Installation Guide**
● Prerequisites: 
Node.js (LTS) — https://nodejs.org/ <br>
npm install (to install express and better-sqlite3) [note better-sqlite requires visual studio build tools]<br>
node index.js (to start the server) <br>
http://localhost:3000 (to open the app) <br>

● **Step 1:** Clone the repository
```bash
git clone https://github.com/HumnaIqbal2004/ClinicBooking.git
cd ClinicBooking
```

● **Step 2:** Install dependencies 

● **Step 3:** Start the Express Server

● **Step 4:** Open the application in the browser

**Step 5:** Test Cases
--
●**Test Case 1: View open and closed slots**
Select Doctor + Date
If Doctor is working that day 30-minute time slots should appear
Booked time slots will be grayed out

●**Test Case 2: Create Booking**
Select doctor, date, time slot, fill out all fields
If booking is successful confirmation should appear + chosen timeslot will be grayed out
If booking fails -> alert

●**Test Case 3:  Double Booking**
Two tabs select the same doctor, date and time slot and submit
Tab 1 succeeds -> Tab 2 is met with a (Slot is already booked error)

●**Test Case 4:** Staff Login Validation
Employees table contains a list of valid emails and password
For the sake of this test use: <br>
      **Email: doctor1@gmail.com and Password: doctor1password** <br>
The above combination should redirect to Staff dashboard
Otherwise, invalid login combination alert 

●**Test Case 5:** Live Doctor Filter
On staff.html select doctor through filter
Only the selected doctor’s appointment should appear

●**Test Case 6:** Appointment Management
Press edit on an appointment
Change status + press save the badge should change
If an appointment has been cancelled it will no longer appear grayed out in booking

●**Test Case 7:** Responsive Mobile View
Resize page using DevTools
Layout will stack cleanly
Text remains readable






