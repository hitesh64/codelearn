// DOM Elements
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const loginModal = document.getElementById('login-modal');
const signupModal = document.getElementById('signup-modal');
const closeLogin = document.getElementById('close-login');
const closeSignup = document.getElementById('close-signup');
const switchToSignup = document.getElementById('switch-to-signup');
const switchToLogin = document.getElementById('switch-to-login');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const userMenu = document.getElementById('user-menu');
const logoutBtn = document.getElementById('logout-btn');
const modalOverlay = document.getElementById('modal-overlay');
const mobileMenu = document.getElementById('mobile-menu');
const mobileNav = document.getElementById('mobile-nav');
const closeNav = document.getElementById('close-nav');
const mobileLogoutBtn = document.getElementById('mobile-logout-btn');
const mobileUserGreeting = document.getElementById('mobile-user-greeting');

// AI Assistant DOM Elements
const assistantBtn = document.getElementById('assistant-btn');
const assistantModal = document.getElementById('assistant-modal');
const closeAssistant = document.getElementById('close-assistant');
const askBtn = document.getElementById('ask-btn');
const assistantPrompt = document.getElementById('assistant-prompt');
const responseArea = document.getElementById('response-area');
const loadingIndicator = document.getElementById('loading-indicator');

// Global access to protected links
const protectedLinks = document.querySelectorAll('.protected-link, .protected-action');

// Mock user database (in a real app, this would be on a server)
const mockUsers = JSON.parse(localStorage.getItem('mockUsers')) || [
    { id: 1, name: 'Demo User', email: 'demo@example.com', password: 'Password123' }
];

// Helper function to show modals
function showModal(modal) {
    modal.style.display = 'flex';
    modalOverlay.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

// Helper function to close all modals
function closeModals() {
    if (loginModal) loginModal.style.display = 'none';
    if (signupModal) signupModal.style.display = 'none';
    if (assistantModal) assistantModal.style.display = 'none';
    if (modalOverlay) modalOverlay.style.display = 'none';
    document.body.style.overflow = 'auto'; // Re-enable scrolling
}

// Helper function to show a form validation error
function showFormError(element, message) {
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
        
        // Add error class to input
        const inputElement = element.previousElementSibling;
        if (inputElement && inputElement.tagName === 'INPUT') {
            inputElement.classList.add('error');
        }
    }
}

// Helper function to hide a form validation error
function hideFormError(element) {
    if (element) {
        element.textContent = '';
        element.style.display = 'none';
        
        // Remove error class from input
        const inputElement = element.previousElementSibling;
        if (inputElement && inputElement.tagName === 'INPUT') {
            inputElement.classList.remove('error');
        }
    }
}

// Show success message
function showSuccessMessage(form, message) {
    // Remove any existing success messages
    const existingSuccess = form.querySelector('.form-success');
    if (existingSuccess) {
        existingSuccess.remove();
    }
    
    const successElement = document.createElement('div');
    successElement.className = 'form-success';
    successElement.textContent = message;
    successElement.style.color = '#4CAF50';
    successElement.style.marginTop = '10px';
    successElement.style.textAlign = 'center';
    
    form.appendChild(successElement);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (successElement.parentNode) {
            successElement.remove();
        }
    }, 3000);
}

// Check Login Status and update UI
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const storedName = localStorage.getItem('userName');
    const storedEmail = localStorage.getItem('userEmail');
    
    // Update header buttons and user menu
    if (isLoggedIn && storedName) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (signupBtn) signupBtn.style.display = 'none';
        if (userMenu) userMenu.style.display = 'flex';
        document.getElementById('user-greeting').textContent = `Hello, ${storedName}`;
        
        // Update mobile greeting too
        if (mobileUserGreeting) {
            mobileUserGreeting.textContent = `Hello, ${storedName}`;
        }
    } else {
        if (loginBtn) loginBtn.style.display = 'block';
        if (signupBtn) signupBtn.style.display = 'block';
        if (userMenu) userMenu.style.display = 'none';
        
        // Update mobile greeting too
        if (mobileUserGreeting) {
            mobileUserGreeting.textContent = 'Hello, User';
        }
    }
}

