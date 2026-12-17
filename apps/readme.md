# Apps

Webapps de previsão. Todos aparecem como abas na barra superior do **Sassamaru 2026** (`shell/shell.js`).

| Arquivo | Aba | O que faz |
|---------|-----|-----------|
| `index.html` | **Série A** e **Série B** (sub-aba *Previsão da rodada*) | Rodada de hoje, previsão 1X2, odds e placares; exporta CSV. A divisão é escolhida por `?comp=serie-a` ou `?comp=serie-b` |
| `tabela.html` | **Série A** e **Série B** (sub-aba *Classificação*) | Tabela de classificação calculada dos CSVs de `datasets/` (`computeSeasonState`), com faixas de Libertadores/Sul-Americana/rebaixamento (A) ou acesso/rebaixamento (B). Escolhida por `?comp=` |
| `balanco.html` | **Série A** e **Série B** (sub-aba *Balanço da temporada*; a B usa `?comp=serie-b`, mostra acesso/playoff e uma tabela de pontos reais × esperados por origem do clube) | Balanço da temporada 2026: acerto do 1X2, log-loss contra a taxa-base, acerto por resultado/fase/confiança, empates (chance prevista × frequência real em cinco grupos, placares de empate, AUC, Brier e efeito da correção de Dixon-Coles), maiores erros e acertos, pontos reais × esperados por clube e chances de título e rebaixamento ao longo do ano. Só desenha `datasets/balanco-2026.js` (gerado por `scripts/gerar_balanco.js`); gráficos em SVG/CSS com tokens de tema, cada um com tabela equivalente |
| `temporada.html` | **Série A** e **Série B** (sub-aba *Temporada 2027*; a B usa `?comp=serie-b`). Simula as 380 partidas da temporada que vem, antes de a CBF divulgar a tabela, com os clubes de `datasets/temporada-2027.js`: A mostra campeão, G4, G6 e Z4; B mostra campeão, vice e playoffs (3º–6º). |
| `clubes.html` | **Clubes** | Escudo de cada clube da Série A e da Série B; ao tocar, um modal com as chances na temporada (Monte Carlo de `modelos/simulacao.js` a partir da tabela atual): título, G4, G8, Sul-Americana e cair (A); G2, G6 e cair (B). Carrega os dois CSVs por `fetch`. Escudos: `icons/clubes/*.png` (ver `scripts/baixar_escudos.py`), com brasão SVG gerado se a imagem faltar |
| `bench-selecoes.html` | **Seleções** | Previsão de partidas entre seleções |

`index.html` embute o CSV do Brasileirão em `window.__EMBEDDED_CSV__` (e carrega o da Série B por `fetch`). Ele precisa ficar igual ao CSV de `datasets/` — veja *Atualização de dados* no [README](../README.md).
