/*
  ============================================================
  EXERCÍCIO 02 — Cardápio Digital Seara
  Arquivo: exercicio.js  (versão do ALUNO)
  Nível: ⭐⭐ Básico
  ============================================================

  SITUAÇÃO-PROBLEMA:
  O time de produto da Seara precisa de um script que inspecione
  o cardápio HTML e responda no Console:

  1. Total de itens no cardápio (todos os .item-cardapio)
  2. Quantos itens estão em promoção (classe .promocao)
  3. Lista completa dos nomes dos itens em promoção
  4. Quantos itens existem na seção "aves" (data-tipo="aves")
  5. O nome do SEGUNDO item da seção de aves (:nth-child)
  6. O item com MENOR preço entre os embutidos
  7. Atualize o #resumo-cardapio com textContent

  NOVOS CONCEITOS:
  - Buscar dentro de um elemento específico (não do document)
  - :nth-child(n) para selecionar pela posição
  - dataset para acessar data-* como objeto JavaScript
  - parseFloat para converter texto de preço em número
  ============================================================
*/

'use strict';

// console.log('╔══════════════════════════════════════════╗');
// console.log('║  EXERCÍCIO 02 — Cardápio Seara           ║');
// console.log('╚══════════════════════════════════════════╝');


// ─────────────────────────────────────────────────────────
// TAREFA 1
// Total de itens no cardápio inteiro.
// Dica: todos os itens têm class="item-cardapio"
// Esperado: 8
// ─────────────────────────────────────────────────────────
const todosItens = document.querySelectorAll('.item-cardapio');
console.log('1. Total de itens:', todosItens.length);


// ─────────────────────────────────────────────────────────
// TAREFA 2 e 3
// Itens em promoção: .item-cardapio.promocao (sem espaço = ambas as classes)
// Esperado: 3 promoções
// ─────────────────────────────────────────────────────────
const promocoes = document.querySelectorAll('.item-cardapio.promocao');
console.log('2. Itens em promoção:', promocoes.length);
console.log('3. Nomes em promoção:');
promocoes.forEach(item => {
  console.log('   -', item.querySelector('.nome-item').textContent.trim());
});


// ─────────────────────────────────────────────────────────
// TAREFA 4
// Quantos itens na seção data-tipo="aves"?
// Dica: selecione section[data-tipo='aves'], depois
// chame .querySelectorAll('.item-cardapio') NO PRÓPRIO ELEMENTO
// Esperado: 3
// ─────────────────────────────────────────────────────────
const secaoAves = document.querySelector("section[data-tipo='aves']");
const itensAves = secaoAves.querySelectorAll('.item-cardapio');
console.log('4. Itens em Aves:', itensAves.length);


// ─────────────────────────────────────────────────────────
// TAREFA 5
// Segundo item dentro da seção de aves.
// Dica: secaoAves.querySelector('li:nth-child(2)')
// Esperado: "Coxa e Sobrecoxa Assada"
// ─────────────────────────────────────────────────────────
const segundoAve = itensAves[1];
console.log('5. Segundo item (Aves):',
  segundoAve.querySelector('.nome-item').textContent.trim()
);


// ─────────────────────────────────────────────────────────
// TAREFA 6
// Item mais barato da seção "embutidos".
// Selecione section[data-tipo='embutidos'], pegue os itens,
// use Array.from + reduce comparando parseFloat(item.dataset.preco)
// Esperado: "Salsicha Seara Hot Dog" (R$ 7,50)
// ─────────────────────────────────────────────────────────
const secaoEmbutidos = document.querySelector("section[data-tipo='embutidos']");
const itensEmbutidos = secaoEmbutidos.querySelectorAll('.item-cardapio');

const maisBarato = Array.from(itensEmbutidos).reduce((menor, atual) => {
  const precoAtual = parseFloat(atual.dataset.preco || '0');
  const precoMenor = parseFloat(menor.dataset.preco || '0');
  return precoAtual < precoMenor ? atual : menor;
});

console.log('6. Mais barato (embutidos):',
  maisBarato.querySelector('.nome-item').textContent.trim()
);


// ─────────────────────────────────────────────────────────
// TAREFA 7
// Atualize #resumo-cardapio com textContent.
// Dado interno calculado → textContent (sem HTML a renderizar)
// ─────────────────────────────────────────────────────────
const resumo = document.getElementById('resumo-cardapio');
resumo.textContent = `Total de itens: ${todosItens.length}
Itens em promoção: ${promocoes.length}
Itens em Aves: ${itensAves.length}
Segundo item (Aves): ${segundoAve.querySelector('.nome-item').textContent.trim()}
Mais barato (embutidos): ${maisBarato.querySelector('.nome-item').textContent.trim()}`;
