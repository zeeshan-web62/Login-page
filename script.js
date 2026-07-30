
const loginform = document.getElementById("loginform");
const email = document.getElementById("email");
const savedEmail = localStorage.getItem("email")
if(savedEmail) {
   email.value = savedEmail;
    }

loginform.addEventListener("submit", function (event) {
    event.preventDefault();

   

 
    const password = document.getElementById("password");

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    
    const passwordError =document.getElementById("passwordError");
    const emailError =document.getElementById("emailError");
    emailError.textContent = "";
    passwordError.textContent = "";
   
const rememberMe = document.getElementById("rememberMe");



    if (emailValue === "") {
        emailError.textContent = "Please enter your email";
        email.classList.add("error");
        // alert("Please enter your email");
        return;
    }
        email.classList.remove("error");

    if (passwordValue === "") {
        passwordError.textContent = "Please enter your password";
        password.classList.add("error");
        // alert("Please enter your password //");
        return;
    }
        password.classList.remove("error");

    if (passwordValue.length <8) {
        passwordError.textContent = "Password must be at least 8 characters";
        password.classList.add("error");

        // alert("Password must be at least 8 characters");
    
        return;
    }
    
    

    if (!emailValue.includes("@")) {
         emailError.textContent = "Please enter a valid email";
         email.classList.add("error");
        // alert("Please enter a valid email");
        return;
    }

if(rememberMe.checked){
      localStorage.setItem("email",emailValue) 
} 
else {
    localStorage.removeItem("email");
}

window.location.href = "dashboard.html";

});


document.getElementById("togglePassword").addEventListener("click", function () {
    const passwordInput = document.getElementById("password");

const type =
    passwordInput.getAttribute("type") === "password"
        ? "text"
        : "password";

passwordInput.setAttribute("type", type);
});
