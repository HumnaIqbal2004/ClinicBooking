const doctorSelect = document.getElementById('doctors');
const chosenDoc = document.getElementById('chosendoc');

const selecteddate = document.getElementById('selecteddate');
const chosendate = document.getElementById('chosendate');

const fullname = document.getElementById('fullname');
const chosenname = document.getElementById('chosenname');

const chosentime = document.getElementById('chosentime');
const timeGrid = document.getElementById('time-slots-grid');

let allSchedules = [];

let bookedSlots = [];

fetch('/api/booked-slots')
    .then(res => res.json())
    .then(slots => {
        bookedSlots = slots;
    });



fetch('/api/doctors')
    .then(res => res.json())
    .then(doctors => {
        doctors.forEach (doc => {
            const option = document.createElement('option');
            option.value = doc.DoctorID;
            option.textContent = doc.Name;
            doctorSelect.appendChild(option);
        });
    });

fetch('/api/doctor_schedule')
    .then(res => res.json())
    .then(schedules => {
        allSchedules = schedules
    });

function toMinutes(timeStr) {
    const [hours, mins] = timeStr.split(':').map(Number);
    return hours * 60 + mins;
}

function toTimeString(totalMins) {
    const hours = String(Math.floor(totalMins / 60)).padStart(2, '0');
    const mins = String(totalMins % 60).padStart(2, '0');
    return `${hours}:${mins}`;
}

function updateTimeSlots() {
    timeGrid.innerHTML = '';

    const doctorID = Number(doctorSelect.value);
    const dateValue = selecteddate.value;

    if (!doctorID || !dateValue) {
        timeGrid.innerHTML = `<p>Please chose both a doctor and a date.</p>`;
        return;
    }

    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayName = days[new Date(dateValue + 'T00:00:00').getDay()];

    const schedule = allSchedules.find(
        s => s.DoctorID === doctorID && s.Work_days === dayName
    );

    if (!schedule) {
        timeGrid.innerHTML = `<p>This doctor is not available on ${dayName}.</p>`;
        return;
    }

    const start = toMinutes(schedule.Start_time);
    const end = toMinutes(schedule.End_time);

    for (let mins = start; mins < end; mins += 30) {
        const timeText = toTimeString(mins);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'time-slot';
        btn.textContent = timeText;

        const isBooked = bookedSlots.some(
            slots =>
                slots.DoctorID === doctorID &&
            slots.Appointment_date === dateValue &&
            slots.Time_slot === timeText
        );

        if (isBooked) {
            btn.disabled = true;
        } else {

            btn.addEventListener('click', function () {
            
            document.querySelectorAll('.time-slot').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            chosentime.textContent = `Time: ${timeText}`;
        });
    }


        

        timeGrid.appendChild(btn);

        


    }
}

doctorSelect.addEventListener('change', function() {
    const selectedText = doctorSelect.options[doctorSelect.selectedIndex].textContent;
    chosenDoc.textContent = `Doctor: ${selectedText}`;
    updateTimeSlots();
});

selecteddate.addEventListener('change', function() {
    chosendate.textContent = `Date: ${selecteddate.value}`
    updateTimeSlots();
});

fullname.addEventListener('input', function() {
    chosenname.textContent = `Patient Name: ${fullname.value}`
})




