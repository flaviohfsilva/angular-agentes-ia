# Angular Style Guide

Este documento define as convenções obrigatórias de arquitetura, organização de arquivos, TypeScript, Angular e templates HTML para este projeto. Todas as regras abaixo devem ser seguidas estritamente ao criar ou modificar código.

---

## 1. Organização de Arquivos e Entidades

### 1.1 Uma entidade por arquivo

Cada arquivo `.ts` deve conter e exportar **apenas uma única entidade** (um componente, um serviço, um pipe, uma diretiva, uma interface, um `type`, um `enum`, um `InjectionToken` ou uma constante), facilitando a leitura, os imports e a manutenção.

- **Certo:** um arquivo dedicado para cada entidade:
  - `src/app/models/note.interface.ts` -> exporta apenas `interface Note`
  - `src/app/types/note-status.type.ts` -> exporta apenas `type NoteStatus`
  - `src/app/constants/notes-storage-key.constant.ts` -> exporta apenas `const NOTES_STORAGE_KEY`
  - `src/app/tokens/local-storage.token.ts` -> exporta apenas `const LOCAL_STORAGE`
- **Errado:** declarar múltiplas interfaces, types, classes ou constantes no mesmo arquivo (ex.: `models.ts` com várias interfaces e constantes juntas).

### 1.2 Separar constantes de interfaces e types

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

---

## 2. Componentes

### 2.1 Sempre usar arquivo de template próprio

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

---

## 3. Serviços e Injeção de Dependências

### 3.1 Usar `@Service` ao invés de `@Injectable`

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

### 3.2 Abstrair recursos da `window` em um `InjectionToken`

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

---

## 4. Signals e Estado Reativo

### 4.1 Usar `computed` ao invés de `signal.asReadonly()`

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

---

## 5. Templates HTML

### 5.1 Usar `[class]` ao invés de `[ngClass]`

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

### 5.2 Usar `@for`, `@if` e `@switch` ao invés de `*ngFor`, `*ngIf` e `*ngSwitch`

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

### 5.3 Usar `[(ngModel)]="signal"` ao invés de `[ngModel]` + `(ngModelChange)`

Ao vincular um `WritableSignal` com `ngModel`, utilize o two-way binding diretamente sobre a referência do signal (`[(ngModel)]="meuSignal"`), sem invocar o signal e sem separar manualmente em `[ngModel]` e `(ngModelChange)`.

- **Certo:**

```html
<input type="text" name="title" [(ngModel)]="title" />
```

- **Errado:**

```html
<input type="text" name="title" [ngModel]="title()" (ngModelChange)="title.set($event)" />
```

---

## Checklist Rápido

Antes de concluir qualquer alteração em código Angular, verifique:

- [ ] Cada arquivo `.ts` exporta apenas uma única entidade.
- [ ] Constantes estão separadas de interfaces e `type`s.
- [ ] Todos os componentes usam `templateUrl` com arquivo `.html` próprio (sem `template` inline).
- [ ] Todos os serviços usam `@Service` de `@angular/core` (sem `@Injectable`).
- [ ] Signals somente leitura são expostos via `computed(() => ...)` (sem `.asReadonly()`).
- [ ] Recursos de `window` (como `localStorage`) estão abstraídos em `InjectionToken`.
- [ ] Templates usam `[class]` (sem `[ngClass]`).
- [ ] Templates usam `@if`, `@for` e `@switch` (sem `*ngIf`, `*ngFor`, `*ngSwitch`).
- [ ] Two-way binding com signals usa `[(ngModel)]="signal"` (sem `[ngModel]="signal()" (ngModelChange)="signal.set($event)"`).
