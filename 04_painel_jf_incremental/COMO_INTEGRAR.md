# Como Integrar a Aula 14 ao seu Painel J&F

**Disciplina:** DAD 2026 — Desenvolvimento de Aplicações Dinâmicas
**Aula:** 14 — Manipulação de Conteúdo: textContent, innerText e innerHTML
**Pré-requisito:** seu repositório `painel-jf/` da Aula 13 no GitHub

---

## O que você vai adicionar nesta aula

Ao final da Aula 14, seu painel terá:
- Um badge de status atualizado via `textContent`
- Uma saudação personalizada ao colaborador
- Placares de métricas do dia (4 cards numéricos)
- Uma lista de notificações corporativas gerada via `innerHTML`
- Tags de preço nos produtos, atualizáveis via `textContent`
- Um span oculto para demonstrar a diferença `textContent` vs `innerText`

Tudo isso é adicionado **ao projeto que você já tem** — não crie uma pasta nova.

---

## Passo 1 — Abra seu projeto existente

```
painel-jf/
├── index.html      ← você vai EDITAR este arquivo
├── style.css       ← você vai ADICIONAR regras aqui
└── script.js       ← você vai ADICIONAR código aqui
```

Abra a pasta no VS Code. Certifique-se de que o projeto da Aula 13
está funcionando antes de começar (abra o `index.html` no navegador e
verifique que o console não tem erros).

---

## Passo 2 — Adicionar ao `index.html`

### 2a. Atualizar o `<header>` existente

Localize seu `<header class="cabecalho">` e **substitua** pelo código abaixo.
As linhas marcadas com `<!-- ✦ AULA 14 -->` são as novidades.

```html
<header class="cabecalho">
  <div class="cabecalho-info">
    <h1 id="titulo-painel">Painel Colaborador J&F</h1>
    <!-- ✦ AULA 14: subtítulo atualizado via textContent -->
    <p id="subtitulo-painel" class="subtitulo">Carregando...</p>
  </div>
  <!-- ✦ AULA 14: badge de status — atualizado via textContent -->
  <span id="status-sistema" class="status-badge">● Offline</span>
</header>
```

> **Por que mudar o header?**
> Na Aula 13 o subtítulo era texto estático. Agora ele será preenchido
> pelo JavaScript via `textContent` — é a primeira operação de escrita
> no DOM que você vai fazer.

---

### 2b. Adicionar seção de Saudação

Adicione esta seção **depois do `<header>` e antes do `<section id="catalogo">`**:

```html
<!-- ✦ AULA 14: seção de saudação personalizada -->
<section id="secao-saudacao" class="secao">
  <h2>Bem-vindo(a) ao Painel</h2>
  <!-- preenchido via textContent com nome do colaborador -->
  <p id="saudacao-colaborador" class="saudacao-texto">
    Identificando colaborador...
  </p>
  <!--
    display:none — usado na demonstração textContent vs innerText.
    textContent retorna este texto mesmo estando oculto.
    innerText NÃO retorna — respeita a visibilidade CSS.
  -->
  <span class="saudacao-secreto" style="display:none">
    CARGO_CONFIDENCIAL: Gerente
  </span>
</section>
```

---

### 2c. Adicionar seção de Métricas

Adicione **antes do `<section id="catalogo">`**:

```html
<!-- ✦ AULA 14: seção de métricas — valores atualizados via textContent -->
<section id="secao-metricas" class="secao">
  <h2>Métricas do Dia</h2>
  <div class="metricas-grid">
    <div class="metrica-card">
      <span class="metrica-label">Tarefas Concluídas</span>
      <span class="metrica-valor" id="valor-tarefas">--</span>
    </div>
    <div class="metrica-card">
      <span class="metrica-label">Reuniões Hoje</span>
      <span class="metrica-valor" id="valor-reunioes">--</span>
    </div>
    <div class="metrica-card">
      <span class="metrica-label">Mensagens não Lidas</span>
      <span class="metrica-valor" id="valor-mensagens">--</span>
    </div>
    <div class="metrica-card">
      <span class="metrica-label">Produtividade</span>
      <span class="metrica-valor" id="valor-produtividade">--</span>
    </div>
  </div>
</section>
```

