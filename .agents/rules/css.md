# Regras de Estilização e CSS

Este documento define as convenções obrigatórias de estilização para a aplicação, utilizando **Tailwind CSS 4** e **daisyUI 5**.

---

## 1. Estilização com Tailwind CSS

Sempre utilize as classes utilitárias do **Tailwind CSS** diretamente nos templates HTML para criar e ajustar os estilos da aplicação.

- Evite escrever CSS customizado nos arquivos `.css` dos componentes ou utilizar estilos inline (`style="..."`).
- Utilize os arquivos `.css` apenas quando um comportamento específico não puder ser expresso por utilitários do Tailwind ou componentes do daisyUI.

- **Certo:**

```html
<section class="mx-auto flex max-w-4xl flex-col gap-4 p-6">
  <h1 class="text-2xl font-bold text-slate-900">Minhas Notas</h1>
</section>
```

- **Errado:**

```html
<!-- Evitar estilos inline ou classes CSS manuais para layout/tipografia básica -->
<section class="notes-container" style="padding: 24px; max-width: 896px;">
  <h1 class="notes-title">Minhas Notas</h1>
</section>
```

---

## 2. Efeitos, Animações e Sombras do Tailwind

Utilize os utilitários prontos do Tailwind CSS para animações, transições, sombras, transformações e efeitos visuais, em vez de criar `@keyframes`, `box-shadow` ou `transition` do zero em CSS.

- **Sombras:** `shadow-xs`, `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`.
- **Transições e transformações:** `transition`, `transition-all`, `duration-200`, `ease-in-out`, `hover:-translate-y-0.5`, `hover:scale-105`.
- **Animações:** `animate-spin`, `animate-pulse`, `animate-bounce`, `animate-ping`.

- **Certo:**

```html
<div class="rounded-xl shadow-md transition duration-200 ease-in-out hover:shadow-lg">
  <span class="inline-block size-4 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent"></span>
</div>
```

- **Errado:**

```css
/* Não criar animações e sombras manualmente quando o Tailwind já oferece */
.custom-card {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.2s ease-in-out;
}

@keyframes spin-custom {
  to {
    transform: rotate(360deg);
  }
}
```

---

## 3. Componentes Prontos do daisyUI

Sempre utilize os componentes prontos do **daisyUI 5** em vez de recriar elementos de interface do zero (botões, cards, inputs, modais, badges, alertas, menus, abas, loaders, etc.).

- Combine as classes de componente do daisyUI com utilitários de layout e espaçamento do Tailwind.
- Exemplos comuns: `btn`, `card`, `card-body`, `card-title`, `input`, `textarea`, `select`, `checkbox`, `badge`, `alert`, `modal`, `dropdown`, `navbar`, `tabs`, `loading`, `tooltip`.

- **Certo:**

```html
<div class="card bg-base-100 shadow-md">
  <div class="card-body gap-4">
    <h2 class="card-title">Nova Nota</h2>
    <input type="text" class="input input-bordered w-full" placeholder="Título" />
    <div class="card-actions justify-end">
      <button type="button" class="btn btn-primary">Salvar</button>
    </div>
  </div>
</div>
```

- **Errado:**

```html
<!-- Não recriar botões, inputs ou cards manualmente quando existe componente daisyUI -->
<div class="rounded-lg border border-slate-200 bg-white p-6 shadow-md">
  <input type="text" class="w-full rounded border border-slate-300 px-3 py-2" placeholder="Título" />
  <button type="button" class="rounded bg-blue-600 px-4 py-2 font-medium text-white">
    Salvar
  </button>
</div>
```

---

## 4. Paleta de Cores (Sem Valores Hardcoded)

Sempre utilize a paleta de cores oficial do **Tailwind CSS** (ou os tokens semânticos de tema do daisyUI nos seus componentes). **Nunca** utilize cores hardcoded.

- **Proibido:**
  - Códigos hexadecimais (`#ffffff`, `#0f172a`)
  - Funções CSS de cor (`rgb(...)`, `rgba(...)`, `hsl(...)`, `oklch(...)`)
  - Valores arbitrários com cores no Tailwind (`bg-[#1e293b]`, `text-[#ff0000]`, `border-[rgb(...)]`)
- **Permitido:**
  - Tokens de cor do Tailwind (`bg-slate-900`, `text-slate-100`, `border-indigo-500`, `bg-emerald-500/10`, `text-rose-600`, etc.)
  - Tokens semânticos do daisyUI (`bg-base-100`, `bg-base-200`, `text-base-content`, `btn-primary`, `badge-success`, etc.)

- **Certo:**

```html
<div class="border border-slate-200 bg-slate-50 text-slate-800">
  <span class="text-indigo-600">Destaque</span>
</div>
```

- **Errado:**

```html
<div class="border border-[#e2e8f0] bg-[#f8fafc] text-[#1e293b]">
  <span style="color: #4f46e5;">Destaque</span>
</div>
```

---

## Checklist Rápido

Antes de concluir qualquer alteração visual ou de estilo, verifique:

- [ ] Todos os estilos de layout, espaçamento e tipografia usam classes utilitárias do Tailwind CSS.
- [ ] Animações, transições e sombras utilizam utilitários nativos do Tailwind (sem CSS customizado desnecessário).
- [ ] Elementos de UI (botões, cards, inputs, alertas, modais, badges, etc.) usam componentes prontos do daisyUI.
- [ ] Nenhuma cor está hardcoded (`#...`, `rgb(...)`, `bg-[#...]`, `style="color: ..."`), usando apenas a paleta do Tailwind ou tokens semânticos do daisyUI.
