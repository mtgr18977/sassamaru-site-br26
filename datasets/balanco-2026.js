/* Balanço da temporada 2026 da Série A (previsões walk-forward jogo a jogo + projeções ao longo do ano).
 * GERADO por scripts/gerar_balanco.js — não edite à mão. Lido por apps/balanco.html. */
(function (root, factory) {
  var d = factory();
  if (typeof module === 'object' && module.exports) module.exports = d;
  if (root) { root.BALANCOS = root.BALANCOS || {}; root.BALANCOS['serie-a'] = d; }
})(typeof window !== 'undefined' ? window : null, function () {
  return {
 "competicao": "serie-a",
 "temporada": 2026,
 "taxaBase": [
  0.47,
  0.27,
  0.26
 ],
 "simulacoes": 5000,
 "refitACada": 4,
 "campeao": "flamengo",
 "rebaixados": [
  "botafogo",
  "internacional",
  "remo",
  "chapecoense"
 ],
 "classificacaoFinal": [
  {
   "t": "flamengo",
   "nome": "Flamengo",
   "pts": 82
  },
  {
   "t": "palmeiras",
   "nome": "Palmeiras",
   "pts": 75
  },
  {
   "t": "cruzeiro",
   "nome": "Cruzeiro",
   "pts": 72
  },
  {
   "t": "fluminense",
   "nome": "Fluminense",
   "pts": 63
  },
  {
   "t": "bahia",
   "nome": "Bahia",
   "pts": 60
  },
  {
   "t": "athletico paranaense",
   "nome": "Athletico Paranaense",
   "pts": 58
  },
  {
   "t": "santos",
   "nome": "Santos",
   "pts": 56
  },
  {
   "t": "bragantino",
   "nome": "Bragantino",
   "pts": 53
  },
  {
   "t": "vasco",
   "nome": "Vasco",
   "pts": 53
  },
  {
   "t": "atletico mineiro",
   "nome": "Atlético Mineiro",
   "pts": 52
  },
  {
   "t": "sao paulo",
   "nome": "São Paulo",
   "pts": 49
  },
  {
   "t": "corinthians",
   "nome": "Corinthians",
   "pts": 47
  },
  {
   "t": "coritiba",
   "nome": "Coritiba",
   "pts": 47
  },
  {
   "t": "vitoria",
   "nome": "Vitória",
   "pts": 44
  },
  {
   "t": "gremio",
   "nome": "Grêmio",
   "pts": 44
  },
  {
   "t": "mirassol",
   "nome": "Mirassol",
   "pts": 44
  },
  {
   "t": "botafogo",
   "nome": "Botafogo",
   "pts": 43
  },
  {
   "t": "internacional",
   "nome": "Internacional",
   "pts": 41
  },
  {
   "t": "remo",
   "nome": "Remo",
   "pts": 32
  },
  {
   "t": "chapecoense",
   "nome": "Chapecoense",
   "pts": 25
  }
 ],
 "geral": {
  "jogos": 380,
  "acertos": 197,
  "logLoss": 1.017,
  "logLossBase": 1.049,
  "placarExato": 45,
  "golsPrevistos": 2.531,
  "golsReais": 2.661
 },
 "porResultado": [
  {
   "res": "H",
   "jogos": 185,
   "acertos": 166,
   "apontados": 305,
   "probMedia": 0.476,
   "freqReal": 0.487
  },
  {
   "res": "D",
   "jogos": 100,
   "acertos": 0,
   "apontados": 0,
   "probMedia": 0.25,
   "freqReal": 0.263
  },
  {
   "res": "A",
   "jogos": 95,
   "acertos": 31,
   "apontados": 75,
   "probMedia": 0.274,
   "freqReal": 0.25
  }
 ],
 "porFase": [
  {
   "de": 1,
   "ate": 10,
   "jogos": 100,
   "acertos": 51,
   "logLoss": 1.025
  },
  {
   "de": 11,
   "ate": 19,
   "jogos": 90,
   "acertos": 49,
   "logLoss": 1
  },
  {
   "de": 20,
   "ate": 28,
   "jogos": 90,
   "acertos": 38,
   "logLoss": 1.064
  },
  {
   "de": 29,
   "ate": 38,
   "jogos": 100,
   "acertos": 59,
   "logLoss": 0.982
  }
 ],
 "confianca": [
  {
   "de": 0,
   "ate": 0.45,
   "jogos": 141,
   "acertos": 66,
   "prevista": 0.412
  },
  {
   "de": 0.45,
   "ate": 0.55,
   "jogos": 133,
   "acertos": 70,
   "prevista": 0.488
  },
  {
   "de": 0.55,
   "ate": 0.65,
   "jogos": 76,
   "acertos": 41,
   "prevista": 0.605
  },
  {
   "de": 0.65,
   "ate": 1,
   "jogos": 30,
   "acertos": 20,
   "prevista": 0.712
  }
 ],
 "empates": {
  "jogos": 380,
  "empates": 100,
  "prevista": 0.25,
  "semCorrecao": 0.253,
  "min": 0.107,
  "max": 0.302,
  "grupos": [
   {
    "de": 0.107,
    "ate": 0.226,
    "jogos": 76,
    "prevista": 0.2,
    "empates": 17
   },
   {
    "de": 0.227,
    "ate": 0.252,
    "jogos": 76,
    "prevista": 0.241,
    "empates": 20
   },
   {
    "de": 0.252,
    "ate": 0.263,
    "jogos": 76,
    "prevista": 0.258,
    "empates": 25
   },
   {
    "de": 0.263,
    "ate": 0.274,
    "jogos": 76,
    "prevista": 0.268,
    "empates": 19
   },
   {
    "de": 0.274,
    "ate": 0.302,
    "jogos": 76,
    "prevista": 0.281,
    "empates": 19
   }
  ],
  "placares": [
   {
    "placar": "0-0",
    "prevista": 0.08,
    "reais": 22
   },
   {
    "placar": "1-1",
    "prevista": 0.117,
    "reais": 55
   },
   {
    "placar": "2-2+",
    "prevista": 0.052,
    "reais": 23
   }
  ],
  "brier": 0.1953,
  "brierTaxaReal": 0.1939,
  "auc": 0.495,
  "rho": {
   "min": 0.004,
   "max": 0.022,
   "reajustes": 10
  }
 },
 "maioresErros": [
  {
   "rodada": 7,
   "mandante": "Mirassol",
   "visitante": "Coritiba",
   "gm": 0,
   "gv": 1,
   "pH": 0.765,
   "pD": 0.149,
   "pA": 0.087,
   "preal": 0.087
  },
  {
   "rodada": 38,
   "mandante": "Flamengo",
   "visitante": "Chapecoense",
   "gm": 0,
   "gv": 0,
   "pH": 0.844,
   "pD": 0.107,
   "pA": 0.048,
   "preal": 0.107
  },
  {
   "rodada": 14,
   "mandante": "Botafogo",
   "visitante": "Remo",
   "gm": 1,
   "gv": 2,
   "pH": 0.695,
   "pD": 0.181,
   "pA": 0.123,
   "preal": 0.123
  },
  {
   "rodada": 26,
   "mandante": "Corinthians",
   "visitante": "Chapecoense",
   "gm": 1,
   "gv": 2,
   "pH": 0.667,
   "pD": 0.209,
   "pA": 0.125,
   "preal": 0.125
  },
  {
   "rodada": 2,
   "mandante": "Cruzeiro",
   "visitante": "Coritiba",
   "gm": 1,
   "gv": 2,
   "pH": 0.637,
   "pD": 0.228,
   "pA": 0.136,
   "preal": 0.136
  },
  {
   "rodada": 37,
   "mandante": "Chapecoense",
   "visitante": "Palmeiras",
   "gm": 3,
   "gv": 0,
   "pH": 0.141,
   "pD": 0.21,
   "pA": 0.65,
   "preal": 0.141
  }
 ],
 "maioresAcertos": [
  {
   "rodada": 18,
   "mandante": "Palmeiras",
   "visitante": "Chapecoense",
   "gm": 1,
   "gv": 0,
   "pH": 0.807,
   "pD": 0.132,
   "pA": 0.061,
   "preal": 0.807
  },
  {
   "rodada": 34,
   "mandante": "Palmeiras",
   "visitante": "Remo",
   "gm": 6,
   "gv": 1,
   "pH": 0.785,
   "pD": 0.144,
   "pA": 0.071,
   "preal": 0.785
  },
  {
   "rodada": 7,
   "mandante": "Flamengo",
   "visitante": "Remo",
   "gm": 3,
   "gv": 0,
   "pH": 0.766,
   "pD": 0.138,
   "pA": 0.096,
   "preal": 0.766
  },
  {
   "rodada": 18,
   "mandante": "Flamengo",
   "visitante": "Coritiba",
   "gm": 3,
   "gv": 0,
   "pH": 0.764,
   "pD": 0.151,
   "pA": 0.085,
   "preal": 0.764
  },
  {
   "rodada": 24,
   "mandante": "Palmeiras",
   "visitante": "Vasco",
   "gm": 4,
   "gv": 1,
   "pH": 0.749,
   "pD": 0.16,
   "pA": 0.091,
   "preal": 0.749
  }
 ],
 "clubes": [
  {
   "t": "cruzeiro",
   "nome": "Cruzeiro",
   "esperados": 54.9,
   "reais": 72,
   "acertos": 20,
   "jogos": 38
  },
  {
   "t": "flamengo",
   "nome": "Flamengo",
   "esperados": 70.6,
   "reais": 82,
   "acertos": 22,
   "jogos": 38
  },
  {
   "t": "vasco",
   "nome": "Vasco",
   "esperados": 43.4,
   "reais": 53,
   "acertos": 18,
   "jogos": 38
  },
  {
   "t": "bahia",
   "nome": "Bahia",
   "esperados": 50.9,
   "reais": 60,
   "acertos": 17,
   "jogos": 38
  },
  {
   "t": "fluminense",
   "nome": "Fluminense",
   "esperados": 54.3,
   "reais": 63,
   "acertos": 20,
   "jogos": 38
  },
  {
   "t": "coritiba",
   "nome": "Coritiba",
   "esperados": 38.4,
   "reais": 47,
   "acertos": 19,
   "jogos": 38
  },
  {
   "t": "athletico paranaense",
   "nome": "Athletico Paranaense",
   "esperados": 53,
   "reais": 58,
   "acertos": 21,
   "jogos": 38
  },
  {
   "t": "santos",
   "nome": "Santos",
   "esperados": 51.1,
   "reais": 56,
   "acertos": 14,
   "jogos": 38
  },
  {
   "t": "palmeiras",
   "nome": "Palmeiras",
   "esperados": 72,
   "reais": 75,
   "acertos": 20,
   "jogos": 38
  },
  {
   "t": "bragantino",
   "nome": "Bragantino",
   "esperados": 50.7,
   "reais": 53,
   "acertos": 23,
   "jogos": 38
  },
  {
   "t": "vitoria",
   "nome": "Vitória",
   "esperados": 42,
   "reais": 44,
   "acertos": 22,
   "jogos": 38
  },
  {
   "t": "atletico mineiro",
   "nome": "Atlético Mineiro",
   "esperados": 56.4,
   "reais": 52,
   "acertos": 21,
   "jogos": 38
  },
  {
   "t": "sao paulo",
   "nome": "São Paulo",
   "esperados": 54,
   "reais": 49,
   "acertos": 21,
   "jogos": 38
  },
  {
   "t": "corinthians",
   "nome": "Corinthians",
   "esperados": 54.2,
   "reais": 47,
   "acertos": 16,
   "jogos": 38
  },
  {
   "t": "remo",
   "nome": "Remo",
   "esperados": 40.3,
   "reais": 32,
   "acertos": 19,
   "jogos": 38
  },
  {
   "t": "gremio",
   "nome": "Grêmio",
   "esperados": 53.5,
   "reais": 44,
   "acertos": 23,
   "jogos": 38
  },
  {
   "t": "chapecoense",
   "nome": "Chapecoense",
   "esperados": 34.8,
   "reais": 25,
   "acertos": 21,
   "jogos": 38
  },
  {
   "t": "internacional",
   "nome": "Internacional",
   "esperados": 54.1,
   "reais": 41,
   "acertos": 18,
   "jogos": 38
  },
  {
   "t": "botafogo",
   "nome": "Botafogo",
   "esperados": 56.3,
   "reais": 43,
   "acertos": 18,
   "jogos": 38
  },
  {
   "t": "mirassol",
   "nome": "Mirassol",
   "esperados": 60.3,
   "reais": 44,
   "acertos": 21,
   "jogos": 38
  }
 ],
 "checkpoints": [
  {
   "rodada": 5,
   "jogosRestantes": 330,
   "titulo": {
    "flamengo": 38.3,
    "palmeiras": 44.1,
    "cruzeiro": 0.1
   },
   "queda": {
    "coritiba": 59.9,
    "vitoria": 44.9,
    "gremio": 4.2,
    "mirassol": 0.2,
    "botafogo": 5.6,
    "internacional": 12.9,
    "remo": 89.5,
    "chapecoense": 76.3
   },
   "favorito": "palmeiras",
   "erroPontos": 8,
   "acertosG6": 4,
   "acertosZ4": 2
  },
  {
   "rodada": 10,
   "jogosRestantes": 280,
   "titulo": {
    "flamengo": 22.4,
    "palmeiras": 73.8,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 46.3,
    "vitoria": 36.8,
    "gremio": 8.3,
    "mirassol": 10.6,
    "botafogo": 1.6,
    "internacional": 4.8,
    "remo": 84.8,
    "chapecoense": 93.4
   },
   "favorito": "palmeiras",
   "erroPontos": 7.1,
   "acertosG6": 4,
   "acertosZ4": 2
  },
  {
   "rodada": 15,
   "jogosRestantes": 230,
   "titulo": {
    "flamengo": 47,
    "palmeiras": 52.4,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 53.9,
    "vitoria": 26.6,
    "gremio": 14.7,
    "mirassol": 18.5,
    "botafogo": 4.7,
    "internacional": 9.3,
    "remo": 88.3,
    "chapecoense": 99.2
   },
   "favorito": "palmeiras",
   "erroPontos": 5.7,
   "acertosG6": 5,
   "acertosZ4": 2
  },
  {
   "rodada": 19,
   "jogosRestantes": 190,
   "titulo": {
    "flamengo": 28.1,
    "palmeiras": 71.7,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 28.8,
    "vitoria": 18.2,
    "gremio": 19.6,
    "mirassol": 16.5,
    "botafogo": 2,
    "internacional": 18.9,
    "remo": 84.6,
    "chapecoense": 99.9
   },
   "favorito": "palmeiras",
   "erroPontos": 5.8,
   "acertosG6": 4,
   "acertosZ4": 2
  },
  {
   "rodada": 24,
   "jogosRestantes": 140,
   "titulo": {
    "flamengo": 36.7,
    "palmeiras": 62.1,
    "cruzeiro": 0.1
   },
   "queda": {
    "coritiba": 8.5,
    "vitoria": 27.8,
    "gremio": 25.1,
    "mirassol": 30.7,
    "botafogo": 0.9,
    "internacional": 26.9,
    "remo": 77.2,
    "chapecoense": 100
   },
   "favorito": "palmeiras",
   "erroPontos": 4.9,
   "acertosG6": 5,
   "acertosZ4": 2
  },
  {
   "rodada": 28,
   "jogosRestantes": 100,
   "titulo": {
    "flamengo": 68.4,
    "palmeiras": 31.5,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 9,
    "vitoria": 28.1,
    "gremio": 47.4,
    "mirassol": 17.5,
    "botafogo": 1.8,
    "internacional": 53.5,
    "remo": 98.8,
    "chapecoense": 100
   },
   "favorito": "flamengo",
   "erroPontos": 3,
   "acertosG6": 6,
   "acertosZ4": 3
  },
  {
   "rodada": 32,
   "jogosRestantes": 60,
   "titulo": {
    "flamengo": 60.3,
    "palmeiras": 39.7,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 21,
    "vitoria": 15.3,
    "gremio": 59.6,
    "mirassol": 14.7,
    "botafogo": 3.9,
    "internacional": 25.4,
    "remo": 99.9,
    "chapecoense": 100
   },
   "favorito": "flamengo",
   "erroPontos": 3.3,
   "acertosG6": 5,
   "acertosZ4": 2
  },
  {
   "rodada": 34,
   "jogosRestantes": 40,
   "titulo": {
    "flamengo": 83.3,
    "palmeiras": 16.7,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 9.9,
    "vitoria": 49.3,
    "gremio": 54.1,
    "mirassol": 12.7,
    "botafogo": 2,
    "internacional": 28.1,
    "remo": 100,
    "chapecoense": 100
   },
   "favorito": "flamengo",
   "erroPontos": 2.5,
   "acertosG6": 6,
   "acertosZ4": 2
  },
  {
   "rodada": 36,
   "jogosRestantes": 20,
   "titulo": {
    "flamengo": 100,
    "palmeiras": 0,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 0,
    "vitoria": 0,
    "gremio": 38.5,
    "mirassol": 43,
    "botafogo": 7.9,
    "internacional": 91.4,
    "remo": 100,
    "chapecoense": 100
   },
   "favorito": "flamengo",
   "erroPontos": 2.1,
   "acertosG6": 6,
   "acertosZ4": 3
  },
  {
   "rodada": 37,
   "jogosRestantes": 10,
   "titulo": {
    "flamengo": 100,
    "palmeiras": 0,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 0,
    "vitoria": 0,
    "gremio": 63.1,
    "mirassol": 14.4,
    "botafogo": 41.8,
    "internacional": 80.7,
    "remo": 100,
    "chapecoense": 100
   },
   "favorito": "flamengo",
   "erroPontos": 1.1,
   "acertosG6": 6,
   "acertosZ4": 3
  }
 ],
 "topo": {
  "clubes": [
   "flamengo",
   "palmeiras",
   "cruzeiro"
  ],
  "faixa": [
   1,
   1
  ]
 },
 "queda": {
  "clubes": [
   "coritiba",
   "vitoria",
   "gremio",
   "mirassol",
   "botafogo",
   "internacional",
   "remo",
   "chapecoense"
  ]
 }
};
});
