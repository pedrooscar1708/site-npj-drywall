# 🏗️ Site NPJ Drywall - Portfólio

Seu site de portfólio para apresentar trabalhos em drywall e gesso.

---

## 📁 Estrutura do Projeto

```
site npj/
├── index.html              # Página inicial (HOME) ✅
├── css/
│   └── style.css          # Estilos responsivos
├── js/
│   ├── config.js          # ⚙️ Configurações (ALTERE AQUI!)
│   └── script.js          # Interatividade
├── pages/                 # Próximas páginas (em desenvolvimento)
│   ├── galeria.html       # 2️⃣ Portfólio/Galeria
│   ├── sobre-drywall.html # 3️⃣ Sobre Drywall
│   ├── historia.html      # 4️⃣ Minha Jornada
│   └── contato.html       # 5️⃣ Contato
├── assets/                # Imagens e mídia
│   └── images/
└── README.md              # Este arquivo
```

---

## ⚙️ Como Configurar

### 1️⃣ **Alterar Nome da Empresa**

Abra o arquivo `js/config.js` e mude:

```javascript
const CONFIG = {
    company: {
        name: "NPJ Drywall",    // 👈 MUDE AQUI
        shortName: "NPJ"        // 👈 E AQUI
    },
    contact: {
        phone: "(11) 9999-9999",     // 👈 SEU TELEFONE
        phoneLink: "+5511999999999"  // Sem espaços/parênteses
    },
    social: {
        instagram: "seu-usuario"  // 👈 SEU INSTAGRAM
    }
};
```

**Pronto!** O nome vai aparecer em todo o site automaticamente.

---

## 🚀 Como Rodar Localmente

### Opção 1: Abrir no Navegador (Mais Simples)
```
Clique 2x no arquivo index.html
```

### Opção 2: Usar um Servidor Local
```bash
# Se tiver Python instalado:
python -m http.server 8000

# Se tiver Node.js:
npx http-server

# Depois acesse:
http://localhost:8000
```

---

## 📄 Páginas Planejadas

- ✅ **HOME** - Página inicial com destaque
- ⏳ **GALERIA/PORTFÓLIO** (Próximo passo)
- ⏳ **SOBRE DRYWALL**
- ⏳ **MINHA HISTÓRIA**
- ⏳ **CONTATO**

---

## 🖼️ Como Adicionar Fotos

### Passo 1: Salvar Imagens
Coloque suas fotos em: `assets/images/`

### Passo 2: Adicionar à Página
No HTML, use:
```html
<img src="assets/images/seu-foto.jpg" alt="Descrição do projeto">
```

### Dica de Otimização (SEO):
- Sempre coloque um **alt text** descritivo
- Use nomes de arquivo significativos (`revestimento-sala.jpg` ao invés de `foto1.jpg`)
- Comprima as imagens antes de subir (use TinyPNG.com)

---

## 🎨 Customizar Cores

Abra `css/style.css` e procure por `:root`:

```css
:root {
    --primary: #2563eb;      /* Azul - mude para sua cor */
    --secondary: #f59e0b;    /* Laranja - mude para sua cor */
    --dark: #1f2937;
    --light: #f9fafb;
}
```

Use cores de: https://coolors.co

---

## 🔍 SEO - Aparecer no Google

### Checklist:
- ✅ Meta description adicionada (index.html)
- ✅ Mobile responsivo
- ✅ Título único por página
- ✅ Alt text nas imagens
- ⏳ Criar `sitemap.xml`
- ⏳ Registrar no Google Search Console

### Para Registrar no Google:
1. Ir para: https://search.google.com/search-console
2. Adicionar seu domínio
3. Fazer upload do `sitemap.xml`

---

## 📱 Responsividade - Testado Em:
- ✅ Desktop (1200px+)
- ✅ Tablet (768px)
- ✅ Celular (480px)

Abra no navegador e teste redimensionando!

---

## 🔗 Links Importantes

- **WhatsApp API**: `https://wa.me/5511999999999`
- **Instagram**: `https://instagram.com/seu-usuario`
- **Telefone**: `tel:+5511999999999`

---

## 📊 Performance

- ⚡ Sem dependências externas (HTML/CSS/JS puro)
- ⚡ Carregamento rápido
- ⚡ Otimizado para SEO
- ⚡ Leve (menos de 100KB)

---

## 🛠️ Próximas Etapas

1. ✅ **HOME** - Pronto!
2. 👉 **GALERIA** - Criar página com grid de fotos
3. **Outras páginas** - Conforme necessário
4. **Git** - Fazer primeiro commit
5. **GitHub** - Subir repositório

---

## 📞 Dúvidas?

Se precisar de ajuda, revise:
- O arquivo `config.js` para configurações
- O `index.html` para entender a estrutura
- O `style.css` para customizar visuais

---

**Criado em:** 2026 | **Status:** Em Desenvolvimento 🚀