// Function to handle clicks on protected content
function handleProtectedAction(e) {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
        // Prevent the default navigation action
        e.preventDefault();
        // Show the login modal
        showModal(loginModal);
    }
}

// Function to validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to validate password strength
function isStrongPassword(password) {
    // At least 8 characters, one uppercase, one lowercase, one number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordRegex.test(password);
}

// Function to find user by email
function findUserByEmail(email) {
    const users = JSON.parse(localStorage.getItem('mockUsers')) || mockUsers;
    return users.find(user => user.email === email);
}

// Function to add a new user
function addNewUser(user) {
    const users = JSON.parse(localStorage.getItem('mockUsers')) || mockUsers;
    // Generate a unique ID
    user.id = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    users.push(user);
    localStorage.setItem('mockUsers', JSON.stringify(users));
    return user;
}

// Login form validation and submission
function handleLogin(e) {
    e.preventDefault();
    let isValid = true;
    
    // Get form values
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();
    
    // Reset error messages
    hideFormError(document.getElementById('login-email-error'));
    hideFormError(document.getElementById('login-password-error'));
    
    // Validate email
    if (!email) {
        showFormError(document.getElementById('login-email-error'), 'Email is required.');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFormError(document.getElementById('login-email-error'), 'Please enter a valid email address.');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showFormError(document.getElementById('login-password-error'), 'Password is required.');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Check if user exists and password matches
    const user = findUserByEmail(email);
    if (!user) {
        showFormError(document.getElementById('login-email-error'), 'No account found with this email.');
        isValid = false;
    } else if (user.password !== password) {
        showFormError(document.getElementById('login-password-error'), 'Incorrect password.');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Successful login
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userName', user.name);
    localStorage.setItem('userEmail', user.email);
    
    showSuccessMessage(loginForm, 'Login successful! Redirecting...');
    
    setTimeout(() => {
        checkLoginStatus();
        closeModals();
    }, 1500);
}

// Signup form validation and submission
function handleSignup(e) {
    e.preventDefault();
    let isValid = true;
    
    // Get form values
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value.trim();
    const confirmPassword = document.getElementById('signup-confirm').value.trim();
    
    // Reset error messages
    hideFormError(document.getElementById('signup-name-error'));
    hideFormError(document.getElementById('signup-email-error'));
    hideFormError(document.getElementById('signup-password-error'));
    hideFormError(document.getElementById('signup-confirm-error'));
    
    // Validate name
    if (!name) {
        showFormError(document.getElementById('signup-name-error'), 'Name is required.');
        isValid = false;
    } else if (name.length < 3) {
        showFormError(document.getElementById('signup-name-error'), 'Name must be at least 3 characters.');
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        showFormError(document.getElementById('signup-email-error'), 'Email is required.');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFormError(document.getElementById('signup-email-error'), 'Please enter a valid email address.');
        isValid = false;
    } else if (findUserByEmail(email)) {
        showFormError(document.getElementById('signup-email-error'), 'An account with this email already exists.');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showFormError(document.getElementById('signup-password-error'), 'Password is required.');
        isValid = false;
    } else if (!isStrongPassword(password)) {
        showFormError(document.getElementById('signup-password-error'), 'Password must be at least 8 characters with uppercase, lowercase, and number.');
        isValid = false;
    }
    
    // Validate confirm password
    if (!confirmPassword) {
        showFormError(document.getElementById('signup-confirm-error'), 'Please confirm your password.');
        isValid = false;
    } else if (password !== confirmPassword) {
        showFormError(document.getElementById('signup-confirm-error'), 'Passwords do not match.');
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Create new user
    const newUser = { name, email, password };
    addNewUser(newUser);
    
    // Auto-login after signup
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userName', name);
    localStorage.setItem('userEmail', email);
    
    showSuccessMessage(signupForm, 'Account created successfully! Redirecting...');
    
    setTimeout(() => {
        checkLoginStatus();
        closeModals();
    }, 1500);
}

// Function to call the Gemini API
async function askGemini(prompt) {
    if (!prompt.trim()) return;
    
    // Clear previous response and show loading indicator
    responseArea.innerHTML = '';
    loadingIndicator.style.display = 'flex';
    askBtn.disabled = true;

    try {
        const apiKey = ""; // You'll need to add your API key here
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
        
        const chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
        const payload = { contents: chatHistory };

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        
        if (result.candidates && result.candidates.length > 0 && result.candidates[0].content && result.candidates[0].content.parts && result.candidates[0].content.parts.length > 0) {
            const text = result.candidates[0].content.parts[0].text;
            // Use marked.js to convert Markdown to HTML and display it
            responseArea.innerHTML = marked.parse(text);
        } else {
            responseArea.textContent = "Sorry, I couldn't generate a response. Please try again.";
        }
    } catch (error) {
        console.error('Error calling Gemini API:', error);
        responseArea.textContent = "An error occurred. Please try again later.";
    } finally {
        loadingIndicator.style.display = 'none';
        askBtn.disabled = false;
    }
}

// Create a reusable logout function
function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    checkLoginStatus();
    // Also close the mobile nav if it's open
    if (mobileNav) mobileNav.classList.remove('active');
}

// Add real-time validation for better UX
function setupRealTimeValidation() {
    // Login form real-time validation
    const loginEmail = document.getElementById('login-email');
    const loginPassword = document.getElementById('login-password');
    
    if (loginEmail) {
        loginEmail.addEventListener('blur', validateLoginEmail);
    }
    
    if (loginPassword) {
        loginPassword.addEventListener('blur', validateLoginPassword);
    }
    
    // Signup form real-time validation
    const signupName = document.getElementById('signup-name');
    const signupEmail = document.getElementById('signup-email');
    const signupPassword = document.getElementById('signup-password');
    const signupConfirm = document.getElementById('signup-confirm');
    
    if (signupName) {
        signupName.addEventListener('blur', validateSignupName);
    }
    
    if (signupEmail) {
        signupEmail.addEventListener('blur', validateSignupEmail);
    }
    
    if (signupPassword) {
        signupPassword.addEventListener('blur', validateSignupPassword);
    }
    
    if (signupConfirm) {
        signupConfirm.addEventListener('blur', validateSignupConfirm);
    }
}

// Validation functions for real-time validation
function validateLoginEmail() {
    const email = document.getElementById('login-email').value.trim();
    const errorElement = document.getElementById('login-email-error');
    
    hideFormError(errorElement);
    
    if (!email) {
        showFormError(errorElement, 'Email is required.');
        return false;
    } else if (!isValidEmail(email)) {
        showFormError(errorElement, 'Please enter a valid email address.');
        return false;
    }
    
    return true;
}

function validateLoginPassword() {
    const password = document.getElementById('login-password').value.trim();
    const errorElement = document.getElementById('login-password-error');
    
    hideFormError(errorElement);
    
    if (!password) {
        showFormError(errorElement, 'Password is required.');
        return false;
    }
    
    return true;
}

function validateSignupName() {
    const name = document.getElementById('signup-name').value.trim();
    const errorElement = document.getElementById('signup-name-error');
    
    hideFormError(errorElement);
    
    if (!name) {
        showFormError(errorElement, 'Name is required.');
        return false;
    } else if (name.length < 3) {
        showFormError(errorElement, 'Name must be at least 3 characters.');
        return false;
    }
    
    return true;
}

function validateSignupEmail() {
    const email = document.getElementById('signup-email').value.trim();
    const errorElement = document.getElementById('signup-email-error');
    
    hideFormError(errorElement);
    
    if (!email) {
        showFormError(errorElement, 'Email is required.');
        return false;
    } else if (!isValidEmail(email)) {
        showFormError(errorElement, 'Please enter a valid email address.');
        return false;
    } else if (findUserByEmail(email)) {
        showFormError(errorElement, 'An account with this email already exists.');
        return false;
    }
    
    return true;
}

function validateSignupPassword() {
    const password = document.getElementById('signup-password').value.trim();
    const errorElement = document.getElementById('signup-password-error');
    
    hideFormError(errorElement);
    
    if (!password) {
        showFormError(errorElement, 'Password is required.');
        return false;
    } else if (!isStrongPassword(password)) {
        showFormError(errorElement, 'Password must be at least 8 characters with uppercase, lowercase, and number.');
        return false;
    }
    
    return true;
}

function validateSignupConfirm() {
    const password = document.getElementById('signup-password').value.trim();
    const confirmPassword = document.getElementById('signup-confirm').value.trim();
    const errorElement = document.getElementById('signup-confirm-error');
    
    hideFormError(errorElement);
    
    if (!confirmPassword) {
        showFormError(errorElement, 'Please confirm your password.');
        return false;
    } else if (password !== confirmPassword) {
        showFormError(errorElement, 'Passwords do not match.');
        return false;
    }
    
    return true;
}

// Banner functionality
function initBanner() {
    const slides = document.querySelector('.banner-slides');
    const indicators = document.querySelectorAll('.banner-indicator');
    const prevBtn = document.querySelector('.banner-prev');
    const nextBtn = document.querySelector('.banner-next');
    let currentSlide = 0;
    let slideInterval;
    
    // Function to move to a specific slide
    function goToSlide(index) {
        // Ensure index is within bounds
        if (index < 0) index = 3;
        if (index > 3) index = 0;
        
        slides.style.transform = `translateX(-${index * 25}%)`;
        currentSlide = index;
        
        // Update indicators
        indicators.forEach((indicator, i) => {
            if (i === index) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }
    
    // Function to move to next slide
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    // Function to start auto sliding
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }
    
    // Function to stop auto sliding
    function stopSlideShow() {
        clearInterval(slideInterval);
    }
    
    // Event listeners for navigation
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopSlideShow();
            nextSlide();
            startSlideShow();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopSlideShow();
            goToSlide(currentSlide - 1);
            startSlideShow();
        });
    }
    
    // Event listeners for indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            stopSlideShow();
            goToSlide(index);
            startSlideShow();
        });
    });
    
    // Pause slideshow when hovering over banner
    const banner = document.querySelector('.hero-banner');
    if (banner) {
        banner.addEventListener('mouseenter', stopSlideShow);
        banner.addEventListener('mouseleave', startSlideShow);
    }
    
    // Start the slideshow
    startSlideShow();
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    // Initialize mock users if not already set
    if (!localStorage.getItem('mockUsers')) {
        localStorage.setItem('mockUsers', JSON.stringify(mockUsers));
    }
    
    // Add event listeners for protected links and buttons
    protectedLinks.forEach(link => {
        link.addEventListener('click', handleProtectedAction);
    });

    // Event listeners for modal toggles
    if (loginBtn) loginBtn.addEventListener('click', () => showModal(loginModal));
    if (signupBtn) signupBtn.addEventListener('click', () => showModal(signupModal));
    if (closeLogin) closeLogin.addEventListener('click', closeModals);
    if (closeSignup) closeSignup.addEventListener('click', closeModals);
    if (switchToSignup) switchToSignup.addEventListener('click', () => { closeModals(); showModal(signupModal); });
    if (switchToLogin) switchToLogin.addEventListener('click', () => { closeModals(); showModal(loginModal); });

    // Form submissions
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (signupForm) signupForm.addEventListener('submit', handleSignup);
    
    // Mobile navigation
    if (mobileMenu && mobileNav) {
        mobileMenu.addEventListener('click', () => {
            mobileNav.classList.add('active');
        });
    }

    if (closeNav && mobileNav) {
        closeNav.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
    }
    
    // Logout handlers
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', handleLogout);

    // AI Assistant Listeners
    if (assistantBtn) assistantBtn.addEventListener('click', () => showModal(assistantModal));
    if (closeAssistant) closeAssistant.addEventListener('click', closeModals);
    if (askBtn) askBtn.addEventListener('click', () => askGemini(assistantPrompt.value));
    
    // Listen for Enter key in the textarea to submit
    if (assistantPrompt) {
        assistantPrompt.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                askGemini(assistantPrompt.value);
            }
        });
    }

    // Close modals when clicking outside
    if (modalOverlay) {
        modalOverlay.addEventListener('click', e => {
            if (e.target === modalOverlay) {
                closeModals();
            }
        });
    }

    // Close modals on Escape key press
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeModals();
        }
    });

    // Add real-time validation setup
    setupRealTimeValidation();

    // Initialize banner functionality
    initBanner();

    // Initial check on page load
    checkLoginStatus();
});