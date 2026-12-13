
async function loadDoctors() {

    try {
    
    const doctorres = await fetch('/api/doctors');
    const doctorresults = await doctorres.json();

    const docselect = document.getElementById('doctors')

    doctorresults.forEach(doctorresult => { 
        option = document.createElement('option')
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
const doctorselected = document.getElementById('doctors')

function weekday(element) {
    days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

    let converted_date = new Date(element + 'T00:00:00')

    almostconverted = converted_date.getDay()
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
        hour = Math.floor(i / 60)
        min = i % 60
        
        min = String(min).padStart(2, '0')
        hour = String(hour).padStart(2, '0')

        let clock = hour + ":" + min
        slot.push(clock)

    
    }

    return slot
    
    
} //function splits time first part -> hours, second part -> mins. hours converted to mins + mins.
//loop prints out the numbers back to hh:mm format every 30 mins that pass

async function loaddocinfo() {
const doctorschedules = await fetch('/api/doctor_schedule')
doctorscheduleresults = await doctorschedules.json()



function loadtimeslots() {
    if (dateselected.value !== "" && doctorselected.value !== "" && doctorselected.value !== "default")
    {
        const doctorschd = doctorscheduleresults.find(row => (row.DoctorID == doctorselected.value && row.Work_days == weekday(dateselected.value)))
        if (doctorschd) {
            console.log("Doctor works on this day")
            const slots = toMinutes(doctorschd.Start_time, doctorschd.End_time)

            for (const slot of slots) {
                grid = document.getElementById('time-slots-grid')
                const myButton = document.createElement('button')
                
                document.getElementById('instructions').textContent= ""
                myButton.textContent = slot;
                myButton.classList.add('time-slot');
                grid.appendChild(myButton);
                ;
            }
        }

        else {
            grid.textContent = ""
            console.log("Doctor doesn't work today!")
        }
    } //using find we can match doctorID and workday if both doc and id chose is found we print that the doc works if not doc doesnt work

}

dateselected.addEventListener('change', loadtimeslots)
doctorselected.addEventListener('change', loadtimeslots)
}

loaddocinfo()

clock = "09:30"
clock1 = "12:30"

console.log(toMinutes(clock, clock1));
