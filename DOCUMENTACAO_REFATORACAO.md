# Documentação de Modificações (camada de interatividade)

## Preservação do backup

- O conteúdo original foi preservado sem alterações em: `backup_original/`
- A página principal (`src/index.html`) mantém os mesmos textos, seções e dados (tabela/listas/formulário), alterando apenas:
  - organização de pastas (`src/` e `assets/`)
  - caminhos relativos para imagens e vídeos
  - classes/estrutura de layout para aproveitar Bootstrap

## Alterações aplicadas no projeto atual

### 1) Estrutura e caminhos

- Imagens e vídeos foram centralizados em `assets/images/` e `assets/videos/`
- As páginas em `src/` passam a referenciar assets via caminhos relativos (ex.: `../assets/images/...`)

### 2) Interface (redesign sem mudar conteúdo)

- Navbar convertida para componente Bootstrap (`navbar` + `collapse`) mantendo os rótulos originais:
  - HOME / Apresentação / Ver projetos / Contatos
- Seções originais mantidas (IDs e conteúdo):
  - `home`, `video`, `sobre`, `tabela-projetos`, `ver-projetos`, `servico-mobile`, `formulario`
- Tabela recebeu classes Bootstrap para melhorar leitura e responsividade sem alterar dados.

### 2.1) Padronização acadêmica

- IDs padronizados para lowercase com hífens (ex.: `navbar-principal`, `formulario-form`)
- Estrutura de grid aplicada nas seções com `container` + `row` + `col-*` para facilitar entendimento (mobile-first)
- `padding-top` no `body` para compensar o `fixed-top` (evita que o conteúdo fique “por baixo” da navbar)

### 3) Interatividade e animações (CSS puro)

Arquivo: `src/styles/site.css`

- Variáveis CSS para paleta principal (cores e tempos de transição)
- BEM simplificado em classes próprias (ex.: `.portfolio__hint`, `.portfolio__message`)
- Transições suaves em links, botões e inputs
- Hover effects (ex.: underline animado na navbar e elevação de cards/blocos)
- Microinterações em botões (`:hover` com sombra e `:active` com “pressionado”)
- Feedback visual no formulário após envio (classe `is-sent` aplicada por JS)
- Acessibilidade: suporte a `prefers-reduced-motion: reduce` para reduzir animações

### 4) JavaScript essencial (sem complexidade)

Arquivo: `src/scripts/main.js`

- Funções pequenas e comentadas (didático para iniciantes)
- Validação do formulário (nome, email e mensagem) com HTML5 + Bootstrap (`was-validated`)
- `alert()` com mensagem personalizada no envio
- Botão com mensagem dinâmica (altera texto ao clicar)
- Mostrar/ocultar detalhes na seção “Sobre”
- Exibição e ocultação do resumo de dados capturados (sem backend)

## Testes realizados

### Responsividade

- Layout mobile-first com Bootstrap (navbar colapsável)
- Tabela em wrapper `table-responsive`
- Seções conferidas em larguras aproximadas:
  - mobile (\~360px), tablet (\~768px), desktop (≥992px)

### Compatibilidade cross-browser (boas práticas adotadas)

- Animações e transições com CSS padrão (sem APIs experimentais)
- Uso de `prefers-reduced-motion` para acessibilidade
- Interações críticas dependem apenas do Bootstrap Bundle (Collapse) e HTML5 (validação)

