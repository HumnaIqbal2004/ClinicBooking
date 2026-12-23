employee_emails = []; //empty array to store employee email + password
employee_passwords = [];

async function employeelog() {
    const employeesres = await fetch('/api/employees');
    const employeesresults = await employeesres.json();

    document.getElementById('signin').addEventListener('click', async () =>
    {   
        //everytime button is pressed we take the input and compare with values in db
        let email_input = document.getElementById('email').value;
        let password_input = document.getElementById('password').value;

        if (email_input === ""){
            console.log("Email is empty")
        }

        else if (password_input === ""){
            console.log("Password is empty")
        }

        else{
        employeesresults.forEach(employeesresult => {
        
            
        


    }) }

    
    
    });



};

employeelog();