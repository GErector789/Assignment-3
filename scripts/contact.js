// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.

const contactPage = document.getElementById('contact-page');
const contactForm = document.querySelector('.contact form');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        contactPage.innerHTML = '<p>Thank you for your message</p>';
        const thankYou = contactPage.querySelector('p');
        if (thankYou) {
            thankYou.style.fontSize = '24px';
        }
    });
}

