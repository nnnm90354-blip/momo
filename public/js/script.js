// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    // Password Strength Check
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', (e) => {
            checkPasswordStrength(e.target.value);
        });
    }

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Check for saved theme preference or use system preference
    const currentTheme = localStorage.getItem('theme') || 
        (prefersDarkScheme.matches ? 'dark' : 'light');
    
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
    }
    
    themeToggle.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggle.textContent = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.textContent = '☀️';
        }
    });
    // Mobile Navigation Toggle
    const mobileToggle = document.createElement('button');
    mobileToggle.classList.add('mobile-toggle');
    mobileToggle.innerHTML = '☰';
    document.querySelector('.main-nav').prepend(mobileToggle);

    mobileToggle.addEventListener('click', () => {
        const navUl = document.querySelector('.main-nav ul');
        navUl.classList.toggle('show');
    });

    // Form Validation Functions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
    });
});

// Form Validation
function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formType = form.getAttribute('id');
    let isValid = true;
    let formData = {};

    // Clear previous error messages
    clearErrors(form);

    // Validate each input
    form.querySelectorAll('input').forEach(input => {
        const { name, value } = input;
        formData[name] = value;

        if (!validateInput(input)) {
            isValid = false;
        }
    });

    if (isValid) {
        // Mock API call
        mockApiCall(formType, formData);
    }
}

function checkPasswordStrength(password) {
    const requirements = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };

    // Update requirement indicators
    Object.keys(requirements).forEach(req => {
        const element = document.getElementById(req);
        if (element) {
            element.classList.toggle('valid', requirements[req]);
        }
    });

    // Calculate strength
    const strength = Object.values(requirements).filter(Boolean).length;
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');

    if (strengthBar && strengthText) {
        strengthBar.className = 'strength-bar';
        switch(strength) {
            case 0:
            case 1:
            case 2:
                strengthBar.classList.add('weak');
                strengthText.textContent = 'ضعيفة';
                break;
            case 3:
            case 4:
                strengthBar.classList.add('medium');
                strengthText.textContent = 'متوسطة';
                break;
            case 5:
                strengthBar.classList.add('strong');
                strengthText.textContent = 'قوية';
                break;
        }
    }

    return strength === 5;
}

function validateInput(input) {
    const { name, value } = input;
    let isValid = true;
    let errorMessage = '';

    switch (name) {
        case 'email':
            if (!validateEmail(value)) {
                errorMessage = 'الرجاء إدخال بريد إلكتروني صحيح';
                isValid = false;
            }
            break;
        case 'password':
            if (!checkPasswordStrength(value)) {
                errorMessage = 'يجب أن تكون كلمة المرور قوية وتحتوي على جميع المتطلبات';
                isValid = false;
            }
            break;
        case 'confirmPassword':
            const password = input.form.querySelector('[name="password"]').value;
            if (value !== password) {
                errorMessage = 'كلمات المرور غير متطابقة';
                isValid = false;
            }
            break;
        case 'name':
            if (value.length < 3) {
                errorMessage = 'الاسم يجب أن يكون 3 أحرف على الأقل';
                isValid = false;
            }
            break;
    }

    if (!isValid) {
        showError(input, errorMessage);
    }

    return isValid;
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    const error = document.createElement('div');
    error.classList.add('error-message');
    error.textContent = message;
    formGroup.appendChild(error);
}

function clearErrors(form) {
    form.querySelectorAll('.error-message').forEach(error => error.remove());
}

function showSuccess(form, message) {
    const success = document.createElement('div');
    success.classList.add('success-message', 'animate-message');
    success.textContent = message;
    form.appendChild(success);
    
    // Remove the message after animation
    setTimeout(() => {
        success.classList.add('fade-out');
        setTimeout(() => success.remove(), 500);
    }, 3000);
}

// Mock API Calls
async function mockApiCall(type, data) {
    const endpoint = type === 'loginForm' ? '/api/login' : '/api/register';
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Simulate successful response
        const response = {
            success: true,
            message: type === 'loginForm' 
                ? 'تم تسجيل الدخول بنجاح' 
                : 'تم إنشاء الحساب بنجاح'
        };

        const form = document.getElementById(type);
        showSuccess(form, response.message);
        
        // Redirect after successful login/register
        setTimeout(() => {
            window.location.href = type === 'loginForm' ? 'dashboard.html' : 'login.html';
        }, 2000);

    } catch (error) {
        console.error('Error:', error);
        showError(document.getElementById(type), 'حدث خطأ. الرجاء المحاولة مرة أخرى.');
    }
}