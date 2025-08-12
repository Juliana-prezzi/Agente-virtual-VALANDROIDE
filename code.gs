function doGet() {
  return HtmlService.createHtmlOutputFromFile("Index")
      .setTitle("Agente Virtual - VALANDRO CONTABILIDADE");
}

function gerarResposta(perguntaUsuario) {
  if (!perguntaUsuario) {
    return "❗ Por favor, envie uma pergunta válida.";
  }

  var planilha = SpreadsheetApp.openById("1jzvVgfbiD2l3L64GlNA8hV8TiYavbPq-fRrFChZFcaM");
  var base = planilha.getSheetByName("Base de conhecimento");
  var ultimaLinha = base.getLastRow();
  var ultimaColuna = base.getLastColumn();
  var dados = base.getRange(1, 1, ultimaLinha, ultimaColuna).getValues();

  var perguntaLimpa = perguntaUsuario.toLowerCase().replace(/[^\w\s]/gi, '');
  var palavrasUsuario = perguntaLimpa.split(/\s+/);
  var setUsuario = new Set(palavrasUsuario);

  var melhorPontuacao = 0;
  var melhorResposta = null;

  for (var i = 1; i < dados.length; i++) {
    var perguntaBase = dados[i][1];
    var resposta = dados[i][3];
    var palavrasChave = dados[i][1]; // Ajuste aqui caso tenha outra coluna para palavras-chave

    if (!resposta || (!perguntaBase && !palavrasChave)) continue;

    var textoComparado = ((perguntaBase || "") + " " + (palavrasChave || "")).toLowerCase().replace(/[^\w\s]/gi, '');
    var palavrasBase = new Set(textoComparado.split(/\s+/));

    var pontuacao = 0;
    setUsuario.forEach(function(palavra) {
      if (palavrasBase.has(palavra)) pontuacao++;
    });

    if (pontuacao > melhorPontuacao) {
      melhorPontuacao = pontuacao;
      melhorResposta = resposta;
    }
  }

  if (melhorResposta && melhorPontuacao > 0) {
    return "🤖 " + melhorResposta;
  } else {
    return "❓ Sinto muito 😔, mas não encontrei uma resposta precisa para sua dúvida. Por favor, contate nosso escritório: WhatsApp (51) 99772-2682 ou telefone (51) 3527-7255 📞.";
  }
}
