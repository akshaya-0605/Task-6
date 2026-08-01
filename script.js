const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

const successMessage = document.getElementById("successMessage");


form.addEventListener("submit", function(event) {

    // Prevent actual form submission
    event.preventDefault();


    // Clear previous messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";


    let isValid = true;


    // Get trimmed values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();


    // Validate name
    if (name === "") {

        nameError.textContent =
            "Please enter your name.";

        isValid = false;
    }


    // Email validation using regex
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (email === "") {

        emailError.textContent =
            "Please enter your email.";

        isValid = false;

    } else if (!emailPattern.test(email)) {

        emailError.textContent =
            "Please enter a valid email address.";

        isValid = false;
    }


    // Validate message
    if (message === "") {

        messageError.textContent =
            "Please enter your message.";

        isValid = false;
    }


    // Success
    if (isValid) {

        successMessage.textContent =
            "Form submitted successfully!";

        // Clear form
        form.reset();
    }

});