#!/usr/bin/env node
/* Balanço da temporada da Série A: refaz, jogo a jogo, as previsões walk-forward da última temporada do CSV
 * (mesmo método do `npm run test:backtest`: treina só com o passado, refit a cada 4 rodadas) e as projeções de título /
 * rebaixamento em vários pontos do ano, e grava tudo em `datasets/balanco-2026.js` (lido por `apps/balanco.html`).
 *
 *   node scripts/gerar_balanco.js            # grava datasets/balanco-2026.js
 *   node scripts/gerar_balanco.js --stdout   # só imprime o resumo
 *
 * Roda uma vez, depois que a temporada acaba (~15 s). Determinístico: simulações com semente fixa. */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const M = require(path.join(ROOT, 'modelos/model.js'));
const C = require(path.join(ROOT, 'modelos/competicoes.js'));
const S = require(path.join(ROOT, 'modelos/simulacao.js'));

// node scripts/gerar_balanco.js [--comp serie-a|serie-b]   (padrão: serie-a)
const iComp = process.argv.indexOf('--comp');
const comp = C.obter(iComp > 0 ? process.argv[iComp + 1] : 'serie-a');
const EH_B = comp.id === 'serie-b';
const ARQUIVO = EH_B ? 'datasets/balanco-serie-b-2026.js' : 'datasets/balanco-2026.js';
const NOME_DIVISAO = EH_B ? 'Série B' : 'Série A';
const calendario = require(path.join(ROOT, 'datasets/calendario.js'));
const CHECKPOINTS = [5, 10, 15, 19, 24, 28, 32, 34, 36, 37];
const SIMULACOES = 5000;
const REFIT = 4;
M.CONFIG.TRAIN_FROM_SEASON = C.indiceTreino(comp);

const linhas = fs.readFileSync(path.join(ROOT, comp.csv), 'utf8').split('\n');
const cab = linhas[0].split(',').map((s) => s.trim());
const rows = linhas.slice(1).filter((l) => l.trim()).map((l) => { const c = l.split(','); const o = {}; cab.forEach((h, j) => { o[h] = c[j]; }); return o; });
const { parsed, seasons } = M.parseRows(rows);
const si = seasons.length - 1;
const anterior = parsed.filter((p) => p.season < si && p.season >= M.CONFIG.TRAIN_FROM_SEASON);
const atual = parsed.filter((p) => p.season === si);
const toRows = (gs) => gs.map((g) => ({ [M.CONFIG.DATE_COL]: String(g.round), [M.CONFIG.HOME_TEAM_COL]: g.home, [M.CONFIG.AWAY_TEAM_COL]: g.away, [M.CONFIG.HOME_GOALS_COL]: String(g.hg), [M.CONFIG.AWAY_GOALS_COL]: String(g.ag) }));

// grafia de exibição = a do CSV (a última vence), indexada pelo nome normalizado
const nomes = {};
rows.forEach((r) => { nomes[M.normalizeTeam(r.mandante)] = r.mandante; nomes[M.normalizeTeam(r.visitante)] = r.visitante; });
const nome = (t) => nomes[t] || t;
const r1 = (x) => Math.round(x * 10) / 10, r3 = (x) => Math.round(x * 1000) / 1000;

// ── 1. previsões walk-forward, jogo a jogo ──
const rodadas = [...new Set(atual.map((g) => g.round))].sort((a, b) => a - b);
let modelo = null, ultimo = -Infinity;
const J = [], rhos = [];
for (const rd of rodadas) {
  if (!modelo || rd - ultimo >= REFIT) { modelo = M.buildModel(toRows(anterior.concat(atual.filter((g) => g.round < rd))), { trainFromSeason: 0 }); ultimo = rd; rhos.push(modelo.dc.rho); }
  for (const g of atual.filter((x) => x.round === rd)) {
    const p = M.predictMatch(g.home, g.away, modelo);
    const real = g.hg > g.ag ? 0 : g.hg === g.ag ? 1 : 2;
    const pr = [p.pH, p.pD, p.pA];
    const pick = pr.indexOf(Math.max(...pr));
    // placares de empate (grade já com a correção de Dixon-Coles) e a chance de empate sem a correção (Poisson puro, mesmos λ)
    const tot = [...p.scoreAdj.values()].reduce((s, v) => s + v, 0);
    let pD0 = 0, t0 = 0;
    for (let h = 0; h <= p.maxGoals; h++) for (let a = 0; a <= p.maxGoals; a++) { const v = M.poissonProb(p.lamH, h) * M.poissonProb(p.lamA, a); t0 += v; if (h === a) pD0 += v; }
    J.push({ rodada: rd, home: g.home, away: g.away, hg: g.hg, ag: g.ag, pr, real, pick, preal: pr[real], conf: pr[pick], lamH: p.lamH, lamA: p.lamA, best: p.bestScore,
      p00: p.scoreAdj.get('0,0') / tot, p11: p.scoreAdj.get('1,1') / tot, pD0: pD0 / t0 });
  }
}
const n = J.length, soma = (f) => J.reduce((s, j) => s + f(j), 0);
const acertos = soma((j) => (j.pick === j.real ? 1 : 0));
const taxaBase = comp.taxaBase, base = [taxaBase.pH, taxaBase.pD, taxaBase.pA];

