let appointment = []; 



function loadAppointments(rows) {
    const tbody = document.getElementById('appointment-body');
    tbody.innerHTML = '';

    rows.forEach(row => { //loops through every fetched row creates a table row
        const tr = document.createElement('tr');
        
        [row.Time_slot, row.Appointment_date, row.Patient_name , row.Name].forEach(value => {
            const td = document.createElement('td');
            td.textContent = value;
            tr.appendChild(td);
        });

        

        [row.Status].forEach(value => { //seperated the status as i added a if statement to add different classes
            const td = document.createElement('td');
            let span = document.createElement("span")
            span.textContent = value;
            td.appendChild(span)
            

            if (value == 'Scheduled') {
                
                span.className = 'badge scheduled'
                
                
            }

            else if (value == 'Cancelled') {
                
                span.className = 'badge cancelled'
                
            }

            else {
                span.className = 'badge completed'
            }
            
            tr.appendChild(td);

        });

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.dataset.id = row.AppointmentID; //hidden data
        editBtn.classList.add('edit-btn');

        const actionTd = document.createElement('td');
        actionTd.appendChild(editBtn);
        tr.appendChild(actionTd);

        /*Created a button with the text context edit, i added appointment id to each button,
        added a class to the btn(for styling), created a new table cell and appended the button to it
        then appended the cell to the end of the table row */

        tbody.appendChild(tr);

        
    });
}

function populateDoctorFilter(rows) {
    const select = document.getElementById('doctorFilter');
    const currentValue = select.value;

    const doctors = [...new Set(rows.map(row => row.Name))];
    select.innerHTML = '<option value="all">All Doctors</option>';

    doctors.forEach(name => {
        const option = document.createElement('option');
        option.value = name;
        option.textContent = name;
        select.appendChild(option);
    });
    // Keep the selected doctor after editing record reload
    if (doctors.includes(currentValue)) {
        select.value = currentValue;
}
}

function applyDoctorFilter() {
    const selected = document.getElementById('doctorFilter').value;
    const filtered = selected === 'all'
        ? appointment : appointment.filter(row => row.Name === selected);
    loadAppointments(filtered);
}


async function loadOrders() { 
    const appointmentresponse = await fetch('/api/doctors-with-appointment');
    const rows = await appointmentresponse.json();
    appointment = rows;
    populateDoctorFilter(rows);
    applyDoctorFilter();
   
   
};



function openEditForm(id) {
    const appt = appointment.find(a => a.AppointmentID == id);
    document.getElementById('editId').value = appt.AppointmentID;
    document.getElementById('editName').value = appt.Patient_name;
    document.getElementById('editDate').value = appt.Appointment_date;
    document.getElementById('editTime').value = appt.Time_slot;
    document.getElementById('editStatus').value = appt.Status;
    document.getElementById('editForm').hidden = false;
}

document.getElementById('editForm').addEventListener('submit', async (event) => {
    event.preventDefault();

    const id = document.getElementById('editId').value;
    const data = {
        Patient_name: document.getElementById('editName').value.trim(),
        Appointment_date: document.getElementById('editDate').value,
        Time_slot: document.getElementById('editTime').value,
        Status: document.getElementById('editStatus').value

    };

    const response = await fetch(`/api/appointments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        document.getElementById('editForm').hidden = true;
        await loadOrders();
    } 

    else {
        const err = await response.json();
        alert(err.error);
    }




    
});

document.getElementById('cancelEdit').addEventListener('click', () => {
    document.getElementById('editForm').hidden = true;
});

document.getElementById('doctorFilter').addEventListener('change', applyDoctorFilter);

document.getElementById('appointment-body').addEventListener('click', (event) => {
    const btn = event.target.closest('.edit-btn');
    if (!btn) return;
    openEditForm(btn.dataset.id);
})

loadOrders()