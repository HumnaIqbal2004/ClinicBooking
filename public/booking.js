
async function loadDoctors() {

    try {
    
    const doctorres = await fetch('/api/doctors');
    const doctorresults = await doctorres.json();

    const docselect = document.getElementById('doctors')

    doctorresults.forEach(doctorresult => { 
        const option = document.createElement('option');
        
        option.value = `${doctorresult.DoctorID}`
        option.textContent = `${doctorresult.Name}`
        docselect.appendChild(option);

        
    });
}
catch (error) {
    console.error('Error loading Doctors', error);
}
}

loadDoctors()


const dateselected = document.getElementById('selecteddate')
//Build today's local date as YYYY-MM-DD
function getTodayDateString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
// Disable past dates in the date picker calendar
dateselected.min = getTodayDateString();

const doctorselected = document.getElementById('doctors')

//Concerting a YYYY-MM-DD date string to a weekday name matching doctor_schedule table
function weekday(element) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

    let converted_date = new Date(element + 'T00:00:00')
    //appended T00:00:00 so JS parses in local time

    const almostconverted = converted_date.getDay()
    const weekdaycnvrt = days[almostconverted]
    return weekdaycnvrt
    
} //function to convert date to a day of the week 

function toMinutes(Start_time, End_time) {
    const Start_timePart = Start_time.split(":")
    const End_timePart = End_time.split(":")
    
    let strt_hours = Number(Start_timePart[0])
    let strt_mins = Number(Start_timePart[1])

    let end_hours = Number(End_timePart[0])
    let end_mins = Number(End_timePart[1])


    let Start_time_added = (strt_hours * 60) + strt_mins
    let End_time_added = (end_hours * 60) + end_mins
    const slot = [ ]
    for (let i = Start_time_added ; i < End_time_added ; i = i + 30) {
        let hour = Math.floor(i / 60)
        let min = i % 60
        
        min = String(min).padStart(2, '0')
        hour = String(hour).padStart(2, '0')

        let clock = hour + ":" + min
        slot.push(clock)

    
    }

    return slot
    
    
}

//function splits time first part -> hours, second part -> mins. hours converted to mins + mins.
//loop prints out the numbers back to hh:mm format every 30 mins that pass

async function loaddocinfo() {
const doctorschedules = await fetch('/api/doctor_schedule')
doctorscheduleresults = await doctorschedules.json()

const bookedappointment = await fetch('/api/appointments')
bookedappointmentresults = await bookedappointment.json()



function loadtimeslots() {
    if (dateselected.value !== "" && doctorselected.value !== "" && doctorselected.value !== "default")
    {   

        if (dateselected.value < getTodayDateString()) {
            grid.textContent = "";
            instructions.textContent = "Please choose today or a future date.";
            return;
        }

        const doctorschd = doctorscheduleresults.find(row => (row.DoctorID == doctorselected.value && row.Work_days == weekday(dateselected.value)))
        const grid = document.getElementById('time-slots-grid')
        const instructions = document.getElementById('instructions')
        if (doctorschd) {
            console.log("Doctor works on this day")
            const slots = toMinutes(doctorschd.Start_time, doctorschd.End_time)
            grid.textContent = ""
            instructions.textContent = ""

            

            for (const slot of slots) {
                const bookedappts = bookedappointmentresults.find(row => (row.Time_slot == slot && row.DoctorID == doctorselected.value && row.Appointment_date == dateselected.value))

                if(bookedappts) {
                    
                    const myButton = document.createElement('button')
                
                    
                    myButton.textContent = slot;
                    myButton.classList.add('time-slot');
                    myButton.disabled = true;
                    grid.appendChild(myButton);
                }
                
                else {
                
                const myButton = document.createElement('button')
                
                instructions.textContent = ""
                myButton.textContent = slot;
                myButton.classList.add('time-slot');
                grid.appendChild(myButton);
                
                document.getElementById('chosentime').textContent = `Time:`
                myButton.addEventListener('click', () => {
                    for (const mybtn of grid.querySelectorAll('.time-slot'))
                        mybtn.classList.remove('selected')
                    myButton.classList.add('selected')
                    document.getElementById('chosentime').textContent = `Time: ${myButton.textContent}`
                    }) //for loop to add the selected class to buttons that have been clicked on. also used this loop to update booking details
                }//array creates time slots every 30 mins, create a button with text as the time slot
            }
        }

        else {
            grid.textContent = ""
            console.log("Doctor doesn't work today!")
            document.getElementById('instructions').textContent = `This Doctor doesn't work today!`
        }
    } //using find we can match doctorID and workday if both doc and id chose is found we print that the doc works if not doc doesnt work

}

dateselected.addEventListener('change', loadtimeslots)
dateselected.addEventListener('change', () => document.getElementById('chosendate').textContent = `Date: ${dateselected.value}`)
doctorselected.addEventListener('change', loadtimeslots) 
doctorselected.addEventListener('change', () => document.getElementById('chosendoc').textContent = `Doctor: ${doctorselected.selectedOptions[0].textContent}`)
document.getElementById('fullname').addEventListener('input', () => document.getElementById('chosenname').textContent = `Patient Name: ${fullname.value}`);

const confirmBtn = document.getElementById('confirm-btn');
confirmBtn.addEventListener('click', async () => {
    const grid = document.getElementById('time-slots-grid');
    const selectedBtn = grid.querySelector('.time-slot.selected');
    const name = document.getElementById('fullname').value.trim();
    const phoneno = document.getElementById('phonenum').value.trim();
    const email = document.getElementById('email').value.trim();
    const reason = document.getElementById('reason').value;

    if (dateselected.value < getTodayDateString()) {
        alert('Cannot book a date in the past');
        return;
    }

    if (!name || !phoneno || !email || !reason || !dateselected.value || !doctorselected.value || !selectedBtn) {
        alert('All details are required :)');
        return;
    }

    const data = {
        DoctorID: doctorselected.value,
        Patient_name: name,
        Patient_phoneno: phoneno,
        Patient_email: email,
        Appointment_date: dateselected.value,
        Time_slot: selectedBtn.textContent,
        Visit_reason: reason
    };

    confirmBtn.disabled = true;
    try {
        const response = await fetch('/api/appointments-send', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            document.getElementById('confirmed-doc').textContent = `Doctor: ${doctorselected.selectedOptions[0].textContent}`;
            document.getElementById('confirmed-date').textContent = `Date: ${data.Appointment_date}`;
            document.getElementById('confirmed-time').textContent = `Time: ${data.Time_slot}`;
            document.getElementById('confirmed-name').textContent = `Patient Name: ${data.Patient_name}`;

            document.querySelector('.booking-intro').hidden = true;
            document.querySelector('.booking-form').hidden = true;
            document.getElementById('booking-confirmed').hidden = false;
        } else {
            const err = await response.json();
            alert(err.error);
            confirmBtn.disabled = false;
        }
    } catch (err) {
        console.error(err);
        confirmBtn.disabled = false;
    }
});

    // Reload page to reset the form for another booking
    document.getElementById('book-another-btn').addEventListener('click', () => {
        window.location.reload();
    });





}

loaddocinfo()

