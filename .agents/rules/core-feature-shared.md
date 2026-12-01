# Arquitetura Core, Shared e Features

Este documento define a organização de pastas no padrão **core-shared-features** e as regras estritas de dependência entre camadas dentro de `src/app/`. Todas as criações e refatorações de arquivos devem respeitar esta arquitetura.

---

## 1. Estrutura de Pastas

O código da aplicação em `src/app/` deve ser organizado em três pastas principais:

```text
src/app/
├── app.config.ts
├── app.routes.ts
├── core/
├── shared/
└── features/
```

### 1.1 `core/`

Contém recursos essenciais e globais da aplicação usados diretamente em `app.config.ts` ou por outros recursos dentro de `core/`.

Exemplos: `InjectionToken`s globais (como abstrações de `window`/`localStorage`), interceptors, guards globais, handlers de erro, providers de inicialização e serviços centrais registrados na configuração raiz.

### 1.2 `shared/`

Contém recursos reutilizáveis compartilhados entre diferentes `features/` ou consumidos internamente por outros recursos dentro de `shared/`.

Exemplos: componentes de UI genéricos, diretivas, pipes, utilitários, modelos/interfaces e constantes reutilizadas por múltiplas features.

### 1.3 `features/`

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

---

## 2. Regras de Relacionamento e Dependências

As importações entre as camadas devem obedecer estritamente à matriz abaixo:

| Origem \ Destino | `core/` | `shared/` | `features/` |
| :--- | :---: | :---: | :---: |
| **`core/`** | ✅ Permitido | ❌ Proibido | ❌ Proibido |
| **`shared/`** | ✅ Permitido | ✅ Permitido | ❌ Proibido |
| **`features/`** | ✅ Permitido | ✅ Permitido | ✅ Permitido |

### Regras detalhadas

- **`core/`**:
  - **Pode** importar recursos de `core/`.
  - **Não pode** importar ou depender de `shared/` nem de `features/`.
- **`shared/`**:
  - **Pode** importar recursos de `core/` e de `shared/`.
  - **Não pode** importar ou depender de `features/`.
- **`features/`**:
  - **Pode** importar recursos de `core/`, `shared/` e de outras `features/`.

### Exemplos

- **Certo:**
  - `src/app/core/services/auth.service.ts` importa de `src/app/core/tokens/local-storage.token.ts` (`core` -> `core`).
  - `src/app/shared/components/header/header.ts` importa de `src/app/core/services/auth.service.ts` (`shared` -> `core`) e de `src/app/shared/pipes/...` (`shared` -> `shared`).
  - `src/app/features/notes/pages/notes-list/notes-list.ts` importa de `src/app/core/...`, `src/app/shared/...` e, quando necessário, de `src/app/features/tags/...` (`features` -> `core`, `shared`, `features`).

- **Errado:**
  - Qualquer arquivo em `core/` importando de `shared/` ou `features/`.
  - Qualquer arquivo em `shared/` importando de `features/`.
  - Importar componentes ou rotas de uma feature de forma eager em `app.routes.ts` sem lazy loading (`loadChildren` / `loadComponent`).

---

## 3. Critério de Alocação de Novos Arquivos

Ao criar um novo recurso, decida sua pasta seguindo esta ordem:

1. É usado diretamente em `app.config.ts` ou apenas por outros itens de `core/`? -> **`core/`**.
2. É reutilizável por duas ou mais features (ou usado apenas por itens de `shared/`) e não depende de nenhuma feature? -> **`shared/`**.
3. Pertence a um domínio funcional da aplicação carregado por rota lazy? -> **`features/<nome-da-feature>/`**.

---

## Checklist Rápido

Antes de concluir qualquer criação ou movimentação de arquivos, verifique:

- [ ] Os novos arquivos estão alocados corretamente em `core/`, `shared/` ou `features/`.
- [ ] Nenhum arquivo em `core/` importa de `shared/` ou `features/`.
- [ ] Nenhum arquivo em `shared/` importa de `features/`.
- [ ] Recursos de `features/` são carregados via lazy loading nas rotas.
