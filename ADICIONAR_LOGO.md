# 🎨 Como Adicionar Sua Logo

## Passo 1: Salvar a Logo
1. Salve sua logo em alta qualidade (PNG com fundo transparente é melhor)
2. Coloque na pasta: `site npj/assets/images/logo-npj.png`

## Passo 2: Ativar a Logo no Site
Abra o arquivo `index.html` e procure por:
```html
<img src="assets/images/logo-npj.png" alt="NPJ Logo" style="height: 40px; width: auto; display: none;">
```

**Mude `display: none;` para `display: block;`**

Fica assim:
```html
<img src="assets/images/logo-npj.png" alt="NPJ Logo" style="height: 40px; width: auto; display: block;">
```

## Passo 3: Atualizar nas Outras Páginas
Faça o mesmo em:
- `pages/galeria.html`
- `pages/sobre-drywall.html`
- `pages/historia.html`
- `pages/contato.html`

Procure pela mesma linha e mude `display: none;` para `display: block;`

## Pronto!
Salve tudo e F5 no navegador. Sua logo vai aparecer ao lado do nome "NPJ"!

---

## 📐 Ajustar Tamanho (opcional)
Se quiser maior ou menor, mude `height: 40px` para:
- `height: 35px` (menor)
- `height: 50px` (maior)
- `height: 60px` (bem grande)

F5 no navegador para ver!