const geral = {
  jogos: n, acertos,
  logLoss: r3(soma((j) => -Math.log(j.preal)) / n),
  logLossBase: r3(soma((j) => -Math.log(base[j.real])) / n),
  placarExato: soma((j) => (`${j.hg}–${j.ag}` === j.best ? 1 : 0)),
  golsPrevistos: r3(soma((j) => j.lamH + j.lamA) / n), golsReais: r3(soma((j) => j.hg + j.ag) / n),
};
const porResultado = [0, 1, 2].map((k) => ({
  res: ['H', 'D', 'A'][k], jogos: J.filter((j) => j.real === k).length, acertos: J.filter((j) => j.real === k && j.pick === k).length,
  apontados: J.filter((j) => j.pick === k).length, probMedia: r3(soma((j) => j.pr[k]) / n), freqReal: r3(J.filter((j) => j.real === k).length / n),
}));
const FASES = [[1, 10], [11, 19], [20, 28], [29, 38]];
const porFase = FASES.map(([de, ate]) => {
  const g = J.filter((j) => j.rodada >= de && j.rodada <= ate);
  return { de, ate, jogos: g.length, acertos: g.filter((j) => j.pick === j.real).length, logLoss: r3(g.reduce((s, j) => s - Math.log(j.preal), 0) / g.length) };
});
const FAIXAS = [[0, 0.45], [0.45, 0.55], [0.55, 0.65], [0.65, 1.01]];
const confianca = FAIXAS.map(([a, b]) => {
  const g = J.filter((j) => j.conf >= a && j.conf < b);
  return { de: a, ate: Math.min(b, 1), jogos: g.length, acertos: g.filter((j) => j.pick === j.real).length, prevista: r3(g.reduce((s, j) => s + j.conf, 0) / g.length) };
});
// empates: a chance de empate que o modelo deu a cada jogo bate com a frequência real? (o 1X2 nunca aponta empate, então
// a pergunta só se responde olhando a probabilidade). Cinco grupos iguais, do menor para o maior risco de empate.
const r4 = (x) => Math.round(x * 10000) / 10000;
const GRUPOS = 5, porPD = J.slice().sort((a, b) => a.pr[1] - b.pr[1]);
const ehEmpate = (j) => j.real === 1;
const nEmpates = J.filter(ehEmpate).length, taxaEmp = nEmpates / n;
let paresAcima = 0;   // AUC: em quantos pares (empatou × não empatou) o que empatou recebeu mais chance de empate
for (const a of J.filter(ehEmpate)) for (const c of J.filter((j) => !ehEmpate(j))) paresAcima += a.pr[1] > c.pr[1] ? 1 : a.pr[1] === c.pr[1] ? 0.5 : 0;
const empates = {
  jogos: n, empates: nEmpates,
  prevista: r3(soma((j) => j.pr[1]) / n), semCorrecao: r3(soma((j) => j.pD0) / n),
  min: r3(porPD[0].pr[1]), max: r3(porPD[n - 1].pr[1]),
  grupos: Array.from({ length: GRUPOS }, (_, i) => {
    const g = porPD.slice(Math.round((i * n) / GRUPOS), Math.round(((i + 1) * n) / GRUPOS));
    return { de: r3(g[0].pr[1]), ate: r3(g[g.length - 1].pr[1]), jogos: g.length, prevista: r3(g.reduce((s, j) => s + j.pr[1], 0) / g.length), empates: g.filter(ehEmpate).length };
  }),
  placares: [
    { placar: '0-0', prevista: r3(soma((j) => j.p00) / n), reais: J.filter((j) => j.hg === 0 && j.ag === 0).length },
    { placar: '1-1', prevista: r3(soma((j) => j.p11) / n), reais: J.filter((j) => j.hg === 1 && j.ag === 1).length },
    { placar: '2-2+', prevista: r3(soma((j) => j.pr[1] - j.p00 - j.p11) / n), reais: J.filter((j) => j.hg === j.ag && j.hg >= 2).length },
  ],
  brier: r4(soma((j) => (j.pr[1] - (ehEmpate(j) ? 1 : 0)) ** 2) / n),
  brierTaxaReal: r4(soma((j) => (taxaEmp - (ehEmpate(j) ? 1 : 0)) ** 2) / n),
  auc: r3(paresAcima / (nEmpates * (n - nEmpates))),
  rho: { min: r3(Math.min(...rhos)), max: r3(Math.max(...rhos)), reajustes: rhos.length },
};
const jogoOut = (j) =>({ rodada: j.rodada, mandante: nome(j.home), visitante: nome(j.away), gm: j.hg, gv: j.ag, pH: r3(j.pr[0]), pD: r3(j.pr[1]), pA: r3(j.pr[2]), preal: r3(j.preal) });
const maioresErros = J.slice().sort((a, b) => a.preal - b.preal).slice(0, 6).map(jogoOut);
const maioresAcertos = J.filter((j) => j.pick === j.real).sort((a, b) => b.conf - a.conf).slice(0, 5).map(jogoOut);

