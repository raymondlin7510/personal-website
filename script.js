const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');
const emailInput = document.getElementById("emailInput");
const subjectInput = document.getElementById("subjectInput");
const messageInput = document.getElementById("messageInput");
const submitButton = document.getElementById("submitButton");

submitButton.addEventListener("click", function() {
    const email = emailInput.value;
    const subject = subjectInput.value;
    const message = messageInput.value;
});

menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
}