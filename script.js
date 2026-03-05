const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function(){
navLinks.classList.toggle("active");
});
const vehicleSelect = document.getElementById("vehicleSelect");

const carCard = document.getElementById("carCard");
const bikeCard = document.getElementById("bikeCard");
const autoCard = document.getElementById("autoCard");

vehicleSelect.addEventListener("change", function(){

carCard.classList.remove("highlight-card");
bikeCard.classList.remove("highlight-card");
autoCard.classList.remove("highlight-card");

if(this.value === "car"){
carCard.classList.add("highlight-card");
}

if(this.value === "bike"){
bikeCard.classList.add("highlight-card");
}

if(this.value === "auto"){
autoCard.classList.add("highlight-card");
}

});
function showVehicle(type){

let name = "";
let features = "";
let battery = "";
let price = "";

if(type === "car"){
    
name = "Electric Car";
features = "Features: Smart dashboard, fast charging, regenerative braking";
battery = "Battery Life: 350 km per charge";
price = "Price: ₹12,00,000";
}

if(type === "bike"){
name = "Electric Bike";
features = "Features: Lightweight design, smart connectivity";
battery = "Battery Life: 120 km per charge";
price = "Price: ₹1,20,000";
}

if(type === "auto"){
name = "Electric Auto";
features = "Features: High load capacity, economical operation";
battery = "Battery Life: 180 km per charge";
price = "Price: ₹3,50,000";
}

document.getElementById("vehicleName").innerText = name;
document.getElementById("vehicleFeatures").innerText = features;
document.getElementById("vehicleBattery").innerText = battery;
document.getElementById("vehiclePrice").innerText = price;

document.getElementById("vehiclePopup").style.display = "flex";
}

function closePopup(){
document.getElementById("vehiclePopup").style.display = "none";
}

function goToTestRide(){
document.getElementById("vehiclePopup").style.display = "none";
document.getElementById("test-ride-form").scrollIntoView({behavior:"smooth"});
}
