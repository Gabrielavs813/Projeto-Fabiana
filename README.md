# Projeto Bootstrap (Gabriel Alves)

Autor: Gabriel Alves Oliveira  
Data: 2026-05-04  
Propósito: Portfólio acadêmico (Bootstrap 5) com HTML/CSS/JS básicos.

Projeto estático com Bootstrap 5 e camada de interatividade leve (CSS puro), mantendo integralmente os textos/dados do conteúdo original preservado em `backup_original/`.

## Estrutura de pastas

- `src/`  
  Arquivos de código (HTML/CSS/JavaScript).
  - `index.html` (página principal)
  - `nexus.html` (página do projeto Nexus)
  - `styles/` (CSS)
  - `scripts/` (JavaScript)
- `assets/`
  - `images/` (imagens)
  - `videos/` (vídeos)

## Como executar

Opção 1 (mais simples):
- Abra o arquivo `src/index.html` no navegador.

Opção 2 (recomendado no VSCode):
- Use a extensão Live Server e execute a partir da pasta do projeto.
- Acesse `src/index.html`.

## Observações técnicas

- Bootstrap 5 via CDN
- Componentes usados: navbar (Collapse), grid, cards, tabelas e formulários
- Interatividade superficial (CSS): hover effects, transições e microinterações
- JavaScript básico em `src/scripts/main.js` (apenas para evitar reload no submit e dar feedback visual)
