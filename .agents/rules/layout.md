# Regras de Layout e Fluxo de Telas

Este documento define a estrutura visual, a navegação e o comportamento esperado das telas da aplicação de anotações. O layout deve ser sempre **simples, direto e funcional**, utilizando componentes do **daisyUI** e utilitários do **Tailwind CSS** conforme definido em `css.md`.

---

## 1. Estrutura Global da Aplicação

- **Header com título:** a aplicação deve exibir um cabeçalho (`<header>`) no topo com o título do projeto (usando `navbar` do daisyUI).
- **Roteamento centralizado:** o `<router-outlet />` deve ficar dentro de uma área principal (`<main>`) centralizada horizontalmente na aplicação (ex.: container centralizado com `mx-auto` e largura máxima adequada).
- **Simplicidade visual:** evite barras laterais complexas, excesso de ornamentos ou elementos que poluam o fluxo principal.

```html
<!-- Exemplo estrutural do shell principal (app.html) -->
<div class="min-h-screen bg-base-200">
  <header class="navbar bg-base-100 shadow-sm">
    <div class="mx-auto w-full max-w-4xl px-4">
      <a class="text-xl font-bold" routerLink="/">Minhas Anotações</a>
    </div>
  </header>

  <main class="mx-auto w-full max-w-4xl px-4 py-8">
    <router-outlet />
  </main>
</div>
```

---

## 2. Página Home (Listagem de Anotações)

- A página inicial (**Home**) deve listar todas as anotações cadastradas.
- **Acima da listagem**, deve existir um botão claro para **adicionar anotação** (ex.: `btn btn-primary`), que redireciona para a página de criação.
- Quando não houver anotações, exiba uma mensagem simples informando que a lista está vazia (usando o bloco `@empty` do `@for`).

---

## 3. Card de Anotação

- Cada anotação deve ser renderizada dentro de seu próprio componente **`card`** do daisyUI.
- As ações de **Editar** e **Remover** devem estar disponíveis através de botões dentro do próprio card (ex.: na área `card-actions`).
  - **Botão Editar:** navega para a página dedicada com o formulário de edição da respectiva anotação.
  - **Botão Remover:** abre a modal de confirmação de remoção (nunca remove diretamente sem confirmar).

```html
<!-- Exemplo estrutural de card de anotação -->
<article class="card bg-base-100 shadow-sm">
  <div class="card-body">
    <h2 class="card-title">{{ note.title }}</h2>
    <p>{{ note.content }}</p>

    <div class="card-actions justify-end">
      <a class="btn btn-sm btn-outline" [routerLink]="['/notes', note.id, 'edit']">Editar</a>
      <button type="button" class="btn btn-sm btn-error" (click)="openDeleteModal(note)">
        Remover
      </button>
    </div>
  </div>
</article>
```

---

## 4. Páginas de Formulário (Adicionar e Editar)

- **Ação de Adicionar:** deve ser uma **página dedicada** (rota própria) contendo o formulário de criação de anotação.
- **Ação de Editar:** deve ser uma **página dedicada** (rota própria) contendo o formulário preenchido com os dados da anotação selecionada.
- Não implemente criação ou edição dentro de modais ou formulários inline na Home.
- Os formulários devem ser simples e funcionais, com campos bem identificados (componentes `input` / `textarea` do daisyUI) e ações explícitas de **Salvar** e **Cancelar/Voltar** para a Home.

---

## 5. Modal de Confirmação de Remoção

- Ao clicar no botão **Remover** dentro de um card, deve ser aberta uma **modal de confirmação** (usando o componente `modal` do daisyUI).
- A modal deve informar claramente que a anotação será removida e apresentar os botões de **Cancelar** e **Confirmar remoção**.
- A exclusão só deve ser executada após a confirmação explícita na modal.

---

## Checklist Rápido

Antes de concluir qualquer implementação de tela ou fluxo, verifique:

- [ ] Existe uma header no topo com o título da aplicação.
- [ ] O `<router-outlet />` está centralizado no conteúdo principal da aplicação.
- [ ] O layout está simples, limpo e funcional.
- [ ] A Home lista todas as anotações e possui um botão acima da listagem para adicionar uma nova anotação.
- [ ] Cada anotação é exibida dentro de um `card` com botões de **Editar** e **Remover**.
- [ ] Adicionar e editar anotação ocorrem em páginas dedicadas com formulário.
- [ ] Remover anotação abre uma modal de confirmação antes de excluir.
