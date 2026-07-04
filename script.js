//Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


//Form Validation
const form = document.getElementById('formValidation');

const name = document.getElementById('name');
const phone = document.getElementById('phone');
const date = document.getElementById('date');

const nameError = document.getElementById('nameError');
const phoneError = document.getElementById('phoneError');
const dateError = document.getElementById('dateError');

form.addEventListener("submit",(e) => {
    e.preventDefault();

    let isValid = true;

    const nameValue = name.value.trim();
    const phoneValue = phone.value.trim();
    const dateValue = date.value;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(dateValue);

    nameError.innerText = "";
    phoneError.innerText = "";
    dateError.innerText = "";

    //Name Authentication
    if(nameValue.length < 3){
    nameError.innerText = "Minimum 3 characters";
    isValid = false;
    }
    
    //Phone Number Authentication
    if(!/^\d{10}$/.test(phoneValue)){
        phoneError.innerText = "Not Valid Number";
        isValid = false;
    }

    //Date Authentication
    if (selectedDate < today) {
        dateError.innerText = "Past Dates not Allowed";
        isValid = false;
}
    if(isValid){
         alert("Reservation Submitted Successfully!");
         form.reset();
    }
});

