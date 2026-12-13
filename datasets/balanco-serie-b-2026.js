/* Balanço da temporada 2026 da Série B (previsões walk-forward jogo a jogo + projeções ao longo do ano).
 * GERADO por scripts/gerar_balanco.js --comp serie-b — não edite à mão. Lido por apps/balanco.html. */
(function (root, factory) {
  var d = factory();
  if (typeof module === 'object' && module.exports) module.exports = d;
  if (root) { root.BALANCOS = root.BALANCOS || {}; root.BALANCOS['serie-b'] = d; }
})(typeof window !== 'undefined' ? window : null, function () {
  return {
 "competicao": "serie-b",
 "temporada": 2026,
 "taxaBase": [
  0.49,
  0.27,
  0.24
 ],
 "simulacoes": 5000,
 "refitACada": 4,
 "campeao": "novorizontino",
 "rebaixados": [
  "avai",
  "londrina",
  "america mg",
  "ponte preta"
 ],
 "classificacaoFinal": [
  {
   "t": "novorizontino",
   "nome": "Novorizontino",
   "pts": 73
  },
  {
   "t": "juventude",
   "nome": "Juventude",
   "pts": 71
  },
  {
   "t": "vila nova",
   "nome": "Vila Nova",
   "pts": 66
  },
  {
   "t": "fortaleza",
   "nome": "Fortaleza",
   "pts": 65
  },
  {
   "t": "criciuma",
   "nome": "Criciúma",
   "pts": 62
  },
  {
   "t": "atletico go",
   "nome": "Atlético-GO",
   "pts": 61
  },
  {
   "t": "crb",
   "nome": "CRB",
   "pts": 59
  },
  {
   "t": "goias",
   "nome": "Goiás",
   "pts": 58
  },
  {
   "t": "sport",
   "nome": "Sport",
   "pts": 58
  },
  {
   "t": "operario ferroviario",
   "nome": "Operário Ferroviário",
   "pts": 57
  },
  {
   "t": "sao bernardo",
   "nome": "São Bernardo",
   "pts": 53
  },
  {
   "t": "botafogo sp",
   "nome": "Botafogo-SP",
   "pts": 51
  },
  {
   "t": "athletic",
   "nome": "Athletic",
   "pts": 48
  },
  {
   "t": "cuiaba",
   "nome": "Cuiabá",
   "pts": 47
  },
  {
   "t": "nautico",
   "nome": "Náutico",
   "pts": 46
  },
  {
   "t": "ceara",
   "nome": "Ceará",
   "pts": 44
  },
  {
   "t": "avai",
   "nome": "Avaí",
   "pts": 43
  },
  {
   "t": "londrina",
   "nome": "Londrina",
   "pts": 35
  },
  {
   "t": "america mg",
   "nome": "América-MG",
   "pts": 29
  },
  {
   "t": "ponte preta",
   "nome": "Ponte Preta",
   "pts": 15
  }
 ],
 "geral": {
  "jogos": 380,
  "acertos": 172,
  "logLoss": 1.067,
  "logLossBase": 1.073,
  "placarExato": 49,
  "golsPrevistos": 2.311,
  "golsReais": 2.347
 },
 "porResultado": [
  {
   "res": "H",
   "jogos": 172,
   "acertos": 161,
   "apontados": 349,
   "probMedia": 0.468,
   "freqReal": 0.453
  },
  {
   "res": "D",
   "jogos": 99,
   "acertos": 0,
   "apontados": 0,
   "probMedia": 0.274,
   "freqReal": 0.261
  },
  {
   "res": "A",
   "jogos": 109,
   "acertos": 11,
   "apontados": 31,
   "probMedia": 0.258,
   "freqReal": 0.287
  }
 ],
 "porFase": [
  {
   "de": 1,
   "ate": 10,
   "jogos": 100,
   "acertos": 37,
   "logLoss": 1.125
  },
  {
   "de": 11,
   "ate": 19,
   "jogos": 90,
   "acertos": 41,
   "logLoss": 1.083
  },
  {
   "de": 20,
   "ate": 28,
   "jogos": 90,
   "acertos": 46,
   "logLoss": 1.041
  },
  {
   "de": 29,
   "ate": 38,
   "jogos": 100,
   "acertos": 48,
   "logLoss": 1.019
  }
 ],
 "confianca": [
  {
   "de": 0,
   "ate": 0.45,
   "jogos": 158,
   "acertos": 64,
   "prevista": 0.401
  },
  {
   "de": 0.45,
   "ate": 0.55,
   "jogos": 167,
   "acertos": 81,
   "prevista": 0.501
  },
  {
   "de": 0.55,
   "ate": 0.65,
   "jogos": 53,
   "acertos": 26,
   "prevista": 0.587
  },
  {
   "de": 0.65,
   "ate": 1,
   "jogos": 2,
   "acertos": 1,
   "prevista": 0.673
  }
 ],
 "empates": {
  "jogos": 380,
  "empates": 99,
  "prevista": 0.274,
  "semCorrecao": 0.272,
  "min": 0.199,
  "max": 0.333,
  "grupos": [
   {
    "de": 0.199,
    "ate": 0.256,
    "jogos": 76,
    "prevista": 0.243,
    "empates": 25
   },
   {
    "de": 0.256,
    "ate": 0.271,
    "jogos": 76,
    "prevista": 0.264,
    "empates": 20
   },
   {
    "de": 0.271,
    "ate": 0.281,
    "jogos": 76,
    "prevista": 0.276,
    "empates": 21
   },
   {
    "de": 0.281,
    "ate": 0.292,
    "jogos": 76,
    "prevista": 0.286,
    "empates": 13
   },
   {
    "de": 0.292,
    "ate": 0.333,
    "jogos": 76,
    "prevista": 0.303,
    "empates": 20
   }
  ],
  "placares": [
   {
    "placar": "0-0",
    "prevista": 0.102,
    "reais": 30
   },
   {
    "placar": "1-1",
    "prevista": 0.126,
    "reais": 45
   },
   {
    "placar": "2-2+",
    "prevista": 0.046,
    "reais": 24
   }
  ],
  "brier": 0.1946,
  "brierTaxaReal": 0.1927,
  "auc": 0.455,
  "rho": {
   "min": -0.015,
   "max": -0.004,
   "reajustes": 10
  }
 },
 "maioresErros": [
  {
   "rodada": 2,
   "mandante": "América-MG",
   "visitante": "Botafogo-SP",
   "gm": 1,
   "gv": 2,
   "pH": 0.636,
   "pD": 0.239,
   "pA": 0.125,
   "preal": 0.125
  },
  {
   "rodada": 14,
   "mandante": "Ceará",
   "visitante": "Botafogo-SP",
   "gm": 0,
   "gv": 1,
   "pH": 0.604,
   "pD": 0.244,
   "pA": 0.153,
   "preal": 0.153
  },
  {
   "rodada": 1,
   "mandante": "Novorizontino",
   "visitante": "Londrina",
   "gm": 1,
   "gv": 3,
   "pH": 0.587,
   "pD": 0.261,
   "pA": 0.153,
   "preal": 0.153
  },
  {
   "rodada": 9,
   "mandante": "Sport",
   "visitante": "CRB",
   "gm": 1,
   "gv": 2,
   "pH": 0.621,
   "pD": 0.224,
   "pA": 0.155,
   "preal": 0.155
  },
  {
   "rodada": 22,
   "mandante": "São Bernardo",
   "visitante": "Botafogo-SP",
   "gm": 0,
   "gv": 1,
   "pH": 0.593,
   "pD": 0.243,
   "pA": 0.165,
   "preal": 0.165
  },
  {
   "rodada": 14,
   "mandante": "São Bernardo",
   "visitante": "Juventude",
   "gm": 0,
   "gv": 1,
   "pH": 0.58,
   "pD": 0.254,
   "pA": 0.166,
   "preal": 0.166
  }
 ],
 "maioresAcertos": [
  {
   "rodada": 33,
   "mandante": "Novorizontino",
   "visitante": "Ponte Preta",
   "gm": 5,
   "gv": 1,
   "pH": 0.676,
   "pD": 0.21,
   "pA": 0.114,
   "preal": 0.676
  },
  {
   "rodada": 11,
   "mandante": "Sport",
   "visitante": "Náutico",
   "gm": 2,
   "gv": 0,
   "pH": 0.649,
   "pD": 0.213,
   "pA": 0.138,
   "preal": 0.649
  },
  {
   "rodada": 27,
   "mandante": "Sport",
   "visitante": "Ponte Preta",
   "gm": 2,
   "gv": 0,
   "pH": 0.646,
   "pD": 0.215,
   "pA": 0.139,
   "preal": 0.646
  },
  {
   "rodada": 22,
   "mandante": "Sport",
   "visitante": "Londrina",
   "gm": 2,
   "gv": 1,
   "pH": 0.622,
   "pD": 0.226,
   "pA": 0.151,
   "preal": 0.622
  },
  {
   "rodada": 37,
   "mandante": "Goiás",
   "visitante": "Ponte Preta",
   "gm": 1,
   "gv": 0,
   "pH": 0.62,
   "pD": 0.226,
   "pA": 0.154,
   "preal": 0.62
  }
 ],
 "clubes": [
  {
   "t": "vila nova",
   "nome": "Vila Nova",
   "esperados": 47.6,
   "reais": 66,
   "acertos": 22,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 3
  },
  {
   "t": "juventude",
   "nome": "Juventude",
   "esperados": 53.6,
   "reais": 71,
   "acertos": 17,
   "jogos": 38,
   "origem": "serie-a",
   "posicao": 2
  },
  {
   "t": "novorizontino",
   "nome": "Novorizontino",
   "esperados": 61.3,
   "reais": 73,
   "acertos": 20,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 1
  },
  {
   "t": "botafogo sp",
   "nome": "Botafogo-SP",
   "esperados": 40.5,
   "reais": 51,
   "acertos": 15,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 12
  },
  {
   "t": "crb",
   "nome": "CRB",
   "esperados": 48.7,
   "reais": 59,
   "acertos": 18,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 7
  },
  {
   "t": "fortaleza",
   "nome": "Fortaleza",
   "esperados": 55,
   "reais": 65,
   "acertos": 15,
   "jogos": 38,
   "origem": "serie-a",
   "posicao": 4
  },
  {
   "t": "operario ferroviario",
   "nome": "Operário Ferroviário",
   "esperados": 47.9,
   "reais": 57,
   "acertos": 15,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 10
  },
  {
   "t": "criciuma",
   "nome": "Criciúma",
   "esperados": 54.9,
   "reais": 62,
   "acertos": 19,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 5
  },
  {
   "t": "atletico go",
   "nome": "Atlético-GO",
   "esperados": 55.2,
   "reais": 61,
   "acertos": 15,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 6
  },
  {
   "t": "athletic",
   "nome": "Athletic",
   "esperados": 45.8,
   "reais": 48,
   "acertos": 13,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 13
  },
  {
   "t": "goias",
   "nome": "Goiás",
   "esperados": 57.1,
   "reais": 58,
   "acertos": 19,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 8
  },
  {
   "t": "nautico",
   "nome": "Náutico",
   "esperados": 45.3,
   "reais": 46,
   "acertos": 18,
   "jogos": 38,
   "origem": "outra",
   "posicao": 15
  },
  {
   "t": "sport",
   "nome": "Sport",
   "esperados": 61.5,
   "reais": 58,
   "acertos": 17,
   "jogos": 38,
   "origem": "serie-a",
   "posicao": 9
  },
  {
   "t": "sao bernardo",
   "nome": "São Bernardo",
   "esperados": 57.4,
   "reais": 53,
   "acertos": 10,
   "jogos": 38,
   "origem": "outra",
   "posicao": 11
  },
  {
   "t": "cuiaba",
   "nome": "Cuiabá",
   "esperados": 52.1,
   "reais": 47,
   "acertos": 15,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 14
  },
  {
   "t": "ceara",
   "nome": "Ceará",
   "esperados": 53.9,
   "reais": 44,
   "acertos": 16,
   "jogos": 38,
   "origem": "serie-a",
   "posicao": 16
  },
  {
   "t": "avai",
   "nome": "Avaí",
   "esperados": 53.2,
   "reais": 43,
   "acertos": 18,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 17
  },
  {
   "t": "londrina",
   "nome": "Londrina",
   "esperados": 45.2,
   "reais": 35,
   "acertos": 21,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 18
  },
  {
   "t": "america mg",
   "nome": "América-MG",
   "esperados": 53.5,
   "reais": 29,
   "acertos": 19,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 19
  },
  {
   "t": "ponte preta",
   "nome": "Ponte Preta",
   "esperados": 46.1,
   "reais": 15,
   "acertos": 22,
   "jogos": 38,
   "origem": "serie-b",
   "posicao": 20
  }
 ],
 "checkpoints": [
  {
   "rodada": 5,
   "jogosRestantes": 330,
   "titulo": {
    "novorizontino": 27.7,
    "juventude": 7.8,
    "vila nova": 6.2,
    "fortaleza": 13.7
   },
   "queda": {
    "athletic": 27.7,
    "cuiaba": 14.4,
    "nautico": 49.7,
    "ceara": 3.2,
    "avai": 5.7,
    "londrina": 45.4,
    "america mg": 16.3,
    "ponte preta": 31.8
   },
   "favorito": "sport",
   "erroPontos": 10.5,
   "acertosG6": 1,
   "acertosZ4": 1
  },
  {
   "rodada": 10,
   "jogosRestantes": 280,
   "titulo": {
    "novorizontino": 18.5,
    "juventude": 2.1,
    "vila nova": 5.5,
    "fortaleza": 15.9
   },
   "queda": {
    "athletic": 29.5,
    "cuiaba": 26.1,
    "nautico": 4.7,
    "ceara": 6,
    "avai": 18.1,
    "londrina": 57.3,
    "america mg": 49.3,
    "ponte preta": 53.1
   },
   "favorito": "sao bernardo",
   "erroPontos": 9.9,
   "acertosG6": 3,
   "acertosZ4": 3
  },
  {
   "rodada": 15,
   "jogosRestantes": 230,
   "titulo": {
    "novorizontino": 47.5,
    "juventude": 15.1,
    "vila nova": 10.3,
    "fortaleza": 13.7
   },
   "queda": {
    "athletic": 15.4,
    "cuiaba": 9.8,
    "nautico": 17.7,
    "ceara": 15.2,
    "avai": 36.7,
    "londrina": 48.3,
    "america mg": 72.8,
    "ponte preta": 88
   },
   "favorito": "novorizontino",
   "erroPontos": 7,
   "acertosG6": 4,
   "acertosZ4": 3
  },
  {
   "rodada": 19,
   "jogosRestantes": 190,
   "titulo": {
    "novorizontino": 26.2,
    "juventude": 15.8,
    "vila nova": 14.3,
    "fortaleza": 15.1
   },
   "queda": {
    "athletic": 11.5,
    "cuiaba": 13.4,
    "nautico": 22.5,
    "ceara": 39.7,
    "avai": 26.8,
    "londrina": 47.8,
    "america mg": 92.3,
    "ponte preta": 98.5
   },
   "favorito": "criciuma",
   "erroPontos": 5.4,
   "acertosG6": 5,
   "acertosZ4": 3
  },
  {
   "rodada": 24,
   "jogosRestantes": 140,
   "titulo": {
    "novorizontino": 41.3,
    "juventude": 56.8,
    "vila nova": 14.7,
    "fortaleza": 23.6
   },
   "queda": {
    "athletic": 8.8,
    "cuiaba": 4.5,
    "nautico": 15.9,
    "ceara": 34.3,
    "avai": 14.4,
    "londrina": 87.3,
    "america mg": 99.5,
    "ponte preta": 100
   },
   "favorito": "juventude",
   "erroPontos": 4.3,
   "acertosG6": 5,
   "acertosZ4": 3
  },
  {
   "rodada": 28,
   "jogosRestantes": 100,
   "titulo": {
    "novorizontino": 70.1,
    "juventude": 41.8,
    "vila nova": 20.3,
    "fortaleza": 29.7
   },
   "queda": {
    "athletic": 0.8,
    "cuiaba": 0.2,
    "nautico": 5,
    "ceara": 26.4,
    "avai": 36,
    "londrina": 71.2,
    "america mg": 99.8,
    "ponte preta": 100
   },
   "favorito": "novorizontino",
   "erroPontos": 3.4,
   "acertosG6": 6,
   "acertosZ4": 3
  },
  {
   "rodada": 32,
   "jogosRestantes": 60,
   "titulo": {
    "novorizontino": 62.1,
    "juventude": 72.6,
    "vila nova": 32.6,
    "fortaleza": 22.8
   },
   "queda": {
    "athletic": 1.8,
    "cuiaba": 0,
    "nautico": 1.7,
    "ceara": 0.9,
    "avai": 70.9,
    "londrina": 98.1,
    "america mg": 100,
    "ponte preta": 100
   },
   "favorito": "juventude",
   "erroPontos": 2.8,
   "acertosG6": 6,
   "acertosZ4": 4
  },
  {
   "rodada": 34,
   "jogosRestantes": 40,
   "titulo": {
    "novorizontino": 59.2,
    "juventude": 51.6,
    "vila nova": 46,
    "fortaleza": 26.8
   },
   "queda": {
    "athletic": 2.9,
    "cuiaba": 0,
    "nautico": 10.1,
    "ceara": 4.4,
    "avai": 79.3,
    "londrina": 99.8,
    "america mg": 100,
    "ponte preta": 100
   },
   "favorito": "novorizontino",
   "erroPontos": 2.5,
   "acertosG6": 6,
   "acertosZ4": 4
  },
  {
   "rodada": 36,
   "jogosRestantes": 20,
   "titulo": {
    "novorizontino": 94.1,
    "juventude": 71.1,
    "vila nova": 17.8,
    "fortaleza": 5.5
   },
   "queda": {
    "athletic": 0,
    "cuiaba": 0,
    "nautico": 0,
    "ceara": 1.1,
    "avai": 98.9,
    "londrina": 100,
    "america mg": 100,
    "ponte preta": 100
   },
   "favorito": "novorizontino",
   "erroPontos": 1.7,
   "acertosG6": 5,
   "acertosZ4": 4
  },
  {
   "rodada": 37,
   "jogosRestantes": 10,
   "titulo": {
    "novorizontino": 100,
    "juventude": 91.3,
    "vila nova": 8.7,
    "fortaleza": 0
   },
   "queda": {
    "athletic": 0,
    "cuiaba": 0,
    "nautico": 0,
    "ceara": 11.4,
    "avai": 88.6,
    "londrina": 100,
    "america mg": 100,
    "ponte preta": 100
   },
   "favorito": "novorizontino",
   "erroPontos": 1.1,
   "acertosG6": 5,
   "acertosZ4": 4
  }
 ],
 "topo": {
  "clubes": [
   "novorizontino",
   "juventude",
   "vila nova",
   "fortaleza"
  ],
  "faixa": [
   1,
   2
  ]
 },
 "queda": {
  "clubes": [
   "athletic",
   "cuiaba",
   "nautico",
   "ceara",
   "avai",
   "londrina",
   "america mg",
   "ponte preta"
  ]
 },
 "acesso": [
  "novorizontino",
  "juventude"
 ],
 "playoff": [
  "vila nova",
  "fortaleza",
  "criciuma",
  "atletico go"
 ],
 "promovidosPlayoff": [
  "vila nova",
  "fortaleza"
 ],
 "origens": [
  {
   "origem": "serie-a",
   "clubes": [
    "juventude",
    "fortaleza",
    "sport",
    "ceara"
   ],
   "n": 4,
   "reais": 59.5,
   "esperados": 56,
   "posicaoMedia": 7.8
  },
  {
   "origem": "serie-b",
   "clubes": [
    "vila nova",
    "novorizontino",
    "botafogo sp",
    "crb",
    "operario ferroviario",
    "criciuma",
    "atletico go",
    "athletic",
    "goias",
    "cuiaba",
    "avai",
    "londrina",
    "america mg",
    "ponte preta"
   ],
   "n": 14,
   "reais": 50.3,
   "esperados": 50.7,
   "posicaoMedia": 10.9
  },
  {
   "origem": "outra",
   "clubes": [
    "nautico",
    "sao bernardo"
   ],
   "n": 2,
   "reais": 49.5,
   "esperados": 51.4,
   "posicaoMedia": 13
  }
 ]
};
});