---

### 2d. Adicionar seção de Notificações

Adicione **antes do `<section id="sobre">`** (ou antes do `<section id="catalogo">`
se sua página não tiver `#sobre`):

```html
<!-- ✦ AULA 14: notificações geradas via innerHTML com dados internos -->
<section id="secao-notificacoes" class="secao">
  <h2>Notificações Corporativas</h2>
  <!--
    Esta <ul> será preenchida via innerHTML.
    Os dados vêm de um array interno — não do usuário.
    Por isso innerHTML é SEGURO aqui.
  -->
  <ul id="lista-notificacoes" class="lista-notificacoes">
    <li class="notif-placeholder">Carregando notificações...</li>
  </ul>
</section>
```

---

### 2e. Atualizar os itens de produto no `<section id="catalogo">`

Localize seu `<ul id="lista">` e **substitua os `<li>`** pelo código abaixo.
As tags `<span class="preco-tag">` são as novidades.

```html
<ul id="lista">
  <li class="item" data-marca="seara" data-preco="12.80">
    Frango Seara
    <!-- ✦ AULA 14: preço atualizado via textContent -->
    <span class="preco-tag" id="preco-seara">R$ 12,80</span>
  </li>
  <li class="item" data-marca="flora" data-preco="8.90">
    Sabão Flora
    <span class="preco-tag" id="preco-flora">R$ 8,90</span>
  </li>
  <li class="item destaque" data-marca="vigor" data-preco="6.50">
    Iogurte Vigor
    <span class="preco-tag" id="preco-vigor">R$ 6,50</span>
  </li>
</ul>
```

---

## Passo 3 — Adicionar ao `style.css`

Abra seu `style.css` e adicione as seguintes regras **no final do arquivo**,
após todas as regras da Aula 13.

```css
/* ══════════════════════════════════════════════════════════
   AULA 14 — Estilos novos adicionados nesta aula
   ══════════════════════════════════════════════════════════ */

/* Badge de status no cabeçalho */
.cabecalho {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.cabecalho-info { flex: 1; }
.status-badge {
  font-size: 0.8rem;
  font-weight: bold;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  background: rgba(255,255,255,0.12);
  color: #fff;
}
.status-badge.online { background: rgba(21,128,61,0.8); }

/* Saudação */
.saudacao-texto {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--cor-primaria);
  min-height: 1.5rem;
}

/* Grid de métricas */
.metricas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0.75rem;
}
.metrica-card {
  background: var(--cor-fundo);
  border: 1px solid var(--cor-borda);
  border-radius: var(--raio-borda);
  padding: 0.9rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  border-left: 3px solid var(--cor-secundaria);
}
.metrica-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  font-weight: 600;
  color: var(--cor-texto-med);
}
.metrica-valor {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--cor-primaria);
}

/* Lista de notificações */
.lista-notificacoes {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.notif-placeholder {
  color: var(--cor-texto-med);
  font-style: italic;
  font-size: 0.9rem;
}
.notif-item {
  display: flex;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  font-size: 0.9rem;
}
.notif-item .notif-hora {
  font-weight: 700;
  min-width: 3rem;
}
.notif-item.alerta  { background: #FEF3C7; color: #B45309; }
.notif-item.info    { background: #DBEAFE; color: #1D6FA4; }
.notif-item.sucesso { background: #DCFCE7; color: #15803D; }

/* Tags de preço nos produtos */
.preco-tag {
  display: inline-block;
  margin-left: 0.5rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--cor-secundaria);
  background: #DBEAFE;
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
}
```

---

## Passo 4 — Adicionar ao `script.js`

Abra seu `script.js`. O código da Aula 13 (10 seletores) deve estar lá.
Adicione o seguinte **no final do arquivo**, após todo o código existente.

