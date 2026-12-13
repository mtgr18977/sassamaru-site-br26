# Datasets

Dados usados pelos modelos. Nenhum arquivo daqui é gerado em tempo de execução: tudo é versionado.

| Arquivo | Conteúdo | Atualizado |
|---------|----------|------------|
| `campeonato-brasileiro-limpo.csv` | Brasileirão 2003–2026 (9 545 jogos, 24 temporadas de 380): `ID, rodata, mandante, visitante, vencedor, mandante_Placar, visitante_Placar`. Sem datas; a rodada de 2025 é reconstruída (ver *Armadilhas*). Lido pelo backtest | 2 dez 2026 (temporada 2026 completa) |
| `campeonato-brasileiro-serie-b.csv` | Série B 2007–2026 (20 × 380 jogos, 2026 completa); mesmo formato + coluna `rodada_origem` (`sintetica` até 2025, `cbf` em 2026). Gerado por `scripts/importar_wikipedia_serie_b.py` | 19 out 2026 |
| `serie-b-2026-tabela-cbf.csv` | Tabela básica da CBF da Série B 2026: `rodada, mandante, visitante` dos 380 jogos (rodada real; as datas do PDF são só planejamento). Gerado por `scripts/importar_tabela_cbf.py` | fev 2026 (edição de 06/02) |
| `campeonato-brasileiro-full_ate_2025.csv` | Variante rica do Brasileirão até 2025 (datas reais, arena, técnico, estado). **Sem uso hoje** — é a fonte para recuperar datas e `log γ` por estádio | 2025 |
| `results.csv` | Jogos internacionais de seleções desde 1872 (49 000+ linhas) | 2026 |
| `balanco-2026.js` | Balanço da Série A 2026 (previsões walk-forward jogo a jogo agregadas + projeções ao longo do ano). **Gerado** por `scripts/gerar_balanco.js`, não edite à mão. Lido por `apps/balanco.html` | 4 dez 2026 |
| `balanco-serie-b-2026.js` | Balanço da Série B 2026, mesmo formato mais acesso direto, playoff e origem dos clubes. **Gerado** por `scripts/gerar_balanco.js --comp serie-b`. Lido por `apps/balanco.html?comp=serie-b` | 13 dez 2026 |
| `calendario.js` | Calendário 2026 da Série A e da Série B: janelas das rodadas (`concluida` / `confirmada` / `provisoria` / `semdata`), jogos pendentes e confrontos das rodadas detalhadas. Editado à mão | 9 out 2026 |
| `selecoes.zip` | Fonte original das seleções: `results.csv`, `goalscorers.csv`, `shootouts.csv`, `former_names.csv` (só `results.csv` é usado) | fev 2026 |

## Ao acrescentar resultados

`campeonato-brasileiro-limpo.csv` tem de ficar **idêntico** aos blocos `window.__EMBEDDED_CSV__` de `apps/index.html` e de `simulacoes/bench-brasileirao2026.html`. O passo a passo completo (calendário, testes, cache) está na seção *Atualização de dados* do [README](../README.md).

## Armadilhas conhecidas

- **Rodadas da Série A 2025 (IDs 8786–9165) foram reconstruídas**, não vieram prontas: o CSV original não tinha `rodata` nesse bloco (e `removeDuplicateBlock()` o descartava, então o modelo da A nunca via 2025). As rodadas saem das datas de `campeonato-brasileiro-full_ate_2025.csv` com duas regras do calendário (cada clube joga uma vez por rodada; o returno repete o turno com o mando invertido, rodada _r_ + 19) e um solver de restrições (CP-SAT) que escolhe, entre as soluções válidas, a mais próxima da ordem por data. Conferido contra a tabela "Desempenho por rodada" da Wikipédia: rodadas 1–14 e 18–38 batem; só 15–17 divergem, por causa de 6 clubes com jogos adiados (Palmeiras, Vitória, Vasco, Santos, Botafogo, Bahia). Nos ~19 jogos adiados a atribuição é a menos certa: o erro possível é a ida e a volta do mesmo confronto trocadas (19 rodadas) ou, em poucos casos, uma diferença de 3 rodadas (por exemplo 15 × 18 em Palmeiras×Vitória). Para o modelo, que mede o tempo em rodadas, isso pesa pouco. O bloco foi ainda **reordenado** por rodada e data (como nas outras temporadas): `detectSeasons` exige a rodada 1 no começo da temporada, e na ordem original (rodada 38 primeiro) a 2025 se fundia com a 2026. `tests/competicoes.test.js` pina as 24 temporadas × 380 jogos.
- Mantenha o nome do clube **idêntico** entre divisões (mapa `CANONICO` do importador); do contrário o modelo não reconhece um clube promovido.
- `tests/competicoes.test.js` falha se um jogo listado em `pendentes` já estiver no CSV.
