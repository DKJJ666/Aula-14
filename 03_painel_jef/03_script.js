/*
  ============================================================
  ARQUIVO 03 — 03_script.js
  Projeto: Painel Colaborador J&F
  Disciplina: DAD 2026 — Desenvolvimento de Aplicações Dinâmicas
  Aula 14: Manipulação de Conteúdo — textContent, innerText e innerHTML
  ============================================================

  EXERCÍCIO PRÁTICO — 10 Tarefas no Painel J&F
  ──────────────────────────────────────────────
  Instruções:
  1. Abra o 01_index.html no navegador.
  2. Substitua cada "PREENCHA_AQUI" pelo código correto.
  3. Após preencher cada tarefa, abra F12 → Console.
  4. Critério de aprovação: a página deve exibir todos
     os dados corretamente, sem erros no console.

  REGRA CRÍTICA DA AULA 14:
  ──────────────────────────
  → Dado do usuário (input.value) → SEMPRE textContent
  → HTML gerado pelo código        → innerHTML é ok
  → Texto puro sem tags            → textContent (padrão)
  → Comente no código o motivo de cada escolha.

  Dica de depuração:
  ──────────────────
  Se uma tarefa não funcionar, verifique:
  ① O id/seletor está igual ao HTML? (case-sensitive)
  ② Você está usando .textContent ou .innerHTML corretamente?
  ③ Para innerHTML: os dados vêm de onde (usuário ou código)?
  ============================================================
*/

'use strict';

// ────────────────────────────────────────────────────────────
// TAREFA 01
// Selecione #titulo-painel e leia seu textContent.
// Exiba no console: "Título: Painel Colaborador J&F"
// Método sugerido: getElementById
// ────────────────────────────────────────────────────────────
const tituloPainel = document.getElementById("titulo-painel");
console.log('1. Título:', tituloPainel.textContent);


// ────────────────────────────────────────────────────────────
// TAREFA 02
// Atualize o #subtitulo-painel com textContent:
// "Grupo J&F — Marcas e Produtos · Aula 14"
// Por que textContent? É texto puro, sem HTML a renderizar.
// ────────────────────────────────────────────────────────────
const subtitulo = document.getElementById("subtitulo-painel");
// Dado interno (string literal do código) → textContent
subtitulo.textContent = "Grupo J&F — Marcas e Produtos · Aula 14";
console.log('2. Subtítulo atualizado ✅');


// ────────────────────────────────────────────────────────────
// TAREFA 03
// Atualize o #status-sistema com textContent:
// "● Online"
// Adicione a classe CSS "online" ao elemento para colorir.
// Por que textContent? Emoji + texto puro, sem tags HTML.
// ────────────────────────────────────────────────────────────
const statusSistema = document.getElementById("status-sistema");
statusSistema.textContent = "● Online";
statusSistema.classList.add("online"); // adiciona classe 'online'
console.log('3. Status do sistema atualizado ✅');


// ────────────────────────────────────────────────────────────
// TAREFA 04
// Atualize a saudação #saudacao-colaborador com textContent.
// Nome do colaborador (dado externo simulado):
const nomeColaborador = 'Igor'; // viria de um sistema de login
// Por que textContent? Nome é dado externo — poderia conter HTML.
// Exiba: "Bem-vinda, Igor! 👋"
// ────────────────────────────────────────────────────────────
const saudacaoEl = document.getElementById("saudacao-colaborador");
// SEGURANÇA: nome do colaborador → textContent (nunca innerHTML)
saudacaoEl.textContent = `Bem-vindo, ${nomeColaborador}! 👋`;
console.log('4. Saudação exibida com textContent ✅');


// ────────────────────────────────────────────────────────────
// TAREFA 05
// Demonstre a diferença entre textContent e innerText.
// Selecione a #secao-saudacao e exiba no console:
//   "textContent: [valor]"
//   "innerText:   [valor]"
// Observe: textContent inclui o span display:none?
// Observe: innerText inclui o span display:none?
// ────────────────────────────────────────────────────────────
const secaoSaudacao = document.getElementById("secao-saudacao");
console.log('5. Diferença textContent vs innerText:');
console.log('   textContent:', secaoSaudacao.textContent.trim());
console.log('   innerText:  ', secaoSaudacao.innerText.trim());
// Qual deles inclui "CARGO_CONFIDENCIAL: Gerente"?


