// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle ---
    const navToggle = document.querySelector('.nav-toggle');
    const navMobile = document.querySelector('.nav-mobile');

    if (navToggle && navMobile) {
        navToggle.addEventListener('click', () => {
            navMobile.classList.toggle('open');
            // Bonus: Toggle ARIA expanded attribute for accessibility
            const isExpanded = navMobile.classList.contains('open');
            navToggle.setAttribute('aria-expanded', isExpanded);
        });
    }

    // --- Contact Form Handling ---
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual submission

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simple validation
            if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
                formMessage.textContent = 'Please fill out all required fields.';
                formMessage.style.color = '#D9534F'; // Red color for error
            } else {
                // Simulate a successful submission
                formMessage.textContent = `Thank you, ${name}. Your message has been sent. We will contact you shortly.`;
                formMessage.style.color = '#5CB85C'; // Green color for success
                contactForm.reset();

                // Optional: Clear message after 5 seconds
                setTimeout(() => {
                    formMessage.textContent = '';
                }, 5000);
            }
        });
    }

    // --- Footer Copyright Year ---
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

});

