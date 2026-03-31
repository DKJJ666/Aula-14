# Painel Colaborador J&F — Aula 14

**Disciplina:** DAD 2026 — Desenvolvimento de Aplicações Dinâmicas  
**Aula:** 14 — Manipulação de Conteúdo: textContent, innerText e innerHTML  
**Professor:** Rodolfo Gonçalves da Silva  
**Instituição:** Germinare TECH / Instituto J&F  

---

## Estrutura de Arquivos

```
painel-jf-aula14/
│
├── 01_index.html     ← Estrutura HTML com elementos para Aula 14
├── 02_style.css      ← Estilos com classes para notificações e status
├── 03_script.js      ← Exercício do ALUNO (com PREENCHA_AQUI)
├── 04_gabarito.js    ← Versão do PROFESSOR (tudo resolvido e comentado)
├── 05_conceitos.js   ← Material de apoio: teoria + exemplos avançados
└── README.md         ← Este arquivo
```

---

## Como Usar

### Para o exercício do aluno
1. No final de `01_index.html`, descomente `03_script.js` e comente `04_gabarito.js`
2. Distribua ao aluno: `01_index.html`, `02_style.css` e `03_script.js`
3. O aluno substitui cada `PREENCHA_AQUI` pelo código correto
4. Abre no navegador → F12 → Console → verifica os 10 resultados

### Para a correção com o professor
1. No final de `01_index.html`, certifique-se que `04_gabarito.js` está ativo
2. Abra `01_index.html` no navegador → F12 → Console
3. Todos os 10 seletores são exibidos com explicações detalhadas

### Para consulta de teoria
- Abra `05_conceitos.js` no VS Code como material de referência
- As 6 partes cobrem desde o funcionamento interno do textContent
  até a tabela de decisão com exemplos do Grupo J&F

---

## As 10 Tarefas do Exercício

| # | Propriedade | O que faz | Resultado esperado |
|---|-------------|-----------|-------------------|
| 01 | `textContent` (leitura) | Ler título do painel | `"Painel Colaborador J&F"` |
| 02 | `textContent` (escrita) | Atualizar subtítulo | Texto atualizado na página |
| 03 | `textContent` + `classList` | Status online com cor | Badge verde "● Online" |
| 04 | `textContent` (dado externo) | Saudação com nome | "Bem-vinda, Ana Lima! 👋" |
| 05 | `textContent` vs `innerText` | Diferença com `display:none` | textContent inclui oculto; innerText não |
| 06 | `textContent` (4x em massa) | Preencher métricas | 4 valores exibidos nos cards |
| 07 | `innerHTML` + `.map().join('')` | Gerar lista de notificações | 4 itens renderizados com HTML |
| 08 | `innerHTML` (leitura) | Inspecionar HTML gerado | Primeiros 100 chars do HTML |
| 09 | `textContent` (3x) | Atualizar preços | R$ 14,50 / R$ 9,20 / R$ 7,00 |
| 10 | Conceitual | Articular a regra de ouro | Comentário correto no código |

---

## Conceitos Cobertos

- `textContent`: leitura e escrita de texto puro, seguro para dados externos
- `innerText`: diferença de visibilidade CSS, custo de reflow
- `innerHTML`: renderizar HTML dinâmico com dados internos, risco de XSS
- Regra profissional: dados do usuário → `textContent`; HTML próprio → `innerHTML`
- Técnica `sanitizar()`: DOM-based escaping para uso seguro de innerHTML com dados externos
- Padrão `.map().join('')`: geração eficiente de listas HTML

---

## Commit desta aula

```
feat: manipulação de conteúdo DOM — textContent, innerText e innerHTML
```
