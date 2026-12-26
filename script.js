const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');
const contactForm = document.getElementById('contactForm');
const submitButton = document.getElementById('submitButton');
const contactStatus = document.getElementById('contactStatus');

// The contact form is only on the homepage
contactForm?.addEventListener('submit', async function(event) {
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

function setMenu(open) {
    navLinks.classList.toggle('active', open);
    menuIcon.setAttribute('aria-expanded', open);
}

menuIcon.addEventListener('click', () => setMenu(!navLinks.classList.contains('active')));
navLinks.addEventListener('click', () => setMenu(false));

// Save the game in the background so it can be opened later without wifi
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js', { scope: 'game.html' }).catch(() => {});
}
