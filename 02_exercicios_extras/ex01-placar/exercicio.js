/*
  ============================================================
  EXERCÍCIO 01 — Painel de Transações · Banco Original
  Arquivo: exercicio.js  (versão do ALUNO)
  Nível: ⭐ Iniciante
  ============================================================

  SITUAÇÃO-PROBLEMA:
  ───────────────────
  O gerente do Banco Original abriu um chamado:

    "Preciso de um script que leia o painel e me responda
     no Console:
     1. Qual é o título atual do painel?
     2. Quantas transações existem no total?
     3. Quantas são créditos? Quantas são débitos?
     4. Qual é a descrição da PRIMEIRA transação?
     5. Qual transação tem status 'alerta'?
        (exibir descrição e valor do data-valor)
     6. Usando data-valor de cada .transacao, calcule
        o volume total processado (soma de todos os valores).
     7. Atualizar os 4 placares e o status do sistema."

  COMO RESOLVER:
  ───────────────
  - Substitua cada "PREENCHA_AQUI" pelo código correto.
  - Abra o index.html → F12 → Console → verifique o output.
  - ANTES de codar: inspecione o HTML com F12 → Elements.

  DICA GERAL:
  ────────────
  Observe os atributos data-* em cada <li class="transacao">:
  data-tipo, data-valor, data-hora, data-conta.
  Use seletor de atributo: [data-tipo='credito']
  ============================================================
*/

'use strict';

// console.log('╔══════════════════════════════════════════╗');
// console.log('║  EXERCÍCIO 01 — Painel Banco Original    ║');
// console.log('╚══════════════════════════════════════════╝');


// ─────────────────────────────────────────────────────────
// TAREFA 1
// Selecione o elemento com id="titulo-painel".
// Exiba seu textContent no console.
// Esperado: "Painel de Operações"
// ─────────────────────────────────────────────────────────
const tituloPainel = document.getElementById('titulo-painel'); // getElementById
console.log('1.', tituloPainel.textContent);


// ─────────────────────────────────────────────────────────
// TAREFA 2 e 3
// Selecione TODAS as .transacao → total.
// Selecione as de data-tipo="credito" e data-tipo="debito".
// Dica: [data-tipo='credito'] → seletor de atributo
// Esperado: 6 total · 3 créditos · 3 débitos
// ─────────────────────────────────────────────────────────
const todasTransacoes = document.querySelectorAll('.transacao'); // querySelectorAll('.transacao')
const creditos        = document.querySelectorAll("[data-tipo='credito']");
const debitos         = document.querySelectorAll("[data-tipo='debito']");

console.log('2. Total de transações:', todasTransacoes.length);
console.log('3. Créditos:', creditos.length, '· Débitos:', debitos.length);


// ─────────────────────────────────────────────────────────
// TAREFA 4
// Selecione a PRIMEIRA .transacao e exiba sua descrição.
// Busque .trans-descricao DENTRO dela com .querySelector().
// Dica: 'li.transacao:first-child'
// Esperado: "Depósito PIX — Seara Alimentos"
// ─────────────────────────────────────────────────────────
const primeiraTransacao = todasTransacoes[0];
console.log('4. Primeira transação:',
  primeiraTransacao.querySelector('.trans-descricao').textContent.trim());


// ─────────────────────────────────────────────────────────
// TAREFA 5
// Selecione a transação com classe "alerta".
// Dica: seletor combinado '.transacao.alerta' (sem espaço)
// Exiba: descrição (.trans-descricao) e o data-valor.
// Esperado: "Transferência acima do limite — Flora S.A." · 52000
// ─────────────────────────────────────────────────────────
const transacaoAlerta = document.querySelector('.transacao.alerta');

console.log('5. Transação em alerta:');
console.log('   Descrição:', transacaoAlerta.querySelector('.trans-descricao').textContent.trim());
console.log('   data-valor:', transacaoAlerta.dataset.valor);


// ─────────────────────────────────────────────────────────
// TAREFA 6
// Calcule o volume total somando data-valor de cada transação.
//   a) Array.from(todasTransacoes)
//   b) .reduce((acc, t) => acc + parseFloat(t.dataset.valor), 0)
//   c) .toFixed(2) para 2 casas decimais
// Esperado: "54866.30"
// ─────────────────────────────────────────────────────────
const volumeTotal = Array.from(todasTransacoes).reduce((acc, t) => {
  return acc + parseFloat(t.dataset.valor || '0');
}, 0);

console.log('6. Volume total: R$', volumeTotal.toFixed(2));


// ─────────────────────────────────────────────────────────
// TAREFA 7
// Atualize os placares e o status com textContent.
// Use .textContent = '...' em cada elemento.
// ⚠️ Comente o motivo de usar textContent em cada linha.
//
// #total-transacoes → "6 transações"
// #total-creditos   → "3"
// #total-debitos    → "3"
// #volume-total     → "R$ 54.866,30"
// #status-sistema   → "✅ Sistema online — dados atualizados"
// ─────────────────────────────────────────────────────────
const elTotal    = document.getElementById('total-transacoes');
const elCreditos = document.getElementById('total-creditos');
const elDebitos  = document.getElementById('total-debitos');
const elVolume   = document.getElementById('volume-total');
const elStatus   = document.getElementById('status-sistema');

/* complete as 5 atribuições com .textContent = '...' */
elTotal.textContent = '6 transações';
elCreditos.textContent = '3';
elDebitos.textContent = '3';
elVolume.textContent = 'R$ 54.866,30';
elStatus.textContent = '✅ Sistema online — dados atualizados';

console.log('7. Placares atualizados ✅');


// ─────────────────────────────────────────────────────────
// TAREFA 8
// Ao clicar em #btn-saudacao:
//   a) Leia .value do input #nome-gerente + .trim()
//   b) Se vazio → "Informe o nome do gerente."
//   c) Se preenchido → "Bom dia, [nome]! Sistema monitorado."
//      em #saudacao-personalizada
//
// ⚠️ OBRIGATÓRIO: textContent — NUNCA innerHTML.
// Motivo: nome vem do usuário → dado externo → risco XSS.
// ─────────────────────────────────────────────────────────
const btnSaudacao = document.getElementById('btn-saudacao');
const inputNome   = document.getElementById('nome-gerente');
const elSaudacao  = document.getElementById('saudacao-personalizada');

btnSaudacao.addEventListener('click', () => {
  const nome = inputNome.value.trim();

  if (!nome) { // !nome
    elSaudacao.textContent = 'Informe o nome do gerente.';
  } else {
    // Dado do usuário → textContent (nunca innerHTML — risco XSS)
    elSaudacao.textContent = "Bom dia, " + nome + "! Sistema monitorado.";
  }
});
