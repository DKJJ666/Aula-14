/*
  ============================================================
  Projeto: Painel Colaborador J&F
  Arquivo: script.js  (versão do ALUNO)
  ============================================================

  HISTÓRICO:
  Aula 13 → 10 seletores DOM (getElementById, querySelector, querySelectorAll)
  Aula 14 → textContent, innerText, innerHTML (adicionados ABAIXO)

  REGRA: nunca delete o código de aulas anteriores.
  Cada aula acumula sobre as anteriores neste mesmo arquivo.
  ============================================================
*/

'use strict';

// ══════════════════════════════════════════════════════════
// AULA 13 — 10 Seletores DOM
// (código mantido intacto — base para todas as aulas seguintes)
// ══════════════════════════════════════════════════════════

console.log('═══════════════════════════════════════════');
console.log('Painel J&F — carregando...');
console.log('═══════════════════════════════════════════');

// TAREFA 01 — getElementById
const s01 = document.getElementById('catalogo');
console.log('01. #catalogo:', s01);

// TAREFA 02 — querySelector com tag
const s02 = document.querySelector('h2');
console.log('02. Primeiro h2:', s02);

// TAREFA 03 — querySelectorAll com classe
const s03 = document.querySelectorAll('.item');
console.log('03. Itens (.item):', s03.length, 'encontrados');

// TAREFA 04 — querySelector com id (alternativa ao getElementById)
const s04 = document.querySelector('#lista');
console.log('04. #lista via querySelector:', s04);

// TAREFA 05 — data-* como seletor de atributo
const s05 = document.querySelector("[data-marca='seara']");
console.log('05. [data-marca=seara]:', s05);

// TAREFA 06 — pseudo-classe :first-child
const s06 = document.querySelector('.item:first-child');
console.log('06. .item:first-child:', s06);

// TAREFA 07 — múltiplas classes (sem espaço)
const s07 = document.querySelector('.item.destaque');
console.log('07. .item.destaque:', s07);

// TAREFA 08 — combinador descendente (section button)
const s08 = document.querySelector('section button');
console.log('08. section button:', s08);

// TAREFA 09 — querySelectorAll com pseudo-classe
const s09 = document.querySelectorAll('section.secao');
console.log('09. section.secao:', s09.length, 'seções');

// TAREFA 10 — querySelector com :last-child
const s10 = document.querySelector('.item:last-child');
console.log('10. .item:last-child:', s10);

console.log('--- Aula 13 concluída ✅ ---');


// ══════════════════════════════════════════════════════════
// AULA 14 — Manipulação de Conteúdo: textContent e innerHTML
// Adicione seu código aqui — abaixo do código da Aula 13
// ══════════════════════════════════════════════════════════

console.log('--- Aula 14: textContent, innerText, innerHTML ---');


// ─────────────────────────────────────────────────────────
// TAREFA 01 — Leia o título do painel via textContent
// Selecione #titulo-painel e exiba o textContent no console.
// Esperado: "Painel Colaborador J&F"
// ─────────────────────────────────────────────────────────
const tituloPainel = document.getElementById('titulo-painel');
console.log('14.01 Título:', tituloPainel.textContent);


// ─────────────────────────────────────────────────────────
// TAREFA 02 — Atualize o subtítulo via textContent
// Selecione #subtitulo-painel.
// Atribua: "Grupo J&F — Marcas e Produtos · Aula 14"
// Por que textContent? É texto puro — sem tags HTML a renderizar.
// ─────────────────────────────────────────────────────────
const subtitulo = document.getElementById('subtitulo-painel');
// Dado interno (string do código) → textContent
subtitulo.textContent = 'Grupo J&F — Marcas e Produtos · Aula 14';
console.log('14.02 Subtítulo atualizado ✅');


// ─────────────────────────────────────────────────────────
// TAREFA 03 — Badge de status via textContent + classList
// Selecione #status-sistema.
// Atribua: "● Online" via textContent.
// Adicione a classe CSS "online" via classList.add().
// ─────────────────────────────────────────────────────────
const statusSistema = document.getElementById('status-sistema');
// Estado interno do sistema → textContent
statusSistema.textContent = '● Online';
statusSistema.classList.add('online');
console.log('14.03 Status atualizado ✅');


// ─────────────────────────────────────────────────────────
// TAREFA 04 — Saudação com dado externo → textContent obrigatório
// O nome do colaborador vem de um sistema de login (externo).
// Regra: dado externo → SEMPRE textContent (nunca innerHTML).
// Exiba: "Bem-vindo, Igor! 👋"
// ─────────────────────────────────────────────────────────
const nomeColaborador = 'Igor'; // simulação de login
const saudacaoEl = document.getElementById('saudacao-colaborador');
// SEGURANÇA: dado do usuário/login → textContent (nunca innerHTML)
saudacaoEl.textContent = `Bem-vindo, ${nomeColaborador}! 👋`;
console.log('14.04 Saudação exibida ✅');


