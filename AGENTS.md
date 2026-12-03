# AGENTS.md

## Missão do Projeto

Criar uma aplicação para gerenciar anotações (listar, criar, editar e remover anotações de forma simples e funcional).

## Stack Tecnológica do Projeto

Tecnologias e versões principais do projeto. Todo código gerado, refatorado ou sugerido deve ser compatível com estas versões e suas convenções idiomáticas.

### Tecnologias e Versões

| Tecnologia | Versão (`package.json`) | Observações para o Agente |
| :--- | :--- | :--- |
| **Angular** | `^22.2.0` (CLI `^22.2.7`) | Framework principal da aplicação (`@angular/core`, `@angular/common`, `@angular/forms`, `@angular/router`, `@angular/platform-browser`). |
| **TypeScript** | `~6.0.2` | Linguagem principal, com opções estritas habilitadas no `tsconfig.json`. |
| **Tailwind CSS** | `^4.1.12` | Estilização utilitária integrada via `@tailwindcss/postcss` e `@import 'tailwindcss';` em `src/styles.css`. |
| **daisyUI** | `^5.8.3` | Biblioteca de componentes UI sobre Tailwind CSS, configurada via `@plugin "daisyui";` em `src/styles.css`. |
| **RxJS** | `~7.8.0` | Programação reativa baseada em Observables e integração com Signals (`@angular/core/rxjs-interop`). |

### Diretrizes por Tecnologia

#### Angular 22
- Utilize APIs modernas do Angular 22 (componentes standalone, Signals, `computed`, `@Service()`, `inject()`, control flow nativo `@if` / `@for` / `@switch` e `[(ngModel)]="signal"` conforme o Angular Style Guide abaixo).
- Respeite as opções de compilação definidas em `tsconfig.json`: `strictInjectionParameters`, `strictInputAccessModifiers` e `enableI18nLegacyMessageIdFormat: false`.

#### TypeScript 6
- Escreva código tipado e compatível com `isolatedModules: true`, `noImplicitOverride: true`, `noImplicitReturns: true`, `noPropertyAccessFromIndexSignature: true` e `noFallthroughCasesInSwitch: true` definidos em `tsconfig.json`.
- Evite `any` e respeite o padrão de uma entidade por arquivo.

#### Tailwind CSS 4
- A configuração segue o modelo **CSS-first** do Tailwind v4 em `src/styles.css` (`@import 'tailwindcss';`) com PostCSS (`.postcssrc.json`), sem `tailwind.config.js`.
- Utilize utilitários e sintaxe da versão 4 (não utilize sintaxes depreciadas da v3, como diretivas `@tailwind base/components/utilities`).

#### daisyUI 5
- O plugin é carregado diretamente em `src/styles.css` com `@plugin "daisyui";`.
- Prefira os componentes e classes semânticas da **v5** (ex.: `btn`, `btn-primary`, `card`, `input`, `badge`, `modal`, cores semânticas como `bg-base-100`, `bg-base-200`, `text-base-content`) combinadas com utilitários do Tailwind CSS 4, evitando CSS customizado desnecessário ou classes exclusivas de versões antigas do daisyUI.

#### RxJS 7.8
- Utilize APIs da versão 7.8 (`Observable`, operadores importados de `rxjs`, `firstValueFrom`, `lastValueFrom`) quando lidar com fluxos assíncronos/eventos.
- Na integração entre RxJS e Angular Signals, prefira utilitários de `@angular/core/rxjs-interop` (como `toSignal`, `toObservable` e `takeUntilDestroyed`).

## Arquitetura Core, Shared e Features

Organização de pastas no padrão **core-shared-features** e regras estritas de dependência entre camadas dentro de `src/app/`.

### 1. Estrutura de Pastas

O código da aplicação em `src/app/` deve ser organizado em três pastas principais:

```text
src/app/
├── app.config.ts
├── app.routes.ts
├── core/
├── shared/
└── features/
```

