let menuToggle = document.getElementById("menuToggle");
let navList = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
    navList.classList.toggle("active");

    if (navList.classList.contains("active"))
        menuToggle.textContent = "X";

    else
        menuToggle.textContent = "☰";
})

let body = document.querySelector("body");
let themeToggle = document.querySelector("#themeToggle");

themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️Light";
    }

    else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙Dark";
    }
})

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-theme");
    themeToggle.textContent = "☀️Light";
}

let contactform = document.querySelector("#contact form");
let nameInput = document.querySelector("#nm");
let emailInput = document.querySelector("#mail");
let messageInput = document.querySelector("#msg");
let nameInputSpan = document.querySelector("#nameError");
let emailInputSpan = document.querySelector("#emailError");
let messageInputSpan = document.querySelector("#messageError");

contactform.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    let nameValue = nameInput.value.trim();
    if (nameValue === "") {
        nameInputSpan.textContent = "Name is required";
        isValid = false;
    }
    else
        nameInputSpan.textContent = "";

    let emailValue = emailInput.value.trim();
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
        emailInputSpan.textContent = "Email id required";
        isValid = false;
    }
    else {
        emailInputSpan.textContent = "";
        let test = emailPattern.test(emailValue);
        if (test)
            emailInputSpan.textContent = "";

        else {
            emailInputSpan.textContent = "Invalid email";
            isValid = false;
        }
    }

    let messageValue = messageInput.value.trim();
    let minMessageLength = 20;

    if (messageValue === "") {
        messageInputSpan.textContent = "Message is required";
        isValid = false;
    }
    else if (messageValue.length < minMessageLength) {
        messageInputSpan.textContent = `Message must be at least ${minMessageLength} characters`;
        isValid = false;
    }
    else
        messageInputSpan.textContent = "";

    if (isValid)
        alert("Form submitted successfully")
});