# Exercícios Extras — Aula 14: Manipulação de Conteúdo DOM
**Disciplina:** DAD 2026 — Desenvolvimento de Aplicações Dinâmicas  
**Professor:** Rodolfo Gonçalves da Silva · Germinare TECH / Instituto J&F

> ⚠️ Estes exercícios são **não obrigatórios**.  
> Foram criados para quem quer ir além — praticar mais, testar limites, preparar o próximo nível.  
> Cada exercício tem sua própria situação-problema, arquivos separados e gabarito comentado.

---

## Estrutura de Pastas

```
exercicios-extras-aula14/
│
├── ex01-placar/            ← Nível 1 · Placar de Transações Banco Original
│   ├── index.html
│   ├── style.css
│   ├── exercicio.js        ← arquivo do aluno
│   └── gabarito.js         ← resolução comentada (professor)
│
├── ex02-cardapio-dinamico/ ← Nível 2 · Cardápio Dinâmico Seara
│   ├── index.html
│   ├── style.css
│   ├── exercicio.js
│   └── gabarito.js
│
├── ex03-colaboradores/     ← Nível 3 · Painel de Colaboradores Germinare
│   ├── index.html
│   ├── style.css
│   ├── exercicio.js
│   └── gabarito.js
│
├── ex04-dashboard/         ← Nível 4 · Dashboard KPI JBS
│   ├── index.html
│   ├── style.css
│   ├── exercicio.js
│   └── gabarito.js
│
└── ex05-formulario/        ← Nível 5 · Formulário de Candidatura com XSS Safe
    ├── index.html
    ├── style.css
    ├── exercicio.js
    └── gabarito.js
```

---

## Os 5 Exercícios

| # | Título | Contexto J&F | Conceitos Praticados | Nível |
|---|--------|-------------|----------------------|-------|
| 01 | Placar de Transações | Banco Original | `textContent` leitura e escrita, dado externo seguro | ⭐ Iniciante |
| 02 | Cardápio Dinâmico | Seara | `innerHTML` com array de dados, `.map().join('')` | ⭐⭐ Básico |
| 03 | Painel de Colaboradores | Germinare | `textContent` vs `innerHTML`, `innerText` com elementos ocultos | ⭐⭐⭐ Intermediário |
| 04 | Dashboard KPI | JBS Friboi | Combinação textContent + innerHTML + leitura de conteúdo DOM | ⭐⭐⭐⭐ Avançado |
| 05 | Formulário XSS-Safe | Banco Original | Regra profissional completa, prevenção XSS, comentários técnicos | ⭐⭐⭐⭐⭐ Desafio |

---

## Como usar

1. Abra a pasta do exercício no VS Code.
2. Leia o `index.html` — entenda a estrutura antes de codar.
3. Abra o `exercicio.js` — leia as instruções de cada tarefa.
4. Ative o `exercicio.js` no `index.html` (verifique o `<script src="...">` no final do body).
5. Abra o `index.html` no navegador → F12 → Console.
6. Resolva. Quando travar, use o `gabarito.js` como referência.

> **Dica de ouro:** antes de escrever qualquer linha, tente responder:  
> "Este dado vem do usuário ou de dados que eu mesmo gerei?"  
> Se vem do usuário → `textContent`. Se é HTML interno → `innerHTML`.