#### 1.1 `core/`

Contém recursos essenciais e globais da aplicação usados diretamente em `app.config.ts` ou por outros recursos dentro de `core/`.

Exemplos: `InjectionToken`s globais (como abstrações de `window`/`localStorage`), interceptors, guards globais, handlers de erro, providers de inicialização e serviços centrais registrados na configuração raiz.

#### 1.2 `shared/`

Contém recursos reutilizáveis compartilhados entre diferentes `features/` ou consumidos internamente por outros recursos dentro de `shared/`.

Exemplos: componentes de UI genéricos, diretivas, pipes, utilitários, modelos/interfaces e constantes reutilizadas por múltiplas features.

#### 1.3 `features/`

Contém os módulos/domínios funcionais do projeto, cada um encapsulando suas próprias rotas, componentes, serviços, modelos e estados específicos, carregados via **lazy loading** (por exemplo, com `loadChildren` ou `loadComponent` em `app.routes.ts`).

```ts
// app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'notes',
    loadChildren: () => import('./features/notes/notes.routes').then((m) => m.NOTES_ROUTES),
  },
];
```

### 2. Regras de Relacionamento e Dependências

As importações entre as camadas devem obedecer estritamente à matriz abaixo:

| Origem \ Destino | `core/` | `shared/` | `features/` |
| :--- | :---: | :---: | :---: |
| **`core/`** | ✅ Permitido | ❌ Proibido | ❌ Proibido |
| **`shared/`** | ✅ Permitido | ✅ Permitido | ❌ Proibido |
| **`features/`** | ✅ Permitido | ✅ Permitido | ✅ Permitido |

#### Regras detalhadas

- **`core/`**:
  - **Pode** importar recursos de `core/`.
  - **Não pode** importar ou depender de `shared/` nem de `features/`.
- **`shared/`**:
  - **Pode** importar recursos de `core/` e de `shared/`.
  - **Não pode** importar ou depender de `features/`.
- **`features/`**:
  - **Pode** importar recursos de `core/`, `shared/` e de outras `features/`.

#### Exemplos

- **Certo:**
  - `src/app/core/services/auth.service.ts` importa de `src/app/core/tokens/local-storage.token.ts` (`core` -> `core`).
  - `src/app/shared/components/header/header.ts` importa de `src/app/core/services/auth.service.ts` (`shared` -> `core`) e de `src/app/shared/pipes/...` (`shared` -> `shared`).
  - `src/app/features/notes/pages/notes-list/notes-list.ts` importa de `src/app/core/...`, `src/app/shared/...` e, quando necessário, de `src/app/features/tags/...` (`features` -> `core`, `shared`, `features`).

- **Errado:**
  - Qualquer arquivo em `core/` importando de `shared/` ou `features/`.
  - Qualquer arquivo em `shared/` importando de `features/`.
  - Importar componentes ou rotas de uma feature de forma eager em `app.routes.ts` sem lazy loading (`loadChildren` / `loadComponent`).

### 3. Critério de Alocação de Novos Arquivos

Ao criar um novo recurso, decida sua pasta seguindo esta ordem:

1. É usado diretamente em `app.config.ts` ou apenas por outros itens de `core/`? -> **`core/`**.
2. É reutilizável por duas ou mais features (ou usado apenas por itens de `shared/`) e não depende de nenhuma feature? -> **`shared/`**.
3. Pertence a um domínio funcional da aplicação carregado por rota lazy? -> **`features/<nome-da-feature>/`**.

### Checklist Rápido (Arquitetura)

- [ ] Os novos arquivos estão alocados corretamente em `core/`, `shared/` ou `features/`.
- [ ] Nenhum arquivo em `core/` importa de `shared/` ou `features/`.
- [ ] Nenhum arquivo em `shared/` importa de `features/`.
- [ ] Recursos de `features/` são carregados via lazy loading nas rotas.

## Angular Style Guide

