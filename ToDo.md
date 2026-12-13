# Sassamaru — ToDo & Próximos Passos

> Estado atual do projeto e melhorias planejadas para os modelos de previsão de futebol.


## Modelo

- [x] **Dixon-Coles completo com iteração MLE — agora em produção**
  Implementado em `modelos/model.js`: gradiente analítico da log-verossimilhança DC (com correção τ e chain rule em log-espaço), penalidades de identificabilidade, 400 iterações Adam. Todos os parâmetros (α ataque, β defesa, γ home advantage, μ base, ρ) estimados conjuntamente com pesos temporais.
  Até então o MLE existia mas estava órfão: as páginas rodavam uma cópia inline sem MLE, com razões empíricas de gols e ρ fixo em −0.10. As três cópias foram unificadas neste arquivo.

- [x] **Backtest walk-forward como trava de regressão**
  `npm run test:backtest` roda o modelo rodada a rodada sobre o dataset real e falha se o log-loss passar do limiar. Inclui RPS e comparação obrigatória contra a taxa-base fixa 47/27/26 — foi essa comparação que revelou que o modelo em produção estava *pior* que o palpite constante (1.069 vs 1.058).

- [x] **Remoção do fator de forma e do fator de descanso**
  Ambos pioravam as previsões no backtest (forma sozinha custava ~0.039 de log-loss). Ver `bench-docs.html` §3.4 e §3.6 para os números. `tests/model.test.js` garante que não voltem sem justificativa.

- [ ] **Modelo de correlação de gols (bivariate Poisson ou Weibull-gamma)**  
  Substitui a independência entre λ_H e λ_A por uma distribuição bivariada que captura correlações negativas (quando um time marca mais, o outro tende a recuar). O modelo de Dixon & Robinson (1998) é uma extensão natural.

- [ ] **Inflação de empates por pressão de resultado**  
  Times que precisam de ponto extra tendem a jogar para o empate. Um fator situacional baseado na diferença de pontos na tabela poderia corrigir a subestimação de empates em rodadas finais.

- [ ] **Calibração isotônica pós-treinamento**  
  Aplicar Platt scaling ou regressão isotônica às probabilidades brutas do modelo. Prioridade baixa: depois da remoção dos multiplicadores ad-hoc a calibração ficou boa (previsto 0.446 vs observado 0.436 na faixa 0.4–0.5). Encolher as probabilidades em direção à taxa-base foi testado e **piora** o log-loss.

- [ ] **Home advantage por estádio/time**
  A primeira tentativa (multiplicador empírico por time, aplicado por cima do γ do MLE) foi removida: contava a vantagem de casa duas vezes e piorava o log-loss. A forma correta é um `log γ_i` por time dentro do vetor de parâmetros, com prior hierárquico (2n+3 → 3n+2), estimado junto com o resto. A coluna `arena` de `datasets/campeonato-brasileiro-full_ate_2025.csv` permitiria fazer isso por estádio.


## App

