// Get form elements
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

// Simple email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Clear error messages when user starts typing
emailInput.addEventListener('focus', () => {
    emailError.textContent = '';
    emailError.classList.remove('show');
    emailInput.classList.remove('error');
});

passwordInput.addEventListener('focus', () => {
    passwordError.textContent = '';
    passwordError.classList.remove('show');
    passwordInput.classList.remove('error');
});

// Handle form submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    let isValid = true;
    
    // Validate email
    if (!email) {
        emailError.textContent = 'Email is required';
        emailError.classList.add('show');
        emailInput.classList.add('error');
        isValid = false;
    } else if (!isValidEmail(email)) {
        emailError.textContent = 'Please enter a valid email';
        emailError.classList.add('show');
        emailInput.classList.add('error');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        passwordError.textContent = 'Password is required';
        passwordError.classList.add('show');
        passwordInput.classList.add('error');
        isValid = false;
    } else if (password.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        passwordError.classList.add('show');
        passwordInput.classList.add('error');
        isValid = false;
    }
    
    // If valid, redirect to YouTube
    if (isValid) {
        window.location.href = 'https://www.youtube.com';
    }
});

// Make all links redirect to YouTube
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'https://www.youtube.com';
    });
});