```js
// ══════════════════════════════════════════════════════════
// AULA 14 — Manipulação de Conteúdo: textContent e innerHTML
// ══════════════════════════════════════════════════════════
// Este bloco é adicionado ao final do script.js existente.
// O código da Aula 13 (seletores) permanece acima, intacto.

console.log('--- Aula 14: textContent, innerText, innerHTML ---');

// TAREFA 01 — Leia o título via textContent
const tituloPainel = document.getElementById('titulo-painel');
console.log('Título:', tituloPainel.textContent);

// TAREFA 02 — Atualize o subtítulo via textContent
const subtitulo = document.getElementById('subtitulo-painel');
// PREENCHA_AQUI: subtitulo.textContent = '...'

// TAREFA 03 — Atualize o status-sistema via textContent
// + adicione a classe CSS 'online' ao elemento
const statusSistema = document.getElementById('status-sistema');
// PREENCHA_AQUI

// TAREFA 04 — Saudação: dado externo → textContent obrigatório
const nomeColaborador = 'Ana Lima'; // simulação de login
const saudacaoEl = document.getElementById('saudacao-colaborador');
// PREENCHA_AQUI: saudacaoEl.textContent = `Bem-vinda, ${nomeColaborador}! 👋`

// TAREFA 05 — textContent vs innerText
// Selecione #secao-saudacao e compare os dois no console
const secaoSaudacao = document.getElementById('secao-saudacao');
console.log('textContent:', /* PREENCHA_AQUI */ '');
console.log('innerText:  ', /* PREENCHA_AQUI */ '');

// TAREFA 06 — Métricas via textContent (4 valores)
const dadosDia = { tarefas: 12, reunioes: 3, mensagens: 7, produtividade: '94%' };
// PREENCHA_AQUI: 4 linhas, uma para cada métrica

// TAREFA 07 — Notificações via innerHTML
const notificacoes = [
  { tipo: 'alerta',  hora: '09:14', msg: 'Reunião de sprint em 15 minutos' },
  { tipo: 'info',    hora: '09:30', msg: 'Backup diário concluído com sucesso' },
  { tipo: 'sucesso', hora: '10:05', msg: 'Deploy em produção aprovado' },
  { tipo: 'alerta',  hora: '11:22', msg: 'Prazo de entrega: amanhã 18h' },
];
const listaNotificacoes = document.getElementById('lista-notificacoes');
// PREENCHA_AQUI: innerHTML com .map().join('')

// TAREFA 08 — Leia o innerHTML gerado (primeiros 100 chars)
// PREENCHA_AQUI: console.log(listaNotificacoes.innerHTML.slice(0,100))

// TAREFA 09 — Preços dos produtos via textContent
// PREENCHA_AQUI: 3 linhas, uma para cada produto

// TAREFA 10 — Regra de ouro: escreva nos comentários
// "Dado do usuário → textContent; HTML próprio → innerHTML"
console.log('Aula 14 carregada ✅');
```

> **Atenção:** não delete o código da Aula 13. O `script.js` agora tem
> o código das duas aulas. Cada aula acumula sobre as anteriores.

---

## Passo 5 — Verificar

Abra o `index.html` no navegador → F12 → Console.
Nenhum erro vermelho deve aparecer.
O console deve mostrar:
```
--- Aula 14: textContent, innerText, innerHTML ---
Título: Painel Colaborador J&F
Aula 14 carregada ✅
```

---

## Passo 6 — Commit

```bash
git add .
git commit -m "feat: aula 14 — textContent, innerText e innerHTML no painel"
git push origin main
```

---

## O que vem na Aula 15

Na próxima aula você vai aprender `createElement`, `append`, `prepend` e `remove`.
Vamos usar o array de produtos que já existe no seu painel para gerar
os cards dinamicamente — em vez de ter o HTML escrito à mão.

**Prepare-se:** seu `<ul id="lista">` com os 3 produtos vai crescer para 6+
itens gerados por JavaScript. O HTML dos `<li>` vai ser criado pelo script,
não mais pelo HTML.
