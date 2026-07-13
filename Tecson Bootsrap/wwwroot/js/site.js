/*!
* Start Bootstrap - Freelancer v7.0.7 (https://startbootstrap.com/theme/freelancer)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-freelancer/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // Login/Register modals: show/hide password (works for every toggle on the page)
    document.querySelectorAll('.login-password-toggle').forEach((toggle) => {
        const input = toggle.parentElement.querySelector('input');
        if (!input) return;
        toggle.addEventListener('click', () => {
            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            toggle.innerHTML = isPassword
                ? '<i class="fas fa-eye-slash"></i>'
                : '<i class="fas fa-eye"></i>';
        });
    });

    // ---- Login form ----
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (!loginForm.checkValidity()) {
                loginForm.classList.add('was-validated');
                return;
            }
            loginForm.classList.add('was-validated');
            // TODO: wire this up to your authentication endpoint
            console.log('Login submitted:', {
                email: document.getElementById('loginEmail').value,
                remember: document.getElementById('rememberMe').checked
            });
        });
    }

    // Reset login form each time its modal opens/closes
    const loginModalEl = document.getElementById('loginModal');
    if (loginModalEl) {
        loginModalEl.addEventListener('shown.bs.modal', () => {
            document.getElementById('loginEmail').focus();
        });
        loginModalEl.addEventListener('hidden.bs.modal', () => {
            loginForm.classList.remove('was-validated');
            loginForm.reset();
        });
    }

    // ---- Register form ----
    const registerForm = document.getElementById('registerForm');
    const registerPassword = document.getElementById('registerPassword');
    const registerConfirmPassword = document.getElementById('registerConfirmPassword');

    if (registerForm) {
        registerForm.addEventListener('submit', (event) => {
            event.preventDefault();
            event.stopPropagation();

            // Custom rule: confirm password must match password
            if (registerPassword.value !== registerConfirmPassword.value) {
                registerConfirmPassword.setCustomValidity('mismatch');
            } else {
                registerConfirmPassword.setCustomValidity('');
            }

            if (!registerForm.checkValidity()) {
                registerForm.classList.add('was-validated');
                return;
            }

            registerForm.classList.add('was-validated');
            // TODO: wire this up to your account-creation endpoint
            console.log('Registration submitted:', {
                name: document.getElementById('registerName').value,
                email: document.getElementById('registerEmail').value
            });
        });

        // Clear the mismatch error as soon as the user edits either field
        [registerPassword, registerConfirmPassword].forEach((field) => {
            field.addEventListener('input', () => registerConfirmPassword.setCustomValidity(''));
        });
    }

    // Reset register form each time its modal opens/closes
    const registerModalEl = document.getElementById('registerModal');
    if (registerModalEl) {
        registerModalEl.addEventListener('shown.bs.modal', () => {
            document.getElementById('registerName').focus();
        });
        registerModalEl.addEventListener('hidden.bs.modal', () => {
            registerForm.classList.remove('was-validated');
            registerForm.reset();
        });
    }

});
