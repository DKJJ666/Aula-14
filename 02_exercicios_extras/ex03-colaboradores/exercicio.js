/*
  ============================================================
  EXERCÍCIO 03 — Lista de Colaboradores Germinare
  Arquivo: exercicio.js  (versão do ALUNO)
  Nível: ⭐⭐⭐ Intermediário
  ============================================================

  SITUAÇÃO-PROBLEMA:
  O RH da Germinare TECH quer um relatório de auditoria.
  Responda no Console:

  1. Total de colaboradores cadastrados
  2. Quantos estão ATIVOS (use div.colaborador.ativo)
  3. Quantos estão em licença OU desligados (use :not())
  4. Nomes de todos do departamento de Tecnologia
  5. Colaboradores sênior que estão ativos (seletor combinado)
  6. Colaborador com ingresso mais antigo (menor data-ingresso)
  7. Quantos ingressaram a partir de 2022 (Array.from + filter)
  8. Compare textContent vs innerText no primeiro colaborador:
     qual deles inclui "RAMAL: XXXX" (display:none)?
  9. Preencher o #relatorio-rh com textContent

  NOVOS CONCEITOS:
  - :not() para excluir elementos de uma seleção
  - Combinar seletor de atributo com seletor de classe
  - textContent vs innerText com display:none
  - Array.from + filter para filtros numéricos sobre data-*
  ============================================================
*/

'use strict';

console.log('╔══════════════════════════════════════════╗');
console.log('║  EXERCÍCIO 03 — Colaboradores Germinare  ║');
console.log('╚══════════════════════════════════════════╝');


// TAREFA 1 — Total de colaboradores (class="colaborador")
// Esperado: 9
const todos = document.querySelectorAll('.colaborador');
console.log('1. Total:', todos.length);


// TAREFA 2 — Quantos ativos?
// Use 'div.colaborador.ativo' (não apenas '.ativo')
// Esperado: 7
const ativos = document.querySelectorAll('div.colaborador.ativo');
console.log('2. Ativos:', ativos.length);


// TAREFA 3 — Não ativos (licença + desligados)
// Use ".colaborador:not(.ativo)"
// Esperado: 2
const naoAtivos = document.querySelectorAll('.colaborador:not(.ativo)');
console.log('3. Não ativos:', naoAtivos.length);


// TAREFA 4 — Colaboradores de Tecnologia
// Use seletor de atributo: [data-depto='tecnologia']
// Exiba o nome de cada um com forEach
// Esperado: Ana Souza, Bruno Lima, Carla Mendes, Isabela Torres
const tecnologia = document.querySelectorAll("[data-depto='tecnologia']");
console.log('4. Tecnologia:');
tecnologia.forEach(col => {
  console.log('   -', col.querySelector('.col-nome').textContent);
});


// TAREFA 5 — Sêniors ativos
// Combine seletor de classe COM atributo:
// ".colaborador.ativo[data-nivel='senior']"
// Esperado: Elena Rocha, Gabriela Nunes
const seniorsAtivos = document.querySelectorAll(".colaborador.ativo[data-nivel='senior']");
console.log('5. Sêniors ativos:');
seniorsAtivos.forEach(col => {
  console.log('   -', col.querySelector('.col-nome').textContent);
});


// TAREFA 6 — Colaborador mais antigo
// Array.from + reduce comparando parseInt(dataset.ingresso)
// Esperado: Gabriela Nunes (2018)
const maisAntigo = Array.from(todos).reduce((ant, atual) => {
  return parseInt(atual.dataset.ingresso) < parseInt(ant.dataset.ingresso) ? atual : ant;
});
console.log('6. Mais antigo:',
  maisAntigo.querySelector('.col-nome').textContent,
  '—', maisAntigo.dataset.ingresso
);


// TAREFA 7 — Ingressos a partir de 2022
// Array.from + filter: parseInt(col.dataset.ingresso) >= 2022
// Esperado: 4 colaboradores
const recentes = Array.from(todos).filter(col => {
  return parseInt(col.dataset.ingresso) >= 2022;
});
console.log('7. Ingressos 2022+:', recentes.length);


// TAREFA 8 — textContent vs innerText com display:none
// Selecione o primeiro .colaborador e compare:
// textContent.replace(/\s+/g,' ').trim() → inclui "RAMAL: ..."?
// innerText.replace(/\s+/g,' ').trim()   → inclui "RAMAL: ..."?
const primeiroColaborador = document.querySelector('.colaborador');
console.log('8. Comparação textContent vs innerText:');
console.log('   textContent:', primeiroColaborador.textContent.replace(/\s+/g,' ').trim());
console.log('   innerText:  ', primeiroColaborador.innerText.replace(/\s+/g,' ').trim());


// TAREFA 9 — Relatório final com textContent
const relatorio = document.getElementById('relatorio-rh');
relatorio.textContent = `Total de colaboradores: ${todos.length}
Colaboradores ativos: ${ativos.length}
Colaboradores não ativos: ${naoAtivos.length}
Colaboradores de Tecnologia: ${tecnologia.length}
Sêniors ativos: ${seniorsAtivos.length}
Colaborador mais antigo: ${maisAntigo.querySelector('.col-nome').textContent} (${maisAntigo.dataset.ingresso})
Ingressos a partir de 2022: ${recentes.length}
`;
