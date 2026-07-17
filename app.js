document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('login-form');
    const message = document.getElementById('message');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        if (email && password) {
            message.textContent = `Next clicked! Welcome, ${email}.`;
        } else {
            message.textContent = 'Please fill in both email and password.';
        }
    });
});