// ── 2. pontos esperados × reais, por clube ──
const clubes = [];
for (const t of new Set(J.flatMap((j) => [j.home, j.away]))) {
  let esp = 0, real = 0, ok = 0, jg = 0;
  for (const j of J) {
    const casa = j.home === t; if (!casa && j.away !== t) continue;
    const pw = casa ? j.pr[0] : j.pr[2], pl = casa ? j.pr[2] : j.pr[0];
    esp += 3 * pw + j.pr[1];
    const meu = casa ? j.hg : j.ag, deles = casa ? j.ag : j.hg;
    real += meu > deles ? 3 : meu === deles ? 1 : 0;
    ok += j.pick === j.real ? 1 : 0; jg++;
  }
  clubes.push({ t, nome: nome(t), esperados: r1(esp), reais: real, acertos: ok, jogos: jg });
}
clubes.sort((a, b) => (b.reais - b.esperados) - (a.reais - a.esperados));

const estadoFinal = M.computeSeasonState(rows);
const tabelaFinal = estadoFinal.teams, ptsFinais = {};
tabelaFinal.forEach((t) => { ptsFinais[t] = estadoFinal.standings.get(t).pts; });

// ── 2b. Série B: de onde veio cada clube (a pergunta é se o modelo, que só conhece a B, erra mais com quem chegou de fora) ──
let origens = null;
if (EH_B) {
  const csvA = fs.readFileSync(path.join(ROOT, C.obter('serie-a').csv), 'utf8').split('\n');
  const cabA = csvA[0].split(',').map((x) => x.trim());
  const rowsA = csvA.slice(1).filter((l) => l.trim()).map((l) => { const c = l.split(','); const o = {}; cabA.forEach((h, j) => { o[h] = c[j]; }); return o; });
  // A temporada 2025 da A está no CSV sem número de rodada, e o modelo a descarta (parseRows): por isso a lista
  // de clubes vem das últimas 760 linhas do arquivo (2025 e 2026, 380 jogos cada), não das temporadas detectadas.
  const viaA = new Set(rowsA.slice(-760, -380).flatMap((r) => [M.normalizeTeam(r.mandante), M.normalizeTeam(r.visitante)]));
  if (viaA.size !== 20) throw new Error('as 380 linhas da A 2025 deveriam ter 20 clubes, vieram ' + viaA.size);
  const naB = new Set(parsed.filter((g) => g.season >= si - 3 && g.season < si).flatMap((g) => [g.home, g.away]));
  const pos = {}; tabelaFinal.forEach((t, i) => { pos[t] = i + 1; });
  clubes.forEach((c) => { c.origem = viaA.has(c.t) ? 'serie-a' : naB.has(c.t) ? 'serie-b' : 'outra'; c.posicao = pos[c.t]; });
  origens = ['serie-a', 'serie-b', 'outra'].map((o) => {
    const g = clubes.filter((c) => c.origem === o);
    return { origem: o, clubes: g.map((c) => c.t), n: g.length,
      reais: r1(g.reduce((x, c) => x + c.reais, 0) / g.length), esperados: r1(g.reduce((x, c) => x + c.esperados, 0) / g.length),
      posicaoMedia: r1(g.reduce((x, c) => x + c.posicao, 0) / g.length) };
  }).filter((o) => o.n > 0);
}
function acessoB() {
  const conf = calendario['serie-b-2026'].playoff.confrontos.map((c) => C.resumoPlayoff(c).classificado);
  return { acesso: tabelaFinal.slice(0, 2), playoff: tabelaFinal.slice(2, 6), promovidosPlayoff: conf.map((t) => M.normalizeTeam(t)), origens };
}

