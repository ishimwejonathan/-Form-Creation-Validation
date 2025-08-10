document.addEventListener("DOMContentLoaded", function () {
    // Select form and feedback div
    const form = document.getElementById("registration-form");
    const feedbackDiv = document.getElementById("form-feedback");

    // Form submit event
    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent form submission

        // Retrieve and trim input values
        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        // Get input elements for styling
        const usernameField = document.getElementById("username");
        const emailField = document.getElementById("email");
        const passwordField = document.getElementById("password");

        // Reset borders
        usernameField.style.border = "";
        emailField.style.border = "";
        passwordField.style.border = "";

        // Initialize validation variables
        let isValid = true;
        let messages = [];

        // Username validation
        if (username.length < 3) {
            isValid = false;
            messages.push("Username must be at least 3 characters long.");
            usernameField.style.border = "2px solid #dc3545";
        }

        // Email validation
        if (!email.includes("@") || !email.includes(".")) {
            isValid = false;
            messages.push("Email must contain both '@' and '.' characters.");
            emailField.style.border = "2px solid #dc3545";
        }

        // Password validation
        if (password.length < 8) {
            isValid = false;
            messages.push("Password must be at least 8 characters long.");
            passwordField.style.border = "2px solid #dc3545";
        }

        // Show feedback
        feedbackDiv.style.display = "block";

        if (isValid) {
            feedbackDiv.textContent = "Registration successful!";
            feedbackDiv.style.color = "#28a745";
            alert("Registration successful!");
        } else {
            feedbackDiv.innerHTML = messages.join("<br>");
            feedbackDiv.style.color = "#dc3545";
            alert(messages.join("\n"));
        }
    });
});
