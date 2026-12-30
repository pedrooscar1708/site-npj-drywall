// ============================================
// SCRIPT PRINCIPAL DO SITE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    updatePhoneLinks();
    setActiveNavLink();
});

// ============================================
// MENU MÓVEL
// ============================================

function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const nav = document.querySelector('.nav');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });

        // Fechar menu ao clicar em um link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
            });
        });
    }
}

// ============================================
// ATUALIZAR LINKS DE TELEFONE
// ============================================

function updatePhoneLinks() {
    // Atualizar telefone direto
    const phoneLink = document.querySelector('a[href^="tel:"]');
    if (phoneLink && CONFIG.contact.phoneLink) {
        phoneLink.href = `tel:${CONFIG.contact.phoneLink}`;
        phoneLink.querySelector('span:last-child').textContent = CONFIG.contact.phone;
    }

    // Atualizar WhatsApp — apenas o botão da seção Fale Conosco;
    // links com mensagem específica de serviço ficam intactos.
    const contactWa = document.querySelector('.contact-quick a[href*="wa.me"]');
    if (contactWa && CONFIG.contact.whatsapp) {
        contactWa.href = `https://wa.me/${CONFIG.contact.whatsapp}`;
    }

    // Atualizar Instagram
    const instagramLink = document.querySelector('a[href*="instagram.com"]');
    if (instagramLink && CONFIG.social.instagram) {
        instagramLink.href = `https://instagram.com/${CONFIG.social.instagram}`;
    }
}

// ============================================
// MARCAR LINK ATIVO NA NAVEGAÇÃO
// ============================================

function setActiveNavLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#home' && currentPath === '/') {
            link.classList.add('active');
        }
    });
}

// ============================================
// SCROLL SUAVE (JÁ NO CSS NATIVO)
// ============================================

// O comportamento de scroll suave já está no CSS:
// html { scroll-behavior: smooth; }

// ============================================
// LAZY LOADING PARA IMAGENS (FUTURO)
// ============================================

// Quando adicionar imagens reais, descomentar:
/*
const images = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));
*/
