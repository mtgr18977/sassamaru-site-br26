/* Clubes da temporada 2027 — editado à mão.
 *
 * Série A 2027 = os 16 primeiros da Série A 2026 + os 4 primeiros da Série B 2026 (sobem: Novorizontino, Juventude e
 * os dois vencedores do playoff de acesso, Vila Nova e Fortaleza).
 * Série B 2027 = os 12 clubes que ficaram na B + os 4 rebaixados da A + os 4 que subiram da Série C.
 * O calendário (datas e rodadas) da CBF para 2027 ainda não foi divulgado: a página simula os 380 jogos
 * de ida e volta, sem datas. Quando a tabela sair, é só acrescentá-la em datasets/calendario.js.
 *
 * `clubes`: nome de exibição (a grafia dos CSVs, porque o modelo reconhece o clube pelo nome normalizado).
 * `origem`: de onde o clube veio — 'fica' (já estava na divisão), 'sobe' (veio da divisão de baixo),
 *           'cai' (rebaixado da divisão de cima) ou 'serieC' (estreante na Série B, sem histórico no dataset).
 * tests/competicoes.test.js confere que isto bate com a classificação final de 2026 nos CSVs.
 */
(function (root, factory) {
  var data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  if (root) root.TEMPORADA_2027 = data;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  var F = 'fica', S = 'sobe', C = 'cai', N = 'serieC';
  return {
    temporada: 2027,
    atualizadoEm: '2026-12-17',
    'serie-a': {
      fonte: 'Classificação final da Série A e da Série B 2026 (CSVs do projeto) e playoff de acesso',
      clubes: [
        ['Flamengo', F], ['Palmeiras', F], ['Cruzeiro', F], ['Fluminense', F], ['Bahia', F], ['Athletico Paranaense', F],
        ['Santos', F], ['Bragantino', F], ['Vasco', F], ['Atlético Mineiro', F], ['São Paulo', F], ['Corinthians', F],
        ['Coritiba', F], ['Vitória', F], ['Grêmio', F], ['Mirassol', F],
        ['Novorizontino', S], ['Juventude', S], ['Vila Nova', S], ['Fortaleza', S],
      ],
    },
    'serie-b': {
      fonte: 'Classificação final da Série B 2026 (CSV do projeto), rebaixados da Série A 2026 e acesso da Série C (CBF/imprensa)',
      clubes: [
        ['Criciúma', F], ['Atlético-GO', F], ['CRB', F], ['Goiás', F], ['Sport', F], ['Operário Ferroviário', F],
        ['São Bernardo', F], ['Botafogo-SP', F], ['Athletic', F], ['Cuiabá', F], ['Náutico', F], ['Ceará', F],
        ['Internacional', C], ['Botafogo', C], ['Remo', C], ['Chapecoense', C],
        ['Maringá', N], ['Ferroviária', N], ['Santa Cruz', N], ['Inter de Limeira', N],
      ],
    },
  };
});