// ── 3. projeções em vários pontos do ano ──
const G6 = new Set(tabelaFinal.slice(0, 6)), Z4 = new Set(tabelaFinal.slice(-4));
// o que o gráfico do topo acompanha: título na A (1º), acesso direto na B (1º–2º); na B os 4 primeiros da tabela final
const FAIXA_TOPO = EH_B ? [1, 2] : [1, 1];
const TITULO = EH_B ? tabelaFinal.slice(0, 4) : ['flamengo', 'palmeiras', 'cruzeiro'];
const checkpoints = CHECKPOINTS.map((r) => {
  const rr = toRows(anterior.concat(atual.filter((g) => g.round <= r)));
  const mod = M.buildModel(rr, { trainFromSeason: 0 }), st = M.computeSeasonState(rr);
  const sim = S.simularTemporada(M, mod, st, { n: SIMULACOES });
  const pr = (t, a, b) => S.probabilidade(sim, t, a, b);
  const top = (f, k) => st.teams.slice().sort((a, b) => f(b) - f(a)).slice(0, k);
  const titulo = {}, queda = {};
  st.teams.forEach((t) => { titulo[t] = Math.round(pr(t, FAIXA_TOPO[0], FAIXA_TOPO[1]) * 1000) / 10; queda[t] = Math.round(pr(t, 17, 20) * 1000) / 10; });
  return {
    rodada: r, jogosRestantes: st.remaining.length, titulo, queda,
    favorito: top((t) => pr(t, FAIXA_TOPO[0], FAIXA_TOPO[1]), 1)[0],
    erroPontos: r1(tabelaFinal.reduce((s, t) => s + Math.abs(sim.times[t].pontos - ptsFinais[t]), 0) / tabelaFinal.length),
    acertosG6: top((t) => pr(t, 1, 6), 6).filter((t) => G6.has(t)).length,
    acertosZ4: top((t) => pr(t, 17, 20), 4).filter((t) => Z4.has(t)).length,
  };
});
// só guarda o necessário: título dos 3 primeiros colocados e risco de queda de quem terminou do 13º para baixo
const quedaClubes = EH_B ? tabelaFinal.slice(-8) : tabelaFinal.slice(12);
checkpoints.forEach((c) => {
  c.titulo = Object.fromEntries(TITULO.map((t) => [t, c.titulo[t]]));
  c.queda = Object.fromEntries(quedaClubes.map((t) => [t, c.queda[t]]));
});

const dados = {
  competicao: comp.id, temporada: 2026, taxaBase: [taxaBase.pH, taxaBase.pD, taxaBase.pA], simulacoes: SIMULACOES, refitACada: REFIT,
  campeao: tabelaFinal[0], rebaixados: tabelaFinal.slice(-4), classificacaoFinal: tabelaFinal.map((t) => ({ t, nome: nome(t), pts: ptsFinais[t] })),
  geral, porResultado, porFase, confianca, empates, maioresErros, maioresAcertos, clubes, checkpoints,
  topo: { clubes: TITULO, faixa: FAIXA_TOPO }, queda: { clubes: quedaClubes },
};
if (EH_B) Object.assign(dados, acessoB());
if (process.argv.includes('--stdout')) { console.log(JSON.stringify({ geral, porResultado, porFase, empates }, null, 1)); process.exit(0); }
const corpo = JSON.stringify(dados, null, 1);
fs.writeFileSync(path.join(ROOT, ARQUIVO),
`/* Balanço da temporada 2026 da ${NOME_DIVISAO} (previsões walk-forward jogo a jogo + projeções ao longo do ano).
 * GERADO por scripts/gerar_balanco.js${EH_B ? ' --comp serie-b' : ''} — não edite à mão. Lido por apps/balanco.html. */
(function (root, factory) {
  var d = factory();
  if (typeof module === 'object' && module.exports) module.exports = d;
  if (root) { root.BALANCOS = root.BALANCOS || {}; root.BALANCOS['${comp.id}'] = d; }
})(typeof window !== 'undefined' ? window : null, function () {
  return ${corpo};
});
`);
console.log(`ok: ${n} jogos, ${acertos} acertos (${(100 * acertos / n).toFixed(1)}%), log-loss ${geral.logLoss} × ${geral.logLossBase}; ${ARQUIVO}`);
