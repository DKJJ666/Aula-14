/*
  ============================================================
  ARQUIVO: desafios_aluno.js
  Exercício: Slide 9 — Prática em Mesa (3 desafios)
  Versão: ALUNO
  ============================================================

  REGRA GERAL:
  ─────────────
  → Texto puro / dado externo    → textContent
  → HTML que você mesmo gerou   → innerHTML

  Comente o MOTIVO de cada escolha no código.
  Esse comentário faz parte do critério de aprovação.
  ============================================================
*/

'use strict';

// ─────────────────────────────────────────────────────────
// DESAFIO 1 — Placar de Transações (⭐ Básico)
// ─────────────────────────────────────────────────────────
// Selecione o elemento #total-transacoes.
// Exiba: "Total do dia: R$ 1.247,00"
// Justifique no comentário: por que textContent?
// Critério: valor visível na página + comentário de segurança.
// ─────────────────────────────────────────────────────────
const placar = document.getElementById('total-transacoes');
placar.textContent = "Total do dia: R$ 1.247,00";

const tituloPainel = document.getElementById('titulo-painel');
console.log(tituloPainel);

// ─────────────────────────────────────────────────────────
// DESAFIO 2 — Boas-Vindas com Input (⭐⭐ Intermediário)
// ─────────────────────────────────────────────────────────
// Ao clicar em #btn-saudar:
//   a) Leia o .value do input #nome-usuario com .trim()
//   b) Se vazio → exiba "Informe seu nome." em #boas-vindas
//   c) Se preenchido → exiba "Bem-vindo(a), [nome]!" em #boas-vindas
//
// ⚠️ OBRIGATÓRIO: use textContent — NUNCA innerHTML.
// Teste com payload: <img src=x onerror="alert('XSS!')">
// O texto deve aparecer literalmente na tela, sem alert.
// Critério: nome correto + XSS bloqueado + comentário.
// ─────────────────────────────────────────────────────────
const btnSaudar     = document.getElementById('btn-saudar'); // getElementById
const inputNome     = document.getElementById('nome-usuario'); // getElementById
const boasVindas    = document.getElementById('boas-vindas'); // getElementById

btnSaudar.addEventListener('click', () => {
  const nome = inputNome.value.trim(); // .value.trim()

  if (!nome) { // !nome
    boasVindas.textContent = 'Informe seu nome.';
    return;
  }

 // Motivo (dado do usuário): textContent (seguro contra XSS)
  boasVindas.textContent = 'Bem-vindo(a), ' + nome + '!';
});

 


// ─────────────────────────────────────────────────────────
// DESAFIO 3 — Painel de Status com innerHTML (⭐⭐⭐ Avançado)
// ─────────────────────────────────────────────────────────
// Use innerHTML + .map().join('') para gerar os itens da lista.
// Cada <li> deve ter: class="status-item [online/offline]"
// Adicione o ícone ✅ ou ❌ conforme o campo booleano.
//
// Critério: 4 itens com cores corretas + comentário justificando innerHTML.
// ─────────────────────────────────────────────────────────
const sistemas = [
  { nome: 'API de Pagamentos',  online: true  },
  { nome: 'Banco de Dados',     online: true  },
  { nome: 'Gateway SMS',        online: false },
  { nome: 'Servidor de Backup', online: true  },
];

const listaStatus = document.getElementById('status-sistema'); // getElementById

// Motivo (dados internos): innerHTML (HTML gerado pelo código)
listaStatus.innerHTML = sistemas.map(s => `
  <li class="status-item ${s.online ? 'online' : 'offline'}">
    ${s.online ? '✅' : '❌'} ${s.nome}
  </li>
`).join('');
