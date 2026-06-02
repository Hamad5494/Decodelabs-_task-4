const form = document.getElementById("myForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";
    document.getElementById("successMessage").innerText = "";

    let valid = true;

    if(name === ""){
        document.getElementById("nameError").innerText =
        "Name is required";
        valid = false;
    }

    if(email === ""){
        document.getElementById("emailError").innerText =
        "Email is required";
        valid = false;
    }

    if(password.length < 6){
        document.getElementById("passwordError").innerText =
        "Password must be at least 6 characters";
        valid = false;
    }

    if(valid){
        document.getElementById("successMessage").innerText =
        "Form Submitted Successfully!";
    }

});