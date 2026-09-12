const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');
const contactForm = document.getElementById('contactForm');
const submitButton = document.getElementById('submitButton');
const contactStatus = document.getElementById('contactStatus');

contactForm.addEventListener('submit', async function(event) {
    event.preventDefault();
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    contactStatus.textContent = '';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: {
                Accept: 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('The message could not be sent.');
        }

        contactForm.innerHTML = `
            <h2 class="section-title">Thank you!</h2>
            <p class="contact-thank-you">Raymond will respond soon if anything :)</p>
        `;
        contactForm.classList.add('submitted');
    } catch (error) {
        contactStatus.textContent = 'Something went wrong. Please try again.';
        submitButton.disabled = false;
        submitButton.textContent = 'Submit';
    }
});

menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
}