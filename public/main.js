fetch('/api/doctors')
    .then(res => res.json())
    .then(doctors => {
        const container = document.querySelector('.docsinfo');
        container.innerHTML = '';

        doctors.forEach(doc => {
            container.innerHTML += `
            <div class="doctorsicon">
                <img class="dociconimg" src="images/clinic.jpg" alt="docimg">
                <h4>${doc.Name}</h4>
                <p>${doc.Specialty}</p>
            </div>
            `;
        });
    });