# Stack Tecnológica do Projeto

Este projeto utiliza as seguintes tecnologias e versões principais. Todo código gerado, refatorado ou sugerido deve ser compatível com estas versões e suas convenções idiomáticas.

---

## Tecnologias e Versões

| Tecnologia | Versão (`package.json`) | Observações para o Agente |
| :--- | :--- | :--- |
| **Angular** | `^22.2.0` (CLI `^22.2.7`) | Framework principal da aplicação (`@angular/core`, `@angular/common`, `@angular/forms`, `@angular/router`, `@angular/platform-browser`). |
| **TypeScript** | `~6.0.2` | Linguagem principal, com opções estritas habilitadas no `tsconfig.json`. |
| **Tailwind CSS** | `^4.1.12` | Estilização utilitária integrada via `@tailwindcss/postcss` e `@import 'tailwindcss';` em `src/styles.css`. |
| **daisyUI** | `^5.8.3` | Biblioteca de componentes UI sobre Tailwind CSS, configurada via `@plugin "daisyui";` em `src/styles.css`. |
| **RxJS** | `~7.8.0` | Programação reativa baseada em Observables e integração com Signals (`@angular/core/rxjs-interop`). |

---

## Diretrizes por Tecnologia

### Angular 22
- Utilize APIs modernas do Angular 22 (componentes standalone, Signals, `computed`, `@Service()`, `inject()`, control flow nativo `@if` / `@for` / `@switch` e `[(ngModel)]="signal"` conforme `angular-style-guide.md`).
- Respeite as opções de compilação definidas em `tsconfig.json`: `strictInjectionParameters`, `strictInputAccessModifiers` e `enableI18nLegacyMessageIdFormat: false`.

### TypeScript 6
- Escreva código tipado e compatível com `isolatedModules: true`, `noImplicitOverride: true`, `noImplicitReturns: true`, `noPropertyAccessFromIndexSignature: true` e `noFallthroughCasesInSwitch: true` definidos em `tsconfig.json`.
- Evite `any` e respeite o padrão de uma entidade por arquivo.

### Tailwind CSS 4
- A configuração segue o modelo **CSS-first** do Tailwind v4 em `src/styles.css` (`@import 'tailwindcss';`) com PostCSS (`.postcssrc.json`), sem `tailwind.config.js`.
- Utilize utilitários e sintaxe da versão 4 (não utilize sintaxes depreciadas da v3, como diretivas `@tailwind base/components/utilities`).

### daisyUI 5
- O plugin é carregado diretamente em `src/styles.css` com `@plugin "daisyui";`.
- Prefira os componentes e classes semânticas da **v5** (ex.: `btn`, `btn-primary`, `card`, `input`, `badge`, `modal`, cores semânticas como `bg-base-100`, `bg-base-200`, `text-base-content`) combinadas com utilitários do Tailwind CSS 4, evitando CSS customizado desnecessário ou classes exclusivas de versões antigas do daisyUI.

### RxJS 7.8
- Utilize APIs da versão 7.8 (`Observable`, operadores importados de `rxjs`, `firstValueFrom`, `lastValueFrom`) quando lidar com fluxos assíncronos/eventos.
- Na integração entre RxJS e Angular Signals, prefira utilitários de `@angular/core/rxjs-interop` (como `toSignal`, `toObservable` e `takeUntilDestroyed`).
