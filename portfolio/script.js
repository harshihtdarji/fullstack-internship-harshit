const menuToggle = document.getElementById("menuToggle");
const navList = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
    navList.classList.toggle("active");

    if (navList.classList.contains("active"))
        menuToggle.textContent = "X";
    else
        menuToggle.textContent = "☰";
});

const body = document.querySelector("body");
const themeToggle = document.querySelector("#themeToggle");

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
});

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-theme");
    themeToggle.textContent = "☀️Light";
}

const contactform = document.querySelector("#contact form");
const nameInput = document.querySelector("#nm");
const emailInput = document.querySelector("#mail");
const messageInput = document.querySelector("#msg");

const nameInputSpan = document.querySelector("#nameError");
const emailInputSpan = document.querySelector("#emailError");
const messageInputSpan = document.querySelector("#messageError");

contactform.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    const nameValue = nameInput.value.trim();

    if (nameValue === "") {
        nameInputSpan.textContent = "Name is required";
        isValid = false;
    }
    else
        nameInputSpan.textContent = "";

    const emailValue = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
        emailInputSpan.textContent = "Email id required";
        isValid = false;
    }
    else {
        emailInputSpan.textContent = "";

        const test = emailPattern.test(emailValue);

        if (!test) {
            emailInputSpan.textContent = "Invalid email";
            isValid = false;
        }
    }

    const messageValue = messageInput.value.trim();
    const minMessageLength = 20;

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
        alert("Form submitted successfully");
});