// Atualize os 4 valores de métricas com textContent.
// Dados do dia:
const dadosDia = { tarefas: 12, reunioes: 3, mensagens: 7, produtividade: '94%' };
// Por que textContent? São números/texto puro — sem HTML.
// ────────────────────────────────────────────────────────────
document.getElementById("valor-tarefas").textContent = dadosDia.tarefas;       // 'valor-tarefas'
document.getElementById("valor-reunioes").textContent = dadosDia.reunioes;      // 'valor-reunioes'
document.getElementById("valor-mensagens").textContent = dadosDia.mensagens;     // 'valor-mensagens'
document.getElementById("valor-produtividade").textContent = dadosDia.produtividade; // 'valor-produtividade'
console.log('6. Métricas atualizadas com textContent ✅');


// ────────────────────────────────────────────────────────────
// TAREFA 07
// Gere as notificações com innerHTML usando .map().join('').
// Por que innerHTML? Precisamos renderizar tags HTML (<li>, classes CSS).
// Por que é seguro? Os dados vêm do array abaixo — não do usuário.
//
// Estrutura de cada item (use este template):
// <li class="notif-item notif-[tipo]">
//   <span class="notif-hora">[hora]</span>
//   <span class="notif-msg">[mensagem]</span>
// </li>
// ────────────────────────────────────────────────────────────
const notificacoes = [
  { tipo: 'alerta',  hora: '09:14', msg: 'Reunião de sprint em 15 minutos' },
  { tipo: 'info',    hora: '09:30', msg: 'Backup diário concluído com sucesso' },
  { tipo: 'sucesso', hora: '10:05', msg: 'Deploy em produção aprovado' },
  { tipo: 'alerta',  hora: '11:22', msg: 'Prazo de entrega: amanhã 18h' },
];

const listaNotificacoes = document.getElementById("lista-notificacoes");

// ✅ innerHTML — dados internos do array (não do usuário)
listaNotificacoes.innerHTML = notificacoes.map(n => `
  <li class="notif-item notif-${n.tipo}">
    <span class="notif-hora">${n.hora}</span>
    <span class="notif-msg">${n.msg}</span>
  </li>
`).join('');
console.log('7. Notificações geradas com innerHTML ✅');


// ────────────────────────────────────────────────────────────
// TAREFA 08
// Leia o innerHTML do #lista-notificacoes após gerar.
// Exiba no console os primeiros 100 caracteres.
// Isso demonstra que innerHTML pode LEER o HTML gerado.
// ────────────────────────────────────────────────────────────
console.log('8. innerHTML lido (100 chars):', listaNotificacoes.innerHTML.slice(0, 100) + '...');


// ────────────────────────────────────────────────────────────
// TAREFA 09
// Atualize os preços dos produtos via textContent.
// Por que textContent? Preço é texto puro — sem HTML.
// Novos preços: Seara R$ 14,50 · Flora R$ 9,20 · Vigor R$ 7,00
// ────────────────────────────────────────────────────────────
document.getElementById("preco-seara").textContent = "R$ 14,50"; // 'preco-seara'
document.getElementById("preco-flora").textContent = "R$ 9,20"; // 'preco-flora'
document.getElementById("preco-vigor").textContent = "R$ 7,00"; // 'preco-vigor'
console.log('9. Preços atualizados com textContent ✅');


// ────────────────────────────────────────────────────────────
// TAREFA 10
// Verifique a regra de ouro: tente esta linha no console
// e observe o que acontece com cada propriedade:
//
// Se você usasse innerHTML em vez de textContent na saudação:
// saudacaoEl.innerHTML = 'Bem-vinda, ' + nomeColaborador + '! 👋';
// → funcionaria para um nome normal
// → MAS se nomeColaborador fosse '<img src=x onerror="alert(1)">'
//   → XSS! o script seria executado.
//
// Explique no comentário abaixo por que textContent é a
// escolha correta para dados que vêm de fontes externas:
// ────────────────────────────────────────────────────────────
console.log('10. REGRA DE OURO:');
console.log('   "Dados do usuário → textContent. HTML próprio → innerHTML."'); // descreva a regra com suas palavras
// Esperado: algo como "Dados do usuário → textContent. HTML próprio → innerHTML."
