const form = document.querySelector('.cta-form')
const emailInput = document.querySelector('.cta-form input')
const errorText = document.querySelector('.error-text')

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailValue = emailInput.value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {
       emailInput.style.border = '2px solid var(--error-red)';
       errorText.textContent = 'Please enter a valid email address';
       errorText.style.color = 'var(--error-red)';
    }

    else {
        emailInput.value = '';
        emailInput.style.border = '2px solid white';
        errorText.textContent = 'Success! Check your inbox';
        errorText.style.color = 'var(--gradient-cyan)';
        console.log('Thank you! You have been subscribed');

    }
})