Convenções obrigatórias de arquitetura, organização de arquivos, TypeScript, Angular e templates HTML.

### 1. Organização de Arquivos e Entidades

#### 1.1 Uma entidade por arquivo

Cada arquivo `.ts` deve conter e exportar **apenas uma única entidade** (um componente, um serviço, um pipe, uma diretiva, uma interface, um `type`, um `enum`, um `InjectionToken` ou uma constante), facilitando a leitura, os imports e a manutenção.

- **Certo:** um arquivo dedicado para cada entidade:
  - `src/app/models/note.interface.ts` -> exporta apenas `interface Note`
  - `src/app/types/note-status.type.ts` -> exporta apenas `type NoteStatus`
  - `src/app/constants/notes-storage-key.constant.ts` -> exporta apenas `const NOTES_STORAGE_KEY`
  - `src/app/tokens/local-storage.token.ts` -> exporta apenas `const LOCAL_STORAGE`
- **Errado:** declarar múltiplas interfaces, types, classes ou constantes no mesmo arquivo (ex.: `models.ts` com várias interfaces e constantes juntas).

#### 1.2 Separar constantes de interfaces e types

Constantes (`const`) **nunca** devem ser declaradas no mesmo arquivo que `interface` ou `type`.

- **Certo:**

```ts
// note.interface.ts
export interface Note {
  id: string;
  title: string;
}
```

```ts
// default-note-title.constant.ts
export const DEFAULT_NOTE_TITLE = 'Nova nota';
```

- **Errado:**

```ts
// note.ts (mistura interface/type com constante e múltiplas entidades)
export const DEFAULT_NOTE_TITLE = 'Nova nota';

export type NoteId = string;

export interface Note {
  id: NoteId;
  title: string;
}
```

### 2. Componentes

#### 2.1 Sempre usar arquivo de template próprio

Componentes devem possuir um arquivo HTML dedicado referenciado via `templateUrl`. **Nunca** crie componentes com template inline (`template: \`...\``).

- **Certo:**

```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-notes',
  imports: [],
  templateUrl: './notes.html',
  styleUrl: './notes.css',
})
export class Notes {}
```

- **Errado:**

```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-notes',
  imports: [],
  template: `<h1>Notas</h1>`,
})
export class Notes {}
```

### 3. Serviços e Injeção de Dependências

#### 3.1 Usar `@Service` ao invés de `@Injectable`

Todo serviço Angular deve usar o decorator `@Service` importado de `@angular/core`, em substituição a `@Injectable()` / `@Injectable({ providedIn: 'root' })`.

- `@Service()` já registra o serviço automaticamente no sistema de injeção de dependência (`autoProvided: true` por padrão).
- Caso um serviço não deva ser provido automaticamente na raiz, utilize `@Service({ autoProvided: false })`.

- **Certo:**

```ts
import { Service } from '@angular/core';

@Service()
export class NotesService {}
```

- **Errado:**

```ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NotesService {}
```

#### 3.2 Abstrair recursos da `window` em um `InjectionToken`

**Nunca** acesse diretamente objetos ou APIs globais da `window` (como `localStorage`, `sessionStorage`, `window.location`, `navigator`, `matchMedia`, etc.) dentro de componentes ou serviços.

Sempre abstraia esses recursos em um `InjectionToken` dedicado (em seu próprio arquivo) e injete-o com `inject(...)`.

- **Certo:**

```ts
// local-storage.token.ts
import { InjectionToken } from '@angular/core';

export const LOCAL_STORAGE = new InjectionToken<Storage>('LOCAL_STORAGE', {
  providedIn: 'root',
  factory: () => window.localStorage,
});
```

```ts
// notes-storage.service.ts
import { inject, Service } from '@angular/core';
import { LOCAL_STORAGE } from '../tokens/local-storage.token';

@Service()
export class NotesStorageService {
  private readonly storage = inject(LOCAL_STORAGE);

  getItem(key: string): string | null {
    return this.storage.getItem(key);
  }
}
```

