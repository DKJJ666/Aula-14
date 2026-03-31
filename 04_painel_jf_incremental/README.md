# Painel Colaborador J&F

**Projeto:** DAD 2026 — Desenvolvimento de Aplicações Dinâmicas
**Professor:** Rodolfo Gonçalves da Silva · Germinare TECH / Instituto J&F
**Repositório do aluno:** este projeto cresce da Aula 13 até a Aula 30

---

## O que é este projeto

O Painel Colaborador J&F é um único projeto que você vai evoluir ao longo
de todo o Módulo 2. Cada aula adiciona uma camada nova — você nunca começa
do zero. Ao final da Aula 30, terá uma aplicação completa rodando no GitHub Pages.

---

## Estado atual: após a Aula 14

```
painel-jf/
├── index.html    ← estrutura completa (Aula 13 + Aula 14)
├── style.css     ← estilos acumulados (Aula 13 + Aula 14)
├── script.js     ← exercício com PREENCHA_AQUI
├── gabarito.js   ← resolução comentada (professor)
└── README.md     ← este arquivo
```

---

## O que foi adicionado em cada aula

### Aula 13 — DOM e Seleção de Elementos
- Estrutura semântica inicial (`header`, `section`, `footer`)
- Catálogo de produtos com `data-marca` e classes CSS
- Seção "Sobre o Grupo J&F"
- `script.js` com 10 seletores: `getElementById`, `querySelector`, `querySelectorAll`

**Commit:** `feat: estrutura inicial painel-jf`

---

### Aula 14 — textContent, innerText e innerHTML
O que foi adicionado ao projeto existente:

**No `index.html`:**
- Badge `#status-sistema` no cabeçalho
- Seção `#secao-saudacao` com span `display:none` (demo textContent vs innerText)
- Seção `#secao-metricas` com 4 cards de KPI
- Seção `#secao-notificacoes` preenchida via `innerHTML`
- Tags `<span class="preco-tag">` nos produtos existentes

**No `style.css`:**
- Cabeçalho flex com badge alinhado
- Grid de métricas responsivo
- Cards de notificação com cores por tipo (alerta/info/sucesso)
- Tags de preço

**No `script.js`:**
- 10 tarefas novas adicionadas ao final do arquivo
- Código da Aula 13 preservado acima, intacto

**Commit:** `feat: aula 14 — textContent, innerText e innerHTML no painel`

---

## O que vem nas próximas aulas

| Aula | O que será adicionado ao painel |
|------|---------------------------------|
| 15 | `renderProdutos(array)` — catálogo gerado dinamicamente por `createElement` + `append` |
| 16 | Sistema de abas, dark mode e validação visual com `classList` |
| 17 | Acordeão acessível com `data-*`, `aria-expanded` e `focus()` |
| 18 | Eventos: `click`, `keydown`, `input`, `change` nas seções |
| 19 | Delegação de eventos para a lista de produtos |
| 20 | ES Modules: separação em `data.js`, `render.js`, `main.js` |
| 21–22 | Mini-Projeto Marco 1: Lista de Tarefas completa |
| 23–26 | `localStorage` para persistência de dados |
| 27–30 | APIs do navegador: Geolocation, History, File System |

---

## Commits esperados

```bash
feat: estrutura inicial painel-jf                    # Aula 13
feat: aula 14 — textContent, innerText e innerHTML   # Aula 14
feat: aula 15 — renderProdutos com createElement     # Aula 15
feat: aula 16 — dark mode e sistema de abas          # Aula 16
...
```

---

## Como usar

**Para praticar (aluno):**
1. Certifique-se de que `<script src="script.js"></script>` está ativo no `index.html`
2. Abra o `index.html` no navegador → F12 → Console
3. Substitua os `PREENCHA_AQUI` pelo código correto
4. Nenhum erro vermelho no console = exercício completo

**Para conferir (professor):**
1. Certifique-se de que `<script src="gabarito.js"></script>` está ativo
2. Abra o `index.html` → F12 → Console
3. Todos os logs devem aparecer sem erros
