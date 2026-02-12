document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault(); // stop form submission first

    let firstName = document.getElementById("firstName").value.trim();  // First name

    // REGEX: letters only (uppercase & lowercase)
    let namePattern = /^[A-Za-z\s]+$/;

    if (!namePattern.test(firstName)) {
        alert("First name should contain letters only.");
        return;
    }

    let lastName = document.getElementById("lastName").value.trim();    // Last name

    // REGEX: letters only (uppercase & lowercase)
    let lnamePattern = /^[A-Za-z\s]+$/;

    if (!lnamePattern.test(lastName)) {
        alert("Last name should contain letters only.");
        return;
    }

    let phone = document.getElementById("phone").value.trim();  // Phone number
    let phonePattern = /^[0-9]{11}$/; // Should be 11 numbers ONLY

    if (!phonePattern.test(phone)) {
        alert("Phone number must be exactly 11 digits.");
        return;
    }

    let birthDate = document.getElementById("datepicker").value; // Birth date
    let selectedDate = new Date(birthDate);
    let currentDate = new Date();

    if (selectedDate > currentDate) {   // Birth date must not be future date
        alert("Birthdate cannot be in the future.");
        return;
    }

    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let passwordCheck = validatePassword(password, confirmPassword);

    if (passwordCheck !== "valid") {
        alert(passwordCheck);
        return;
    }

    // If everything passes
    document.getElementById("message").innerHTML =
        "<p style='color: green;'>Registration Successful!</p>";

    document.getElementById("registerForm").reset();
});

function validatePassword(password, confirmPassword) {  // Function for password validation

    // Minimum 8 characters
    if (password.length < 8) {
        return "Password must be at least 8 characters long.";
    }

    // At least one number
    if (!/[0-9]/.test(password)) {
        return "Password must contain at least one number.";
    }

    // Match confirm password
    if (password !== confirmPassword) {
        return "Passwords do not match.";
    }

    return "valid";
}