- [x] **Sassamaru 2026: shell de aplicativo** — barra de abas no topo (`shell/`), página inicial explicando o site, botão "Instalar app", manifest com novo nome e atalhos.
- [x] **Rodada de hoje + contagem regressiva** — `modelos/competicoes.js` + `datasets/calendario.js`, comparados com o relógio do visitante (abas Série A/B e página inicial).
- [x] **Estrutura multi-competição (Série B)** — registro, abas Série A / Série B no topo, `scripts/dados_serie.py`, teste com liga de alta rotatividade.
- [x] **Dados da Série B 2007–2026** — importados da Wikipedia (`scripts/importar_wikipedia_serie_b.py`), 7 600 jogos (2026 completa, 38 rodadas), validados contra campeões/promovidos conhecidos e entre pt/en.
- [x] **Rodadas reais na Série B 2026** — vêm da tabela básica da CBF (`scripts/importar_tabela_cbf.py`). Ainda sintéticas em 2007–2025: falta fonte com a ordem real dos jogos (CBF/ge/soccerway por temporada).
- [ ] **Série B 2006** — sem matriz completa na Wikipedia (en/pt); precisa de outra fonte.
- [ ] **Ganho da Série B é pequeno** (log-loss 1,045 × 1,054): testar prior por divisão (Série A/B/C), `log γ` por time e meia-vida própria.
- [ ] **Clubes sem histórico (promovidos/rebaixados)** — hoje entram como média da liga. Melhor: prior vindo da outra divisão com desconto (Série C→B→A), e `log γ` por time. Medir no backtest da Série B.
  **Série B 2027** (campo de 20): ficam Criciúma, Atlético-GO, CRB, Goiás, Sport, Operário, São Bernardo, Botafogo-SP, Athletic, Cuiabá, Náutico e Ceará; descem da A Internacional, Botafogo, Remo e Chapecoense; sobem da C Maringá, Ferroviária, Santa Cruz e Inter de Limeira (confirmado em CBF/imprensa; Avaí, Londrina, América-MG e Ponte Preta caíram para a C e Novorizontino, Juventude, Vila Nova e Fortaleza subiram). Plano em ordem: (1) prior de rebaixados da A (medição rápida: +0,17 ponto/jogo sobre a média da B em 2017–2025, ≈ +6,6 pontos em 38 jogos; os estreantes da C ficam na média), (2) encolhimento ao fim de cada temporada, (3) peso por temporada (não por rodada) no histórico, cujas rodadas são sintéticas. Cada item só entra se `npm run test:backtest:b` justificar; o balanço da B 2026 (`?comp=serie-b`) é a linha de base (log-loss 1,067 × 1,073 da taxa-base; primeiras 10 rodadas 1,125). Cuidado com nomes: `Inter de Limeira` não pode virar `Internacional` e `Botafogo` (RJ) ≠ `Botafogo-SP`.
- [x] **Série A 2025 sem número de rodada no CSV** — rodadas reconstruídas a partir das datas de `datasets/campeonato-brasileiro-full_ate_2025.csv` (método e incerteza em `datasets/readme.md`) e bloco reordenado por rodada; `parseRows` agora lê 24 temporadas de 380 jogos. Backtest da A (2024–2026, n = 1 140): log-loss 1,016 × 1,048 da taxa-base, acurácia 50,9% × 48,8% (antes 1,027 × 1,055 e 48,8%; as linhas "2024" e "2025" antigas eram 2023 e 2024, deslocadas um ano pela temporada que faltava). Balanço da A 2026 regenerado: 197 acertos (51,8%), log-loss 1,017.
- [ ] **Simulação de temporada para a Série B** — `bench-brasileirao2026.html` tem as zonas da Série A fixas; ler de `Competicoes.zonas` (acesso direto 1º–2º, playoff 3º×6º e 4º×5º em ida e volta com 2 vagas / Z4; usar `Competicoes.obter('serie-b').playoffAcesso`).
- [x] **Playoff de acesso da Série B** — em `datasets/calendario.js` (`playoff`), mostrado na Classificação e carregado na Previsão da rodada. Atualizar a cada jogo (ida 22/11; volta 27 e 28/11): preencher `placar`. Ainda fora do app: simulação do mata-mata (probabilidade de subir) com o modelo.
- [ ] **Calendário automático** — hoje editado à mão após cada divulgação da CBF; um script que leia a tabela da CBF e gere `calendario.js`.
- [ ] **Navegação sem recarregar a página** — hoje cada aba é uma página; um roteador leve manteria o modelo em memória entre abas.
- [ ] **Home com números ao vivo** — a página inicial (`index.html`) usa números escritos à mão; gerá-los do CSV evitaria divergência.

## Dados

- [x] **Dados do Brasileirão atualizados até 13 out 2026** — rodada 30 completa + adiados da 21ª (São Paulo 1×2 Santos, Atlético-MG 1×0 Bragantino); corrigidos dois jogos antigos (Botafogo 2×3 Athletico-PR, rodada 24, e o mando de Atlético-MG 1×1 Botafogo, rodada 15). Pendente: Chapecoense × Vasco.

- [ ] **Atualização automática do CSV via API**  
  Integrar com APIs públicas (Sofascore, ESPN, football-data.org) para atualizar o dataset automaticamente após cada rodada, sem necessidade de atualização manual do arquivo.

- [ ] **Inclusão de dados de posse, chutes a gol e xG**  
  Expected Goals (xG) é substancialmente mais preditivo do que gols marcados para estimar a força real de um time. Datasets públicos como o Statsbomb Open Data ou a API do Understat contêm xG histórico.

