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
  "acertos": 190,
  "logLoss": 1.019,
  "logLossBase": 1.049,
  "placarExato": 47,
  "golsPrevistos": 2.516,
  "golsReais": 2.661
 },
 "porResultado": [
  {
   "res": "H",
   "jogos": 185,
   "acertos": 159,
   "apontados": 298,
   "probMedia": 0.47,
   "freqReal": 0.487
  },
  {
   "res": "D",
   "jogos": 100,
   "acertos": 0,
   "apontados": 0,
   "probMedia": 0.253,
   "freqReal": 0.263
  },
  {
   "res": "A",
   "jogos": 95,
   "acertos": 31,
   "apontados": 82,
   "probMedia": 0.278,
   "freqReal": 0.25
  }
 ],
 "porFase": [
  {
   "de": 1,
   "ate": 10,
   "jogos": 100,
   "acertos": 53,
   "logLoss": 0.993
  },
  {
   "de": 11,
   "ate": 19,
   "jogos": 90,
   "acertos": 45,
   "logLoss": 1.012
  },
  {
   "de": 20,
   "ate": 28,
   "jogos": 90,
   "acertos": 36,
   "logLoss": 1.085
  },
  {
   "de": 29,
   "ate": 38,
   "jogos": 100,
   "acertos": 56,
   "logLoss": 0.992
  }
 ],
 "confianca": [
  {
   "de": 0,
   "ate": 0.45,
   "jogos": 153,
   "acertos": 61,
   "prevista": 0.408
  },
  {
   "de": 0.45,
   "ate": 0.55,
   "jogos": 119,
   "acertos": 63,
   "prevista": 0.491
  },
  {
   "de": 0.55,
   "ate": 0.65,
   "jogos": 79,
   "acertos": 48,
   "prevista": 0.599
  },
  {
   "de": 0.65,
   "ate": 1,
   "jogos": 29,
   "acertos": 18,
   "prevista": 0.7
  }
 ],
 "empates": {
  "jogos": 380,
  "empates": 100,
  "prevista": 0.253,
  "semCorrecao": 0.254,
  "min": 0.117,
  "max": 0.311,
  "grupos": [
   {
    "de": 0.117,
    "ate": 0.229,
    "jogos": 76,
    "prevista": 0.205,
    "empates": 15
   },
   {
    "de": 0.229,
    "ate": 0.253,
    "jogos": 76,
    "prevista": 0.242,
    "empates": 22
   },
   {
    "de": 0.253,
    "ate": 0.265,
    "jogos": 76,
    "prevista": 0.259,
    "empates": 21
   },
   {
    "de": 0.265,
    "ate": 0.277,
    "jogos": 76,
    "prevista": 0.271,
    "empates": 22
   },
   {
    "de": 0.277,
    "ate": 0.311,
    "jogos": 76,
    "prevista": 0.285,
    "empates": 20
   }
  ],
  "placares": [
   {
    "placar": "0-0",
    "prevista": 0.082,
    "reais": 22
   },
   {
    "placar": "1-1",
    "prevista": 0.118,
    "reais": 55
   },
   {
    "placar": "2-2+",
    "prevista": 0.052,
    "reais": 23
   }
  ],
  "brier": 0.1943,
  "brierTaxaReal": 0.1939,
  "auc": 0.516,
  "rho": {
   "min": -0.001,
   "max": 0.016,
   "reajustes": 10
  }
 },
 "maioresErros": [
  {
   "rodada": 38,
   "mandante": "Flamengo",
   "visitante": "Chapecoense",
   "gm": 0,
   "gv": 0,
   "pH": 0.828,
   "pD": 0.117,
   "pA": 0.055,
   "preal": 0.117
  },
  {
   "rodada": 26,
   "mandante": "Corinthians",
   "visitante": "Chapecoense",
   "gm": 1,
   "gv": 2,
   "pH": 0.679,
   "pD": 0.204,
   "pA": 0.117,
   "preal": 0.117
  },
  {
   "rodada": 14,
   "mandante": "Botafogo",
   "visitante": "Remo",
   "gm": 1,
   "gv": 2,
   "pH": 0.685,
   "pD": 0.187,
   "pA": 0.127,
   "preal": 0.127
  },
  {
   "rodada": 12,
   "mandante": "Internacional",
   "visitante": "Mirassol",
   "gm": 1,
   "gv": 2,
   "pH": 0.651,
   "pD": 0.219,
   "pA": 0.13,
   "preal": 0.13
  },
  {
   "rodada": 5,
   "mandante": "Corinthians",
   "visitante": "Coritiba",
   "gm": 0,
   "gv": 2,
   "pH": 0.663,
   "pD": 0.206,
   "pA": 0.131,
   "preal": 0.131
  },
  {
   "rodada": 37,
   "mandante": "Chapecoense",
   "visitante": "Palmeiras",
   "gm": 3,
   "gv": 0,
   "pH": 0.139,
   "pD": 0.21,
   "pA": 0.651,
   "preal": 0.139
  }
 ],
 "maioresAcertos": [
  {
   "rodada": 18,
   "mandante": "Palmeiras",
   "visitante": "Chapecoense",
   "gm": 1,
   "gv": 0,
   "pH": 0.799,
   "pD": 0.137,
   "pA": 0.064,
   "preal": 0.799
  },
  {
   "rodada": 34,
   "mandante": "Palmeiras",
   "visitante": "Remo",
   "gm": 6,
   "gv": 1,
   "pH": 0.784,
   "pD": 0.145,
   "pA": 0.071,
   "preal": 0.784
  },
  {
   "rodada": 18,
   "mandante": "Flamengo",
   "visitante": "Coritiba",
   "gm": 3,
   "gv": 0,
   "pH": 0.743,
   "pD": 0.161,
   "pA": 0.097,
   "preal": 0.743
  },
  {
   "rodada": 24,
   "mandante": "Palmeiras",
   "visitante": "Vasco",
   "gm": 4,
   "gv": 1,
   "pH": 0.74,
   "pD": 0.169,
   "pA": 0.091,
   "preal": 0.74
  },
  {
   "rodada": 6,
   "mandante": "Palmeiras",
   "visitante": "Mirassol",
   "gm": 1,
   "gv": 0,
   "pH": 0.739,
   "pD": 0.157,
   "pA": 0.104,
   "preal": 0.739
  }
 ],
 "clubes": [
  {
   "t": "cruzeiro",
   "nome": "Cruzeiro",
   "esperados": 51.5,
   "reais": 72,
   "acertos": 18,
   "jogos": 38
  },
  {
   "t": "flamengo",
   "nome": "Flamengo",
   "esperados": 68.5,
   "reais": 82,
   "acertos": 22,
   "jogos": 38
  },
  {
   "t": "vasco",
   "nome": "Vasco",
   "esperados": 43.4,
   "reais": 53,
   "acertos": 16,
   "jogos": 38
  },
  {
   "t": "fluminense",
   "nome": "Fluminense",
   "esperados": 53.8,
   "reais": 63,
   "acertos": 19,
   "jogos": 38
  },
  {
   "t": "bahia",
   "nome": "Bahia",
   "esperados": 51,
   "reais": 60,
   "acertos": 18,
   "jogos": 38
  },
  {
   "t": "coritiba",
   "nome": "Coritiba",
   "esperados": 38.9,
   "reais": 47,
   "acertos": 17,
   "jogos": 38
  },
  {
   "t": "santos",
   "nome": "Santos",
   "esperados": 51.9,
   "reais": 56,
   "acertos": 14,
   "jogos": 38
  },
  {
   "t": "athletico paranaense",
   "nome": "Athletico Paranaense",
   "esperados": 54,
   "reais": 58,
   "acertos": 22,
   "jogos": 38
  },
  {
   "t": "palmeiras",
   "nome": "Palmeiras",
   "esperados": 72.3,
   "reais": 75,
   "acertos": 19,
   "jogos": 38
  },
  {
   "t": "mirassol",
   "nome": "Mirassol",
   "esperados": 42.1,
   "reais": 44,
   "acertos": 19,
   "jogos": 38
  },
  {
   "t": "vitoria",
   "nome": "Vitória",
   "esperados": 44.5,
   "reais": 44,
   "acertos": 22,
   "jogos": 38
  },
  {
   "t": "bragantino",
   "nome": "Bragantino",
   "esperados": 54.2,
   "reais": 53,
   "acertos": 24,
   "jogos": 38
  },
  {
   "t": "atletico mineiro",
   "nome": "Atlético Mineiro",
   "esperados": 58.4,
   "reais": 52,
   "acertos": 21,
   "jogos": 38
  },
  {
   "t": "sao paulo",
   "nome": "São Paulo",
   "esperados": 56.5,
   "reais": 49,
   "acertos": 20,
   "jogos": 38
  },
  {
   "t": "remo",
   "nome": "Remo",
   "esperados": 40.2,
   "reais": 32,
   "acertos": 20,
   "jogos": 38
  },
  {
   "t": "corinthians",
   "nome": "Corinthians",
   "esperados": 57.2,
   "reais": 47,
   "acertos": 14,
   "jogos": 38
  },
  {
   "t": "chapecoense",
   "nome": "Chapecoense",
   "esperados": 35.2,
   "reais": 25,
   "acertos": 21,
   "jogos": 38
  },
  {
   "t": "gremio",
   "nome": "Grêmio",
   "esperados": 55.5,
   "reais": 44,
   "acertos": 20,
   "jogos": 38
  },
  {
   "t": "botafogo",
   "nome": "Botafogo",
   "esperados": 55.9,
   "reais": 43,
   "acertos": 19,
   "jogos": 38
  },
  {
   "t": "internacional",
   "nome": "Internacional",
   "esperados": 59,
   "reais": 41,
   "acertos": 15,
   "jogos": 38
  }
 ],
 "checkpoints": [
  {
   "rodada": 5,
   "jogosRestantes": 330,
   "titulo": {
    "flamengo": 27,
    "palmeiras": 52.2,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 54.5,
    "vitoria": 30.3,
    "gremio": 1.8,
    "mirassol": 32.8,
    "botafogo": 5.6,
    "internacional": 3.5,
    "remo": 87.3,
    "chapecoense": 72.3
   },
   "favorito": "palmeiras",
   "erroPontos": 8.1,
   "acertosG6": 4,
   "acertosZ4": 2
  },
  {
   "rodada": 10,
   "jogosRestantes": 280,
   "titulo": {
    "flamengo": 16.2,
    "palmeiras": 77,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 33.4,
    "vitoria": 21.3,
    "gremio": 2.6,
    "mirassol": 89,
    "botafogo": 1.2,
    "internacional": 0.8,
    "remo": 80.5,
    "chapecoense": 84.9
   },
   "favorito": "palmeiras",
   "erroPontos": 8.3,
   "acertosG6": 4,
   "acertosZ4": 2
  },
  {
   "rodada": 15,
   "jogosRestantes": 230,
   "titulo": {
    "flamengo": 39.6,
    "palmeiras": 59.6,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 43.5,
    "vitoria": 15.4,
    "gremio": 6.9,
    "mirassol": 83.3,
    "botafogo": 4.4,
    "internacional": 2.4,
    "remo": 86.3,
    "chapecoense": 98.7
   },
   "favorito": "palmeiras",
   "erroPontos": 6.4,
   "acertosG6": 5,
   "acertosZ4": 2
  },
  {
   "rodada": 19,
   "jogosRestantes": 190,
   "titulo": {
    "flamengo": 23.9,
    "palmeiras": 75.8,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 22.1,
    "vitoria": 10.8,
    "gremio": 12.2,
    "mirassol": 70.9,
    "botafogo": 1.5,
    "internacional": 7.7,
    "remo": 82,
    "chapecoense": 99.9
   },
   "favorito": "palmeiras",
   "erroPontos": 6.4,
   "acertosG6": 4,
   "acertosZ4": 2
  },
  {
   "rodada": 24,
   "jogosRestantes": 140,
   "titulo": {
    "flamengo": 29.8,
    "palmeiras": 68.4,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 5.8,
    "vitoria": 17.9,
    "gremio": 16.7,
    "mirassol": 78.9,
    "botafogo": 0.6,
    "internacional": 13.4,
    "remo": 75.8,
    "chapecoense": 100
   },
   "favorito": "palmeiras",
   "erroPontos": 5.7,
   "acertosG6": 5,
   "acertosZ4": 2
  },
  {
   "rodada": 28,
   "jogosRestantes": 100,
   "titulo": {
    "flamengo": 64.7,
    "palmeiras": 35.2,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 9,
    "vitoria": 25,
    "gremio": 38.9,
    "mirassol": 50.3,
    "botafogo": 2.6,
    "internacional": 37.3,
    "remo": 98.4,
    "chapecoense": 100
   },
   "favorito": "flamengo",
   "erroPontos": 3.1,
   "acertosG6": 5,
   "acertosZ4": 2
  },
  {
   "rodada": 32,
   "jogosRestantes": 60,
   "titulo": {
    "flamengo": 55.6,
    "palmeiras": 44.4,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 22.2,
    "vitoria": 15.2,
    "gremio": 52.6,
    "mirassol": 33.1,
    "botafogo": 4.5,
    "internacional": 20.2,
    "remo": 99.9,
    "chapecoense": 100
   },
   "favorito": "flamengo",
   "erroPontos": 3.4,
   "acertosG6": 5,
   "acertosZ4": 2
  },
  {
   "rodada": 34,
   "jogosRestantes": 40,
   "titulo": {
    "flamengo": 81,
    "palmeiras": 19,
    "cruzeiro": 0
   },
   "queda": {
    "coritiba": 10.1,
    "vitoria": 49.3,
    "gremio": 46.1,
    "mirassol": 26.1,
    "botafogo": 2.1,
    "internacional": 24.1,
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
    "gremio": 29.1,
    "mirassol": 56.8,
    "botafogo": 8.2,
    "internacional": 89.1,
    "remo": 100,
    "chapecoense": 100
   },
   "favorito": "flamengo",
   "erroPontos": 2.2,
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
    "gremio": 55.9,
    "mirassol": 18.8,
    "botafogo": 49.3,
    "internacional": 76,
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
