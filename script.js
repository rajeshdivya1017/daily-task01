const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    
    let firstname = document.getElementById("firstname").value.trim();
    let lastname = document.getElementById("lastname").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phoneNumber").value.trim();
    let course = document.getElementById("course").value;
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    
    let errors = document.querySelectorAll(".error");

    
    errors.forEach(function (error) {
        error.innerText = "";
    });

    let isValid = true;

    
    if (firstname === "") {
        errors[0].innerText = "First Name is required";
        isValid = false;
    }

    
    if (lastname === "") {
        errors[1].innerText = "Last Name is required";
        isValid = false;
    }

    
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email === "") {
        errors[2].innerText = "Email is required";
        isValid = false;
    } 
    else if (!email.match(emailPattern)) {
        errors[2].innerText = "Enter valid email";
        isValid = false;
    }

    
    let phonePattern = /^[0-9]{10}$/;

    if (phone === "") {
        errors[3].innerText = "Phone number is required";
        isValid = false;
    } 
    else if (!phone.match(phonePattern)) {
        errors[3].innerText = "Enter valid 10 digit number";
        isValid = false;
    }

    if (course === "") {
        errors[4].innerText = "Select a course";
        isValid = false;
    }

    
    if (password === "") {
        errors[5].innerText = "Password is required";
        isValid = false;
    } 
    else if (password.length < 6) {
        errors[5].innerText = "Password must be at least 6 characters";
        isValid = false;
    }

    
    if (confirmPassword === "") {
        errors[6].innerText = "Confirm your password";
        isValid = false;
    } 
    else if (password !== confirmPassword) {
        errors[6].innerText = "Passwords do not match";
        isValid = false;
    }

    
    if (isValid) {

        document.getElementById("successMessage").innerText =
        "Registration Successful! - WELCOME";

    
        localStorage.setItem("First Name", firstname);
        localStorage.setItem("Last Name", lastname);
        localStorage.setItem("Email", email);
        

        form.reset();
    }

});