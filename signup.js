document.getElementById("signupForm").addEventListener("submit", function(e){

e.preventDefault();

let password = document.getElementById("password").value;
let confirmPassword = document.getElementById("confirmPassword").value;

if(password !== confirmPassword){

alert("Passwords do not match!");
return;

}

alert("Signup Successful! Please Login.");

window.location.href = "login.html";

});