- **Errado:**

```ts
import { Service } from '@angular/core';

@Service()
export class NotesStorageService {
  getItem(key: string): string | null {
    return window.localStorage.getItem(key);
  }
}
```

### 4. Signals e Estado Reativo

#### 4.1 Usar `computed` ao invés de `signal.asReadonly()`

Para expor um estado reativo somente leitura derivado de um `signal` privado, utilize `computed(() => this.meuSignal())` em vez de `this.meuSignal.asReadonly()`.

- **Certo:**

```ts
import { computed, Service, signal } from '@angular/core';

@Service()
export class NotesStateService {
  private readonly _selectedNoteId = signal<string | null>(null);
  readonly selectedNoteId = computed(() => this._selectedNoteId());
}
```

- **Errado:**

```ts
import { Service, signal } from '@angular/core';

@Service()
export class NotesStateService {
  private readonly _selectedNoteId = signal<string | null>(null);
  readonly selectedNoteId = this._selectedNoteId.asReadonly();
}
```

### 5. Templates HTML

#### 5.1 Usar `[class]` ao invés de `[ngClass]`

Para aplicar classes CSS dinamicamente, utilize o binding nativo `[class]` (ou `[class.nome-da-classe]`) em vez da diretiva `[ngClass]`. Não importe `NgClass`.

- **Certo:**

```html
<button type="button" [class.btn-active]="isSelected()">Selecionar</button>

<div [class]="{ 'card-highlight': isHighlighted(), 'opacity-50': isDisabled() }">...</div>
```

- **Errado:**

```html
<button type="button" [ngClass]="{ 'btn-active': isSelected() }">Selecionar</button>
```

#### 5.2 Usar `@for`, `@if` e `@switch` ao invés de `*ngFor`, `*ngIf` e `*ngSwitch`

Utilize exclusivamente a sintaxe nativa de control flow do Angular (`@if`, `@else`, `@for`, `@empty`, `@switch`, `@case`, `@default`). Nunca utilize `*ngIf`, `*ngFor` ou `*ngSwitch`, nem importe `NgIf`, `NgFor`, `NgSwitch` ou `CommonModule` para controle de fluxo.

No `@for`, sempre informe a expressão `track`.

- **Certo:**

```html
@if (isLoading()) {
  <p>Carregando...</p>
} @else {
  @for (note of notes(); track note.id) {
    <article>
      @switch (note.status) {
        @case ('archived') {
          <span>Arquivada</span>
        }
        @default {
          <span>Ativa</span>
        }
      }
    </article>
  } @empty {
    <p>Nenhuma nota encontrada.</p>
  }
}
```

- **Errado:**

```html
<p *ngIf="isLoading()">Carregando...</p>
<article *ngFor="let note of notes()">
  <div [ngSwitch]="note.status">
    <span *ngSwitchCase="'archived'">Arquivada</span>
    <span *ngSwitchDefault>Ativa</span>
  </div>
</article>
```

#### 5.3 Usar `[(ngModel)]="signal"` ao invés de `[ngModel]` + `(ngModelChange)`

Ao vincular um `WritableSignal` com `ngModel`, utilize o two-way binding diretamente sobre a referência do signal (`[(ngModel)]="meuSignal"`), sem invocar o signal e sem separar manualmente em `[ngModel]` e `(ngModelChange)`.

- **Certo:**

```html
<input type="text" name="title" [(ngModel)]="title" />
```

- **Errado:**

```html
<input type="text" name="title" [ngModel]="title()" (ngModelChange)="title.set($event)" />
```

### Checklist Rápido (Angular Style Guide)