- [ ] **Séries C e estaduais** — a Série B já está no repositório; falta a Série C para o prior de clubes que sobem/descem (veja *Clubes sem histórico* em App).

- [ ] **Datas reais no dataset do Brasileirão**  
  O CSV atual usa apenas o número da rodada, sem data. Com datas reais seria possível usar decay date-based (como no modelo de seleções), que é mais preciso durante a janela de transferências ou após longos períodos sem jogos.


## Interface

- [ ] **Modo "o que mudou" — comparação de rodadas**  
  Permitir ao usuário rodar o modelo em duas rodadas diferentes e ver como as probabilidades mudaram para cada confronto, com setas de variação e destaques automáticos.

- [x] **Exportação de resultados como CSV / JSON**
  Implementado em `apps/index.html`: botão de exportação que gera CSV com todas as previsões da rodada.

- [ ] **Modo mobile otimizado para o bench-rodada**  
  A tabela de resultados com 9 colunas não é legível em tela pequena. Uma visualização alternativa em cards verticais para mobile melhoraria a usabilidade.

- [x] **Bracket visual interativo para a Copa 2026**
  Implementado em `simulacoes/bench-copa2026.html`: layout estilo ESPN com chaveamento visual completo da fase eliminatória.


## Infraestrutura

- [x] **Testes automatizados para o modelo de seleções**
  Implementado em `tests/selecoes-model.test.js`: 111 testes cobrindo helpers matemáticos, pesos temporais, buildModel e predict. Roda via `npm test`, que agora executa as quatro suítes (antes rodava só `model.test.js`, e por isso uma falha em `applyDC` passou despercebida).

- [x] **Web Worker para o Monte Carlo**
  Já implementado em `apps/index.html` (worker criado via blob). 5 000 simulações rodam em ~0.1 s.

- [x] **Monte Carlo a partir do estado real da temporada**
  `simulacoes/bench-brasileirao2026.html` simulava sempre uma temporada virgem de 380 jogos com calendário sintético, ignorando os jogos já disputados — o Internacional, 16º e a 23 pontos do líder, aparecia com 3-4% de chance de título. Agora `computeSeasonState()` (em `modelos/model.js`) devolve a classificação atual e os jogos que faltam, e a simulação parte daí: Inter vai a 0% de título e 12% de Z4. O `apps/index.html` usa o mesmo helper e pré-preenche os jogos restantes.

- [ ] **Compressão do CSV embutido**  
  O CSV do Brasileirão ocupa ~400 KB e o de seleções ~3.7 MB inline no HTML. Comprimir com pako (gzip via JS) reduziria o tamanho dos arquivos em ~70% e aceleraria o carregamento inicial.


## Dívida técnica conhecida

- **`simulacoes/bench-copa2026.html` e `apps/bench-selecoes.html` ainda carregam
  cópias inline do modelo de seleções** (`buildModel` embutido). A mesma unificação já feita
  no modelo de clubes (`modelos/selecoes-model.js`) deveria ser aplicada a elas.
- **A coluna `data` foi descartada** ao gerar o CSV "limpo", mas existe em
  `datasets/campeonato-brasileiro-full_ate_2025.csv`. Recuperá-la permitiria
  decay por data em vez de assumir `roundsPerSeason = 38`.
- **Os três CSVs do Brasileirão** (`datasets/` + dois blocos embutidos) precisam ser
  atualizados juntos a cada rodada; hoje estão em sincronia (9 473 jogos), mas já divergiram antes.
- **Números escritos à mão** em `index.html`, `README.md`, `CLAUDE.md` e `datasets/readme.md`
  (veja *Home com números ao vivo*).
- **`datasets/selecoes.zip`** é uma cópia de fev 2026 (só `results.csv` é usado).

### Resolvido
- ~~Arquivos órfãos~~ — removidos `mundial-2026.html`, `fetch_xg.py`, `campeonatobrasileirolimpo_xg.csv`, `papaparse.min.js` e `datasets/brasileirao-26.zip`. A coleta de xG (item em *Dados*) recomeça do zero se for retomada.
- ~~Linha errada na rodada 7 (`Mirassol x Fortaleza`)~~ — corrigida para `Mirassol x Coritiba`.
- ~~`apps/index.html` com CSV embutido atrasado~~ — em sincronia desde a rodada 31.
