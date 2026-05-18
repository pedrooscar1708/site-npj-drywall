// ⚙️ CONFIGURAÇÃO GERAL DO SITE
// Altere aqui o nome da sua empresa e redes sociais

const CONFIG = {
    company: {
        name: "NPJ Drywall",           // 👈 ALTERE O NOME AQUI
        shortName: "NPJ",
        description: "Especialista em soluções de drywall, gesso e revestimentos"
    },

    contact: {
        phone: "(11) 94799-9217",       // Seu número formatado
        phoneLink: "+5511947999217",    // Formato: +55 + DDD + número
        whatsapp: "5511947999217"       // Mesmo número sem o +
    },

    social: {
        instagram: "seu-usuario",        // 👈 ALTERE SEU INSTAGRAM
        facebook: "",                   // Opcional
        linkedin: ""                    // Opcional
    }
};

// Aplicar nome da empresa ao carregar página
document.addEventListener('DOMContentLoaded', function() {
    const nameElements = document.querySelectorAll('.company-name, #companyName, #companyNameFooter');
    nameElements.forEach(el => {
        el.textContent = CONFIG.company.shortName;
    });
});
