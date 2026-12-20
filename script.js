
// DARK / LIGHT MODE

const themeButton = document.getElementById("theme-toggle");

console.log("JavaScript loaded!");
console.log("Theme button:", themeButton);

if (themeButton) {
    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeButton.textContent = "Light Mode";
        } else {
            themeButton.textContent = "Dark Mode";
        }

    });
} else {
    console.error("Theme button not found!");
}


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const formMessage = document.getElementById("form-message");

if (contactForm && emailInput && emailError && formMessage) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            emailError.textContent = "Please enter your email address.";
            formMessage.textContent = "";
        } else if (!emailPattern.test(email)) {
            emailError.textContent = "Please enter a valid email address.";
            formMessage.textContent = "";
        } else {
            emailError.textContent = "";
            formMessage.textContent =
                "Email format is valid. This demo does not send messages.";
        }
    });

    emailInput.addEventListener("input", function () {
        emailError.textContent = "";
        formMessage.textContent = "";
    });
}


// BACK TO TOP

const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {
    window.addEventListener("scroll", function () {
        backToTopButton.hidden = window.scrollY <= 250;
    });

    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}