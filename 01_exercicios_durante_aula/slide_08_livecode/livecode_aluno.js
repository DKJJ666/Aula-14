/*
  ============================================================
  ARQUIVO: livecode_aluno.js
  Exercício: Slide 8 — Live Code: Painel Banco Original
  Versão: ALUNO
  ============================================================

  SITUAÇÃO-PROBLEMA:
  ───────────────────
  O Banco Original precisa de um painel de controle que exibe:
  saudação personalizada, placar de transações, status da
  conexão e lista de notificações corporativas.

  Seu desafio é completar as 5 etapas abaixo usando a
  propriedade correta em cada caso — textContent ou innerHTML.

  REGRA DA AULA:
  ───────────────
  → Dado externo / texto puro       → textContent
  → HTML gerado pelo seu código     → innerHTML

  COMO RESOLVER:
  ───────────────
  Substitua cada "PREENCHA_AQUI" pelo código correto.
  Abra o index.html → F12 → Console para verificar.
  ============================================================
*/

'use strict';

// ─────────────────────────────────────────────────────────
// ETAPA 1 — SAUDAÇÃO
// O nome do gerente vem de um sistema de login (externo).
// Selecione #saudacao e exiba: "Bem-vinda, Ana Lima!"
// Qual propriedade usar? Por quê?
// ─────────────────────────────────────────────────────────
const nomeGerente = 'Igor'; // simulação de dado do sistema de login
const saudacao = document.getElementById('saudacao');
saudacao.textContent = 'Bem-vinda, ' + nomeGerente + '!';

// Dado externo (login) → textContent (seguro contra XSS)
saudacao.textContent = 'Bem-vinda, ' + nomeGerente + '!';


// ─────────────────────────────────────────────────────────
// ETAPA 2 — PLACAR
// O total é calculado pelo código (número interno).
// Selecione #total-transacoes e exiba: "47 transações hoje"
// Qual propriedade usar? Por quê?
// ─────────────────────────────────────────────────────────
const placar = document.getElementById('total-transacoes');
let totalHoje = 47;

// Número calculado internamente → textContent (seguro contra XSS)
placar.textContent = totalHoje + ' transações hoje';


// ─────────────────────────────────────────────────────────
// ETAPA 3 — STATUS DA CONEXÃO
// Estado interno do sistema — texto puro com emoji.
// Selecione #status-conexao e exiba: "● Online"
// ─────────────────────────────────────────────────────────
const status = document.getElementById('status-conexao');

// Estado interno → textContent (seguro contra XSS)
status.textContent = '● Online';


// ─────────────────────────────────────────────────────────
// ETAPA 4 — NOTIFICAÇÕES
// Os dados vêm do array abaixo — 100% internos.
// Use innerHTML + .map().join('') para gerar os <li>.
// Cada <li> deve ter class="notif [tipo]" e dois <span>:
// um com class="hora" e outro com class="msg".
// ─────────────────────────────────────────────────────────
const notificacoes = [
  { tipo: 'alerta',  msg: 'Transferência acima de R$ 50k',   hora: '09:14' },
  { tipo: 'info',    msg: 'Backup diário concluído',          hora: '09:30' },
  { tipo: 'sucesso', msg: 'Relatório mensal gerado',          hora: '10:05' },
];

const listaNotif = document.getElementById('notificacoes'); // getElementById

// Dados do array interno → innerHTML (seguro aqui)
listaNotif.innerHTML = notificacoes.map(n => `
  <li class="notif ${n.tipo}">
    <span class="hora">${n.hora}</span>
    <span class="msg">${n.msg}</span>
  </li>
`).join('');


// ─────────────────────────────────────────────────────────
// ETAPA 5 — LEITURA: compare as 3 propriedades no console
// Exiba no console: textContent, innerHTML e innerText de listaNotif
// Observe as diferenças no output.
// ─────────────────────────────────────────────────────────
console.log('ETAPA 5 — Comparação das 3 propriedades:');
console.log('textContent:', listaNotif.textContent.replace(/\s+/g, ' ').trim()); // listaNotif.textContent.replace(...)
console.log('innerHTML (100 chars):', listaNotif.innerHTML.slice(0, 100));
console.log('innerText:', listaNotif.innerText);
