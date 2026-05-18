# 🚀 GUIA RÁPIDO - Como Usar o Site em Tempo Real

## 📱 Ver no Navegador

1. Abra a pasta `site npj` no File Explorer
2. Clique 2x no **index.html**
3. Pronto! Seu site abre no navegador

---

## ➕ Adicionar Fotos de Projetos

### Passo 1: Colocar a foto na pasta
```
site npj/assets/images/seu-foto.jpg
```
(Se a pasta não existir, crie: `assets/images/`)

### Passo 2: Editar a página de galeria
Abra `pages/galeria.html` com um editor de texto e adicione:

```html
<div class="project-card">
    <img src="../assets/images/seu-foto.jpg" alt="Revestimento de parede">
    <h3>Nome do Projeto</h3>
    <p>Descrição breve</p>
</div>
```

### Passo 3: Salvar e F5 no navegador
Seu projeto aparece automaticamente!

---

## 🎨 Customizar Nome e Contato

Abra `js/config.js` e altere:

```javascript
const CONFIG = {
    company: {
        name: "Seu Nome Aqui",     // ← Nome da empresa
        shortName: "SUA"            // ← Sigla
    },
    contact: {
        phone: "(11) 9999-9999",    // ← Seu telefone
        phoneLink: "+5511999999999" // Sem parênteses
    },
    social: {
        instagram: "seu-usuario"    // ← Seu Instagram
    }
};
```

Salve e F5 no navegador!

---

## 🔄 Fluxo de Trabalho

1. **Editar arquivo** (HTML/CSS/JS)
2. **Salvar** (Ctrl+S)
3. **Atualizar navegador** (F5 ou Ctrl+R)
4. **Ver mudanças em tempo real** ✨

---

## 📂 Estrutura Fácil de Entender

```
site npj/
├── index.html              ← Página HOME
├── pages/
│   ├── galeria.html        ← GALERIA (próximo projeto)
│   ├── sobre-drywall.html
│   ├── historia.html
│   └── contato.html
├── css/
│   └── style.css           ← Estilos (cores, fontes, etc)
├── js/
│   ├── config.js           ⚙️ ALTERE AQUI (nome, telefone, etc)
│   └── script.js
├── assets/
│   └── images/             ← Coloque suas fotos aqui
└── README.md
```

---

## 💡 Dicas para Próximos Projetos

- **Copiar estrutura**: Use `galeria.html` como base para outras páginas
- **Reutilizar CSS**: O `style.css` já tem classes prontas
- **Template pronto**: Todo HTML tem header + footer + container

---

## 🆘 Problemas Comuns

**P: Foto não aparece**  
R: Verifique o caminho: `../assets/images/nome.jpg`

**P: Mudança não apareceu**  
R: Aperte Ctrl+Shift+R (limpa cache)

**P: Estilo diferente**  
R: Edite as classes em `style.css`

---

**Pronto para começar!** Abra a galeria e adicione suas fotos! 📸