- [ ] Cada arquivo `.ts` exporta apenas uma única entidade.
- [ ] Constantes estão separadas de interfaces e `type`s.
- [ ] Todos os componentes usam `templateUrl` com arquivo `.html` próprio (sem `template` inline).
- [ ] Todos os serviços usam `@Service` de `@angular/core` (sem `@Injectable`).
- [ ] Signals somente leitura são expostos via `computed(() => ...)` (sem `.asReadonly()`).
- [ ] Recursos de `window` (como `localStorage`) estão abstraídos em `InjectionToken`.
- [ ] Templates usam `[class]` (sem `[ngClass]`).
- [ ] Templates usam `@if`, `@for` e `@switch` (sem `*ngIf`, `*ngFor`, `*ngSwitch`).
- [ ] Two-way binding com signals usa `[(ngModel)]="signal"` (sem `[ngModel]="signal()" (ngModelChange)="signal.set($event)"`).

## Regras de Estilização e CSS

Convenções obrigatórias de estilização utilizando **Tailwind CSS 4** e **daisyUI 5**.

### 1. Estilização com Tailwind CSS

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

### 2. Efeitos, Animações e Sombras do Tailwind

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

### 3. Componentes Prontos do daisyUI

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

### 4. Paleta de Cores (Sem Valores Hardcoded)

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

### Checklist Rápido (CSS)

- [ ] Todos os estilos de layout, espaçamento e tipografia usam classes utilitárias do Tailwind CSS.
- [ ] Animações, transições e sombras utilizam utilitários nativos do Tailwind (sem CSS customizado desnecessário).
- [ ] Elementos de UI (botões, cards, inputs, alertas, modais, badges, etc.) usam componentes prontos do daisyUI.
- [ ] Nenhuma cor está hardcoded (`#...`, `rgb(...)`, `bg-[#...]`, `style="color: ..."`), usando apenas a paleta do Tailwind ou tokens semânticos do daisyUI.

## Regras de Layout e Fluxo de Telas

Estrutura visual, navegação e comportamento das telas da aplicação de anotações. O layout deve ser **simples, direto e funcional**, utilizando componentes do **daisyUI** e utilitários do **Tailwind CSS**.

### 1. Estrutura Global da Aplicação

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

### 2. Página Home (Listagem de Anotações)

- A página inicial (**Home**) deve listar todas as anotações cadastradas.
- **Acima da listagem**, deve existir um botão claro para **adicionar anotação** (ex.: `btn btn-primary`), que redireciona para a página de criação.
- Quando não houver anotações, exiba uma mensagem simples informando que a lista está vazia (usando o bloco `@empty` do `@for`).

### 3. Card de Anotação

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

### 4. Páginas de Formulário (Adicionar e Editar)

- **Ação de Adicionar:** deve ser uma **página dedicada** (rota própria) contendo o formulário de criação de anotação.
- **Ação de Editar:** deve ser uma **página dedicada** (rota própria) contendo o formulário preenchido com os dados da anotação selecionada.
- Não implemente criação ou edição dentro de modais ou formulários inline na Home.
- Os formulários devem ser simples e funcionais, com campos bem identificados (componentes `input` / `textarea` do daisyUI) e ações explícitas de **Salvar** e **Cancelar/Voltar** para a Home.

### 5. Modal de Confirmação de Remoção

- Ao clicar no botão **Remover** dentro de um card, deve ser aberta uma **modal de confirmação** (usando o componente `modal` do daisyUI).
- A modal deve informar claramente que a anotação será removida e apresentar os botões de **Cancelar** e **Confirmar remoção**.
- A exclusão só deve ser executada após a confirmação explícita na modal.

### Checklist Rápido (Layout)

- [ ] Existe uma header no topo com o título da aplicação.
- [ ] O `<router-outlet />` está centralizado no conteúdo principal da aplicação.
- [ ] O layout está simples, limpo e funcional.
- [ ] A Home lista todas as anotações e possui um botão acima da listagem para adicionar uma nova anotação.
- [ ] Cada anotação é exibida dentro de um `card` com botões de **Editar** e **Remover**.
- [ ] Adicionar e editar anotação ocorrem em páginas dedicadas com formulário.
- [ ] Remover anotação abre uma modal de confirmação antes de excluir.