// ─────────────────────────────────────────────────────────
// TAREFA 05 — textContent vs innerText (demonstração)
// Selecione #secao-saudacao e compare os dois no console.
// Qual deles inclui "CARGO_CONFIDENCIAL: Gerente" (display:none)?
// ─────────────────────────────────────────────────────────
const secaoSaudacao = document.getElementById('secao-saudacao');
console.log('14.05 Comparação:');
console.log('   textContent:', secaoSaudacao.textContent.replace(/\s+/g,' ').trim());
console.log('   innerText:  ', secaoSaudacao.innerText.replace(/\s+/g,' ').trim());
// Qual inclui "CARGO_CONFIDENCIAL"? Por quê?


// ─────────────────────────────────────────────────────────
// TAREFA 06 — Métricas via textContent (4 valores)
// Os dados vêm de um objeto interno — texto puro → textContent.
// Preencha os 4 elementos de métrica.
// ─────────────────────────────────────────────────────────
const dadosDia = { tarefas: 12, reunioes: 3, mensagens: 7, produtividade: '94%' };
// Dados calculados internamente → textContent
document.getElementById('valor-tarefas').textContent = dadosDia.tarefas;       // 'valor-tarefas'
document.getElementById('valor-reunioes').textContent = dadosDia.reunioes;      // 'valor-reunioes'
document.getElementById('valor-mensagens').textContent = dadosDia.mensagens;     // 'valor-mensagens'
document.getElementById('valor-produtividade').textContent = dadosDia.produtividade; // 'valor-produtividade'
console.log('14.06 Métricas atualizadas ✅');


// ─────────────────────────────────────────────────────────
// TAREFA 07 — Notificações via innerHTML
// Os dados vêm do array abaixo — 100% internos ao código.
// Por isso innerHTML é SEGURO aqui.
// Use .map(n => `<li class="notif-item ${n.tipo}">...</li>`).join('')
// ─────────────────────────────────────────────────────────
const notificacoes = [
  { tipo: 'alerta',  hora: '09:14', msg: 'Reunião de sprint em 15 minutos' },
  { tipo: 'info',    hora: '09:30', msg: 'Backup diário concluído com sucesso' },
  { tipo: 'sucesso', hora: '10:05', msg: 'Deploy em produção aprovado' },
  { tipo: 'alerta',  hora: '11:22', msg: 'Prazo de entrega: amanhã 18h' },
];
const listaNotificacoes = document.getElementById('lista-notificacoes');
// ✅ innerHTML — dados do nosso array (não do usuário)
listaNotificacoes.innerHTML = notificacoes.map(n => `
  <li class="notif-item ${n.tipo}">
    <span class="notif-hora">${n.hora}</span>
    <span class="notif-msg">${n.msg}</span>
  </li>
`).join('');
console.log('14.07 Notificações geradas ✅');


// ─────────────────────────────────────────────────────────
// TAREFA 08 — Leia o innerHTML gerado (primeiros 100 chars)
// Demonstra que innerHTML pode LEER o HTML gerado.
// ─────────────────────────────────────────────────────────
console.log('14.08 innerHTML (100 chars):', listaNotificacoes.innerHTML.slice(0,100)+'...');


// ─────────────────────────────────────────────────────────
// TAREFA 09 — Preços dos produtos via textContent
// Atualize os 3 spans de preço com novos valores.
// Por que textContent? Preço é texto puro — sem tags HTML.
// ─────────────────────────────────────────────────────────
document.getElementById('preco-seara').textContent = 'R$ 14,50'; // 'preco-seara'
document.getElementById('preco-flora').textContent = 'R$ 9,20'; // 'preco-flora'
document.getElementById('preco-vigor').textContent = 'R$ 7,00'; // 'preco-vigor'
console.log('14.09 Preços atualizados ✅');


// ─────────────────────────────────────────────────────────
// TAREFA 10 — Regra de ouro
// Escreva no comentário abaixo a regra completa com suas palavras.
// ─────────────────────────────────────────────────────────
console.log('14.10 Regra de ouro:');
console.log('   "Dado do usuário → textContent. HTML gerado internamente → innerHTML."');
// Esperado: algo como:
// "Dado do usuário → textContent. HTML gerado internamente → innerHTML."

console.log('--- Aula 14 concluída ✅ ---');
