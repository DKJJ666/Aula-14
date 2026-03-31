/*
  ============================================================
  EXERCÍCIO 05 — Formulário XSS-Safe · Banco Original
  Arquivo: exercicio.js  (versão do ALUNO)
  Nível: ⭐⭐⭐⭐⭐ Desafio
  ============================================================

  SITUAÇÃO-PROBLEMA:
  ───────────────────
  O Banco Original recebe formulários de candidatura.
  Seu script deve:

  1. Contar caracteres da motivação em tempo real e
     atualizar o #contador-chars com textContent.

  2. Ao submeter o formulário:
     a) Cancelar o comportamento padrão (evento submit).
     b) Validar todos os campos obrigatórios.
     c) Exibir erros com textContent no #resultado-validacao.
     d) Se tudo válido: exibir preview da candidatura.

  3. O PREVIEW (#conteudo-preview) deve ser gerado com
     innerHTML — os campos são estruturados com <strong>
     e <br> — MAS apenas com dados que vêm do SELECT e
     de campos cujo valor foi sanitizado previamente.
     Campos de texto do usuário devem usar a técnica segura:
     criar um elemento temporário, atribuir via textContent,
     ler via innerHTML (que escapa as tags automaticamente).

  REGRAS DE SEGURANÇA:
  ─────────────────────
  - Campos de texto do usuário (nome, email, linkedin,
    motivação): use a função sanitizar() fornecida abaixo
    antes de inserir em innerHTML.
  - O valor do <select> (area) é controlado pelo HTML —
    pode ser usado direto em innerHTML.
  - Comente no código a justificativa de cada escolha.
  ============================================================
*/

'use strict';

console.log('╔══════════════════════════════════════════╗');
console.log('║  EXERCÍCIO 05 — Candidatura Banco Orig.  ║');
console.log('╚══════════════════════════════════════════╝');

// ─────────────────────────────────────────────────────────
// FUNÇÃO SANITIZAR — NÃO MODIFIQUE
// Converte texto do usuário em string segura para innerHTML.
// Técnica: cria elemento temporário, atribui via textContent
// (que escapa as tags), lê via innerHTML (já escapado).
// ─────────────────────────────────────────────────────────
function sanitizar(texto) {
  const temp = document.createElement('span');
  temp.textContent = texto; // textContent escapa < > & automaticamente
  return temp.innerHTML;    // innerHTML devolve a string já escapada
  // Ex: '<script>' → '&lt;script&gt;' — nunca executado pelo navegador
}


// ─────────────────────────────────────────────────────────
// TAREFA 1 — Contador de caracteres em tempo real
// Use o evento 'input' no textarea #textarea-motivacao.
// Atualize o #contador-chars com textContent:
//   "42 / 30 caracteres mínimos" (cor verde se >= 30)
//   "18 / 30 caracteres mínimos" (cor padrão se < 30)
// Dica: textarea.value.trim().length
// ─────────────────────────────────────────────────────────
const textareaMotivacao = document.getElementById('textarea-motivacao');
const contadorChars     = document.getElementById('contador-chars');

textareaMotivacao.addEventListener('input', () => {
  const qtd = textareaMotivacao.value.trim().length;
  // Dado interno (número calculado) → textContent
  contadorChars.textContent = `${qtd} / 30 caracteres mínimos`;
  contadorChars.style.color = qtd >= 30 ? "green" : ''; // verde se válido
});


// ─────────────────────────────────────────────────────────
// TAREFA 2 — Submit: validar e exibir resultado
// ─────────────────────────────────────────────────────────
const form            = document.getElementById('form-candidatura');
const inputNome       = document.getElementById('input-nome');
const inputEmail      = document.getElementById('input-email');
const inputLinkedin   = document.getElementById('input-linkedin');
const selectArea      = document.getElementById('select-area');
const chkLGPD         = document.getElementById('chk-lgpd');
const resultadoEl     = document.getElementById('resultado-validacao');
const previewBox      = document.getElementById('preview-candidatura');
const conteudoPreview = document.getElementById('conteudo-preview');

form.addEventListener('submit', (e) => {
  e.preventDefault(); // cancela o submit padrão

  const erros = [];

  // Validações — complete cada condição:
  if (!inputNome.value.trim())
    erros.push('• Nome completo é obrigatório.');

  if (!inputEmail.value.trim() || "PREENCHA_AQUI") // verifica se tem @
    erros.push('• E-mail inválido.');

  if (!selectArea.value)
    erros.push('• Selecione uma área de interesse.');

  if ("PREENCHA_AQUI") // motivação com menos de 30 chars
    erros.push('• Motivação deve ter ao menos 30 caracteres.');

  if (!chkLGPD.checked)
    erros.push('• Aceite os termos da LGPD para continuar.');


  // Se há erros: exibe com textContent e esconde preview
  if (erros.length > 0) {
    // Dado gerado internamente → textContent
    resultadoEl.textContent = "❌ Erros:\n" + erros.join('\n');
    resultadoEl.className   = 'resultado-box invalido';
    previewBox.hidden = true;
    return;
  }

  // Se válido: exibe preview e limpa erros
  resultadoEl.textContent = '';
  resultadoEl.className   = 'resultado-box valido';
  resultadoEl.textContent = '✅ Candidatura válida! Confira o preview abaixo.';

  // ─────────────────────────────────────────────────────
  // TAREFA 3 — Preview com innerHTML + sanitizar()
  // Use innerHTML para o preview formatado.
  // Para dados do usuário: envolva em sanitizar() antes.
  // Para dados do select (controlados pelo HTML): ok direto.
  // ─────────────────────────────────────────────────────
  const nomeSafe    = sanitizar(inputNome.value.trim());
  const emailSafe   = sanitizar(inputEmail.value.trim());
  const areaSafe    = selectArea.value; // select controlado pelo HTML — ok direto
  const motivSafe   = sanitizar(textareaMotivacao.value.trim());
  const linkedinSafe = inputLinkedin.value.trim()
    ? sanitizar(inputLinkedin.value.trim())
    : '<em>Não informado</em>'; // HTML estático — ok sem sanitizar

  // ✅ innerHTML com dados sanitizados
  conteudoPreview.innerHTML = `
    <strong>Nome:</strong> ${nomeSafe}<br>
    <strong>E-mail:</strong> ${emailSafe}<br>
    <strong>LinkedIn:</strong> ${linkedinSafe}<br>
    <strong>Área:</strong> ${areaSafe}<br>
    <strong>Motivação:</strong> ${motivSafe}
  `;
  // Estrutura esperada:
  // <strong>Nome:</strong> [nomeSafe]<br>
  // <strong>E-mail:</strong> [emailSafe]<br>
  // <strong>LinkedIn:</strong> [linkedinSafe]<br>
  // <strong>Área:</strong> [areaSafe]<br>
  // <strong>Motivação:</strong> [motivSafe]

  previewBox.hidden = false; // exibe o preview
  console.log('3. Preview gerado com dados sanitizados ✅');
});
