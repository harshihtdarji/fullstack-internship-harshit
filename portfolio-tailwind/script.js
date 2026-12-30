const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navList");
const closeMenu = document.getElementById("closeMenu");
const menuOverlay = document.getElementById("menuOverlay");

function openMenu() {
    navList.classList.remove("-translate-x-full");
    navList.classList.add("translate-x-0");
    menuOverlay.classList.remove("hidden");

    menuToggle.setAttribute("aria-expanded", "true");
}

function hideMenu() {
    navList.classList.remove("translate-x-0");
    navList.classList.add("-translate-x-full");
    menuOverlay.classList.add("hidden");

    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", openMenu);
closeMenu.addEventListener("click", hideMenu);
menuOverlay.addEventListener("click", hideMenu);

navList.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", hideMenu);
});

const body = document.querySelector("body");
const themeToggle = document.querySelector("#themeToggle");

function setTheme(theme) {
    if (theme === "dark") {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light";
    }

    else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark";
    }
}

themeToggle.addEventListener("click", () => {
    if (document.documentElement.classList.contains("dark"))
        setTheme("light");
    else
        setTheme("dark");
});

setTheme(localStorage.getItem("theme") || "light");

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

    if (isValid) {
        const successMessage = document.querySelector("#successMessage");

        successMessage.classList.remove("hidden");
        contactform.reset();
    }
});
