/*
  ============================================================
  EXERCÍCIO 04 — Dashboard KPI · JBS Friboi
  Arquivo: exercicio.js  (versão do ALUNO)
  Nível: ⭐⭐⭐⭐ Avançado
  ============================================================

  SITUAÇÃO-PROBLEMA:
  ───────────────────
  O analista da diretoria JBS precisa de um script que:
  1. Leia os dados dos KPI cards do DOM (data-* e textContent).
  2. Calcule: quantas empresas acima/abaixo da meta?
  3. Identifique qual tem o maior e menor valor.
  4. Gere a análise executiva no rodapé com innerHTML.
  5. Atualize o título do header com textContent.

  TAREFAS:
  ─────────
  1. Selecione todos os .kpi-card.
  2. Para cada card, leia com textContent o nome da empresa
     e exiba no console: "Empresa: X | Valor: Y"
     (use .kpi-empresa e .kpi-valor dentro de cada card)
  3. Conte acima/abaixo usando querySelectorAll('.tendencia-alta').
  4. Encontre o card com maior data-valor usando Array.from + reduce.
  5. Gere análise no #analise-executiva com innerHTML:
     - Destaque o líder de faturamento em <strong>.
     - Liste acima/abaixo da meta.
  6. Atualize o h1 do header com textContent:
     "Dashboard Executivo JBS — [data de hoje]"
  ============================================================
*/

'use strict';

console.log('╔══════════════════════════════════════════╗');
console.log('║  EXERCÍCIO 04 — Dashboard KPI JBS        ║');
console.log('╚══════════════════════════════════════════╝');


// ─────────────────────────────────────────────────────────
// TAREFA 1 e 2 — Leitura dos KPI cards
// ─────────────────────────────────────────────────────────
const cards = document.querySelectorAll('.kpi-card');

console.log('1+2. Dados dos KPI cards:');
cards.forEach(card => {
  const empresa = card.querySelector('.kpi-empresa').textContent; // .kpi-empresa
  const valor   = card.querySelector('.kpi-valor').textContent; // .kpi-valor
  console.log(`  Empresa: ${empresa} | Valor: ${valor}`);
});


// ─────────────────────────────────────────────────────────
// TAREFA 3 — Contar acima/abaixo da meta
// ─────────────────────────────────────────────────────────
const qtdAcima  = document.querySelectorAll('.tendencia-alta').length; // .length de .tendencia-alta
const qtdAbaixo = document.querySelectorAll('.tendencia-queda').length; // .length de .tendencia-queda
console.log('3. Acima da meta:', qtdAcima, '| Abaixo:', qtdAbaixo);


// ─────────────────────────────────────────────────────────
// TAREFA 4 — Maior valor (data-valor como número)
// Dica: use Array.from(cards).reduce(...)
// parseFloat(card.dataset.valor) converte "2400" em 2400
// ─────────────────────────────────────────────────────────
const cardLider = Array.from(cards).reduce((lider, card) => {
  return parseFloat(card.dataset.valor) > parseFloat(lider.dataset.valor) ? card : lider;
});
const nomeLider = cardLider.querySelector('.kpi-empresa').textContent;
console.log('4. Líder de faturamento:', nomeLider);


// ─────────────────────────────────────────────────────────
// TAREFA 5 — Análise executiva com innerHTML
// ✅ Seguro: dados vêm do DOM e de variáveis internas
// ─────────────────────────────────────────────────────────
const analise = document.getElementById('analise-executiva');
analise.innerHTML = `<strong>Líder: ${nomeLider}</strong><br>
Acima da meta: ${qtdAcima} | Abaixo da meta: ${qtdAbaixo}`;

console.log('5. Análise gerada via innerHTML ✅');


// ─────────────────────────────────────────────────────────
// TAREFA 6 — Atualizar header com textContent
// ─────────────────────────────────────────────────────────
const header = document.querySelector('.jbs-header h1');
const dataHoje = new Date().toLocaleDateString('pt-BR');
// Dado interno (data gerada pelo código) → textContent OK
header.textContent = `Dashboard Executivo JBS - ${dataHoje}`; // "Dashboard Executivo JBS — [dataHoje]"
console.log('6. Header atualizado com textContent ✅');
