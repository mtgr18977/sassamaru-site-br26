'use strict';
/**
 * Balanço da temporada (datasets/balanco-2026.js, gerado por scripts/gerar_balanco.js, lido por apps/balanco.html):
 * os totais fecham entre si e, enquanto o CSV ainda termina em 2026, batem com a tabela final calculada dos resultados.
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const M = require('../modelos/model.js');
const C = require('../modelos/competicoes.js');
const D = require('../datasets/balanco-2026.js');

let passed = 0, failed = 0;
const ok = (c, msg) => { if (c) { console.log(`  ✓ ${msg}`); passed++; } else { console.error(`  ✗ ${msg}`); failed++; } };
const section = (n) => console.log(`\n${n}`);
const soma = (a, f) => a.reduce((s, x) => s + f(x), 0);

section('Totais do balanço');
const G = D.geral;
ok(G.jogos === 380, '380 jogos (uma temporada completa)');
ok(soma(D.porResultado, (r) => r.jogos) === G.jogos, 'resultados reais somam os jogos');
ok(soma(D.porResultado, (r) => r.apontados) === G.jogos, 'resultados apontados somam os jogos');
ok(soma(D.porResultado, (r) => r.acertos) === G.acertos, 'acertos por resultado somam os acertos');
ok(soma(D.porFase, (f) => f.jogos) === G.jogos && soma(D.porFase, (f) => f.acertos) === G.acertos, 'fases da temporada somam jogos e acertos');
ok(soma(D.confianca, (c) => c.jogos) === G.jogos && soma(D.confianca, (c) => c.acertos) === G.acertos, 'faixas de confiança somam jogos e acertos');
ok(D.porFase[0].de === 1 && D.porFase[D.porFase.length - 1].ate === 38, 'as fases cobrem as rodadas 1 a 38');
ok(G.logLoss < G.logLossBase, `o modelo (${G.logLoss}) bate a taxa-base (${G.logLossBase}) em log-loss na temporada`);
ok(G.acertos / G.jogos > 0.45 && G.acertos / G.jogos < 0.6, 'acurácia plausível (45–60%)');
ok(D.maioresErros.every((j, i, a) => i === 0 || a[i - 1].preal <= j.preal), 'maiores erros em ordem crescente de chance dada ao ocorrido');
ok(D.maioresAcertos.every((j) => j.preal >= 0.5), 'acertos mais confiantes têm chance ≥ 50% ao vencedor');

section('Empates: chance prevista × frequência real');
{
  const E = D.empates, emp = D.porResultado.find((r) => r.res === 'D');
  ok(E.jogos === G.jogos && E.empates === emp.jogos, 'empates do bloco = empates por resultado');
  ok(Math.abs(E.prevista - emp.probMedia) < 0.0015, 'chance média de empate igual à de porResultado');
  ok(soma(E.grupos, (g) => g.jogos) === E.jogos && soma(E.grupos, (g) => g.empates) === E.empates, 'grupos somam jogos e empates');
  ok(E.grupos.every((g, i, a) => g.de <= g.ate && (i === 0 || a[i - 1].ate <= g.de)), 'grupos em ordem crescente de chance de empate, sem sobreposição');
  ok(E.grupos.every((g) => g.prevista >= g.de && g.prevista <= g.ate), 'média de cada grupo dentro da faixa');
  ok(E.grupos[0].de === E.min && E.grupos[E.grupos.length - 1].ate === E.max, 'faixas vão do mínimo ao máximo da temporada');
  ok(soma(E.placares, (p) => p.reais) === E.empates, '0×0 + 1×1 + 2×2 ou mais = todos os empates');
  ok(Math.abs(soma(E.placares, (p) => p.prevista) - E.prevista) < 0.003, 'chances por placar somam a chance de empate');
  ok(E.auc > 0 && E.auc < 1 && E.brier > 0 && E.brierTaxaReal > 0, 'AUC e Brier dentro dos limites');
  ok(E.max < 1 / 3 && emp.apontados === 0, 'chance de empate sempre abaixo de 1/3, então o empate nunca é o resultado mais provável (a barra do empate é zero)');
  ok(E.rho.reajustes === Math.ceil(38 / D.refitACada) && E.rho.min <= E.rho.max, `ρ registrado nos ${Math.ceil(38 / D.refitACada)} reajustes`);
}

section('Clubes e classificação final');
ok(D.clubes.length === 20 && D.classificacaoFinal.length === 20, '20 clubes');
ok(D.clubes.every((c) => c.jogos === 38), 'cada clube tem 38 jogos');
ok(D.clubes.every((c) => c.esperados > 15 && c.esperados < 95), 'pontos esperados plausíveis');
ok(D.clubes.every((c, i, a) => i === 0 || (a[i - 1].reais - a[i - 1].esperados) >= (c.reais - c.esperados)), 'clubes ordenados de quem mais superou o esperado para quem menos');
ok(D.rebaixados.length === 4 && D.campeao === D.classificacaoFinal[0].t, 'campeão e 4 rebaixados definidos');
{
  const comp = C.obter('serie-a');
  if (comp.ultimaTemporadaNoCsv !== D.temporada) {
    console.log('  – CSV já não termina em 2026: comparação com a tabela final pulada');
  } else {
    const txt = fs.readFileSync(path.join(ROOT, comp.csv), 'utf8').trim().split(/\r?\n/), cab = txt[0].split(',');
    const rows = txt.slice(1).map((l) => { const v = l.split(','), o = {}; cab.forEach((k, i) => { o[k] = v[i]; }); return o; });
    const st = M.computeSeasonState(rows);
    ok(st.remaining.length === 0, 'o CSV tem a temporada 2026 completa');
    ok(st.teams.every((t, i) => D.classificacaoFinal[i].t === t && D.classificacaoFinal[i].pts === st.standings.get(t).pts), 'classificação final igual à calculada do CSV');
    const real = new Map(D.clubes.map((c) => [c.t, c.reais]));
    ok(st.teams.every((t) => real.get(t) === st.standings.get(t).pts), 'pontos reais por clube iguais à tabela do CSV');
    ok(JSON.stringify(D.rebaixados) === JSON.stringify(st.teams.slice(-4)), 'os 4 últimos da tabela são os rebaixados');
  }
}

section('Projeções ao longo do ano');
const K = D.checkpoints;
ok(K.length >= 6 && K.every((c, i) => i === 0 || K[i - 1].rodada < c.rodada), 'checkpoints em ordem crescente de rodada');
ok(K.every((c) => c.jogosRestantes === (38 - c.rodada) * 10), 'em cada checkpoint faltam 10 jogos por rodada que ainda não houve');
ok(K.every((c) => Object.values(c.titulo).every((p) => p >= 0 && p <= 100) && Object.values(c.queda).every((p) => p >= 0 && p <= 100)), 'probabilidades entre 0 e 100');
ok(K.every((c) => Object.values(c.titulo).reduce((s, p) => s + p, 0) <= 100.5), 'chances de título dos três primeiros somam no máximo 100%');
ok(K[K.length - 1].erroPontos < K[0].erroPontos, 'o erro da projeção de pontos diminui até o fim');
ok(K.every((c) => c.acertosG6 >= 0 && c.acertosG6 <= 6 && c.acertosZ4 >= 0 && c.acertosZ4 <= 4), 'acertos de G6 e Z4 dentro dos limites');
ok(D.checkpoints.every((c) => D.rebaixados.every((t) => t in c.queda)), 'o risco de queda dos 4 rebaixados está em todos os checkpoints');

console.log('\n' + '─'.repeat(50));
console.log(`balanco: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
