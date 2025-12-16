document.getElementById('portfolioForm').addEventListener('submit', function(event) {
    // Prevent the default form submission (page refresh)
    event.preventDefault();

    // Get input values
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const message = document.getElementById('userMessage').value.trim();

    // Get error elements
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successBox = document.getElementById('successMessage');

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    // Name Validation
    if (name.length < 3) {
        nameError.classList.remove('hidden');
        isValid = false;
    } else {
        nameError.classList.add('hidden');
    }

    // Email Validation
    if (!emailRegex.test(email)) {
        emailError.classList.remove('hidden');
        isValid = false;
    } else {
        emailError.classList.add('hidden');
    }

    // Message Validation
    if (message.length === 0) {
        messageError.classList.remove('hidden');
        isValid = false;
    } else {
        messageError.classList.add('hidden');
    }

    // Final Action
    if (isValid) {
        successBox.classList.remove('hidden');
        this.reset(); // Clear the form
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successBox.classList.add('hidden');
        }, 5000);
    }
});