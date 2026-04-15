// Nav mobile toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-inner')) {
            navLinks.classList.remove('open');
        }
    });
}

// Email capture form
function handleEmailSubmit(e) {
    e.preventDefault();
    const input = e.target.querySelector('.email-input');
    const btn   = e.target.querySelector('button[type="submit"]');
    const orig  = btn.textContent;
    btn.textContent = 'Code Sent!';
    btn.disabled = true;
    input.value  = '';
    setTimeout(() => {
        btn.textContent = orig;
        btn.disabled = false;
    }, 3000);
}

// Contact form
function handleContactSubmit(e) {
    e.preventDefault();
    const btn  = e.target.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Message Sent!';
    btn.disabled = true;
    setTimeout(() => {
        btn.textContent = orig;
        btn.disabled = false;
        e.target.reset();
    }, 3000);
}
