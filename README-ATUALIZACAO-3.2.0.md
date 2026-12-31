# BAURA BUTCHER — Atualização 3.2.0

## Evolução do Butcher — Fase 1

Esta versão adiciona o sistema híbrido de evolução com especialização única por invasão.

### O que foi adicionado
- Nova opção **EVOLUÇÃO** no menu principal.
- Três árvores permanentes: **Sangue**, **Aura** e **Raiva**.
- Cinco habilidades desbloqueáveis por árvore, com requisitos em cadeia.
- Seleção de uma única especialização para a próxima invasão. A escolha fica bloqueada durante essa invasão.
- Melhorias temporárias da especialização, oferecidas após cada dois combates vencidos.
- Morte remove a especialização e as melhorias temporárias da invasão, preservando desbloqueios permanentes e Fragmentos de Memória.
- Gravações antigas recebem valores padrão para o novo sistema.
- Changelog atualizado para v3.2.0.

### Instalação
1. Faz uma cópia de segurança da pasta atual do jogo.
2. Extrai a pasta `baura-butcher-main` deste ZIP.
3. Substitui os ficheiros da versão anterior pelos desta versão (ou mantém a pasta antiga como backup).
4. Abre `index.html` no navegador.

### Persistência e compatibilidade
- Os desbloqueios permanentes e a especialização preferida são guardados no `localStorage` do navegador.
- Os Fragmentos de Memória existentes não são subtraídos quando compras habilidades. O sistema usa um saldo reservado (`evolutionSpent`) para não afetar os desbloqueios antigos de cartas, relíquias e memórias.
- O progresso temporário da invasão é incluído nas gravações existentes. Saves antigos sem dados de evolução recebem uma especialização padrão.

### Ficheiros novos/alterados
- `js/evolution.js` — definições das árvores, compras, especialização e escolhas temporárias.
- `css/evolution.css` — interface da árvore de evolução.
- `js/game.js` — integração com menu, combate, recompensas, morte e meta-progressão.
- `js/save.js` — compatibilidade com invasões guardadas antes da atualização.
- `index.html` — novo ecrã, botão de menu e carregamento dos recursos.

### Verificações efetuadas
- Sintaxe verificada em todos os ficheiros JavaScript com `node --check`.
- Teste de funcionamento isolado do desbloqueio permanente, preservação da moeda e agendamento de melhoria temporária.
- Verificação de referências locais a CSS/JS no HTML.
