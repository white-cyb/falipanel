// Inicializálás
document.addEventListener('DOMContentLoaded', function() {
    console.log('Falipanel oldal betöltve');
    initializeEventListeners();
});

// Event listenersek inicializálása
function initializeEventListeners() {
    // Forma küldési esemény
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // Navigációs linkek aktív státusza
    updateActiveNavLink();
    window.addEventListener('scroll', updateActiveNavLink);
}

// Forma kezelés
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    // Validáció
    if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
        showAlert('Kérjük, töltse ki az összes mezőt!', 'error');
        return;
    }

    // E-mail validáció
    if (!isValidEmail(email)) {
        showAlert('Kérjük, adjon meg érvényes e-mail címet!', 'error');
        return;
    }

    // Szimulált küldés
    console.log('Forma adatok:', { name, email, message });
    showAlert('Köszönjük! Az üzenet sikeresen elküldve!', 'success');
    
    // Forma törlése
    this.reset();
}

// E-mail validáció
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Értesítések megjelenítése
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // Stílusok
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        font-weight: bold;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        ${type === 'success' ? 'background-color: #27ae60; color: white;' : ''}
        ${type === 'error' ? 'background-color: #e74c3c; color: white;' : ''}
        ${type === 'info' ? 'background-color: #3498db; color: white;' : ''}
    `;

    document.body.appendChild(alertDiv);

    // 5 másodperc után eltávolítás
    setTimeout(() => {
        alertDiv.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => alertDiv.remove(), 300);
    }, 5000);
}

// Aktív navigációs link frissítése
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.borderBottom = 'none';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.borderBottom = '2px solid #3498db';
        }
    });
}

// Utility funkciók
function logMessage(message, type = 'log') {
    const timestamp = new Date().toLocaleTimeString('hu-HU');
    console[type](`[${timestamp}] ${message}`);
}

// Oldal betöltése utáni információ
window.addEventListener('load', function() {
    logMessage('Falipanel oldal teljesen betöltve', 'info');
});

// Oldal elhagyásakor figyelmeztetés
window.addEventListener('beforeunload', function(e) {
    const form = document.querySelector('.contact-form');
    if (form && form.querySelector('input[type="text"]').value !== '') {
        e.preventDefault();
        e.returnValue = '';
    }
});

// Exportok (ha modulként használják)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        handleFormSubmit,
        isValidEmail,
        showAlert,
        updateActiveNavLink
    };
}
