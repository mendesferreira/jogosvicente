// Lista com as 10 misturas do jogo, organizadas da mais fácil para a mais desafiadora
const rodadasMisturas = [
  {
    ingrediente1: { nome: "Água", cor: "#7dd3fc" },
    ingrediente2: { nome: "Sal de cozinha", cor: "#f8fafc" },
    tipo: "homogenea",
    corFundo: "#bae6fd",
    corTopo: "transparent",
    efeito: "nenhum",
    explicacao: "O sal se dissolve totalmente na água. Quando olhamos o copo, vemos apenas uma única fase líquida e transparente."
  },
  {
    ingrediente1: { nome: "Água", cor: "#7dd3fc" },
    ingrediente2: { nome: "Óleo de cozinha", cor: "#fde047" },
    tipo: "heterogenea",
    corFundo: "#7dd3fc",
    corTopo: "#facc15",
    efeito: "camadas",
    explicacao: "Água e óleo não se misturam. Como o óleo é menos denso, ele flutua por cima, formando duas fases bem visíveis."
  },
  {
    ingrediente1: { nome: "Água", cor: "#7dd3fc" },
    ingrediente2: { nome: "Açúcar", cor: "#ffffff" },
    tipo: "homogenea",
    corFundo: "#bae6fd",
    corTopo: "transparent",
    efeito: "nenhum",
    explicacao: "Em pequena quantidade, o açúcar se dissolve por completo na água, formando uma mistura uniforme de apenas 1 fase."
  },
  {
    ingrediente1: { nome: "Água", cor: "#7dd3fc" },
    ingrediente2: { nome: "Areia", cor: "#d97706" },
    tipo: "heterogenea",
    corFundo: "#92400e",
    corTopo: "#7dd3fc",
    efeito: "camadas",
    explicacao: "A areia não se dissolve na água e vai para o fundo do béquer por ser mais densa. Temos duas fases: líquida e sólida."
  },
  {
    ingrediente1: { nome: "Água", cor: "#7dd3fc" },
    ingrediente2: { nome: "Álcool líquido", cor: "#e0f2fe" },
    tipo: "homogenea",
    corFundo: "#a5f3fc",
    corTopo: "transparent",
    efeito: "nenhum",
    explicacao: "Água e álcool se misturam perfeitamente em qualquer proporção, criando uma solução de aspecto único (1 fase)."
  },
  {
    ingrediente1: { nome: "Água", cor: "#7dd3fc" },
    ingrediente2: { nome: "Cubos de gelo", cor: "#e0f2fe" },
    tipo: "heterogenea",
    corFundo: "#7dd3fc",
    corTopo: "transparent",
    efeito: "gelo",
    explicacao: "Mesmo sendo feitos da mesma substância (H2O), o gelo sólido e a água líquida apresentam duas fases distintas visíveis no copo."
  },
  {
    ingrediente1: { nome: "Vinagre", cor: "#fef08a" },
    ingrediente2: { nome: "Água", cor: "#7dd3fc" },
    tipo: "homogenea",
    corFundo: "#fef9c3",
    corTopo: "transparent",
    efeito: "nenhum",
    explicacao: "O vinagre se espalha por igual na água, formando uma mistura homogênea com apenas 1 fase."
  },
  {
    ingrediente1: { nome: "Água", cor: "#7dd3fc" },
    ingrediente2: { nome: "Serragem (pó de madeira)", cor: "#b45309" },
    tipo: "heterogenea",
    corFundo: "#7dd3fc",
    corTopo: "#92400e",
    efeito: "camadas",
    explicacao: "A serragem não dissolve na água e fica boiando na superfície, formando duas fases diferentes."
  },
  {
    ingrediente1: { nome: "Água com gás", cor: "#7dd3fc" },
    ingrediente2: { nome: "Xarope de groselha", cor: "#f43f5e" },
    tipo: "heterogenea",
    corFundo: "#fb7185",
    corTopo: "transparent",
    efeito: "bolhas",
    explicacao: "Pegadinha clássica! As bolhas de gás (gás carbônico) subindo pelo líquido formam uma segunda fase gasosa junto com a fase líquida."
  },
  {
    ingrediente1: { nome: "Sal fino", cor: "#f8fafc" },
    ingrediente2: { nome: "Areia seca", cor: "#d97706" },
    tipo: "heterogenea",
    corFundo: "#d6d3d1",
    corTopo: "transparent",
    efeito: "graos",
    explicacao: "Misturas de dois sólidos em grãos não formam uma fase única. Com atenção, conseguimos ver os grãos brancos do sal e os escuros da areia."
  }
];

// Variáveis de estado do jogo
let indiceRodadaAtual = 0;
let pontos = 0;
let acertos = 0;
let tempoInicio = 0;
let ingredientesEscolhidos = [];

// Elementos da tela
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const indicadorRodada = document.getElementById("indicador-rodada");
const indicadorPontos = document.getElementById("indicador-pontos");
const bancadaIngredientes = document.getElementById("bancada-ingredientes");

const camadaFundo = document.getElementById("camada-fundo");
const camadaTopo = document.getElementById("camada-topo");
const particulasMistura = document.getElementById("particulas-mistura");
const statusBequer = document.getElementById("status-bequer");

const areaClassificacao = document.getElementById("area-classificacao");
const caixaFeedback = document.getElementById("caixa-feedback");
const tituloFeedback = document.getElementById("titulo-feedback");
const textoFeedback = document.getElementById("texto-feedback");

// Botões
const botaoTema = document.getElementById("botao-tema");
const botaoComecar = document.getElementById("botao-comecar");
const botaoHomogenea = document.getElementById("botao-homogenea");
const botaoHeterogenea = document.getElementById("botao-heterogenea");
const botaoProxima = document.getElementById("botao-proxima");
const botaoReiniciar = document.getElementById("botao-reiniciar");

// --- INTEGRAÇÃO COM O PORTAL (Contrato VRGame) ---

function avisarAlturaPortal() {
  const alturaDocumento = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: alturaDocumento }, "*");
}

function aplicarTema(tema) {
  if (tema === "dark" || tema === "escuro") {
    document.body.classList.add("tema-escuro");
  } else {
    document.body.classList.remove("tema-escuro");
  }
  avisarAlturaPortal();
}

// Escuta mensagens enviadas pelo portal
window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    aplicarTema(dados.theme || dados.value);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (dados.fullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!dados.fullscreen && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    avisarAlturaPortal();
  }
});

// Observa mudanças de tamanho da janela para avisar o portal
window.addEventListener("resize", avisarAlturaPortal);

// --- FUNÇÕES DO JOGO ---

function iniciarJogo() {
  indiceRodadaAtual = 0;
  pontos = 0;
  acertos = 0;
  tempoInicio = Date.now();

  telaInicio.classList.add("oculto");
  telaFim.classList.add("oculto");
  telaJogo.classList.remove("oculto");

  atualizarPlacar();
  carregarRodada();
  avisarAlturaPortal();
}

function atualizarPlacar() {
  indicadorRodada.textContent = `Rodada ${indiceRodadaAtual + 1}/${rodadasMisturas.length}`;
  indicadorPontos.textContent = `Pontos: ${pontos}`;
}

function limparBequer() {
  camadaFundo.style.height = "0%";
  camadaFundo.style.backgroundColor = "transparent";
  camadaTopo.style.height = "0%";
  camadaTopo.style.backgroundColor = "transparent";
  particulasMistura.innerHTML = "";
  statusBequer.textContent = "Béquer vazio. Clique nos dois ingredientes acima!";
}

function carregarRodada() {
  const rodada = rodadasMisturas[indiceRodadaAtual];
  ingredientesEscolhidos = [];

  limparBequer();
  areaClassificacao.classList.add("oculto");
  caixaFeedback.classList.add("oculto");
  caixaFeedback.classList.remove("acerto", "erro");
  bancadaIngredientes.innerHTML = "";

  const listaBotoes = [
    { numero: 1, dados: rodada.ingrediente1 },
    { numero: 2, dados: rodada.ingrediente2 }
  ];

  listaBotoes.forEach((item) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-ingrediente";
    botao.innerHTML = `
      <span class="amostra-cor" style="background-color: ${item.dados.cor};"></span>
      <span>Adicionar ${item.dados.nome}</span>
    `;

    botao.addEventListener("click", () => {
      selecionarIngrediente(botao, item.dados.nome);
    });

    bancadaIngredientes.appendChild(botao);
  });

  atualizarPlacar();
  avisarAlturaPortal();
}

function selecionarIngrediente(botaoClicado, nomeIngrediente) {
  if (ingredientesEscolhidos.includes(nomeIngrediente)) return;

  ingredientesEscolhidos.push(nomeIngrediente);
  botaoClicado.classList.add("selecionado");
  botaoClicado.disabled = true;

  const rodada = rodadasMisturas[indiceRodadaAtual];

  if (ingredientesEscolhidos.length === 1) {
    // Primeiro ingrediente adicionado no fundo do copo
    const corPrimeiro = nomeIngrediente === rodada.ingrediente1.nome
      ? rodada.ingrediente1.cor
      : rodada.ingrediente2.cor;

    camadaFundo.style.height = "38%";
    camadaFundo.style.backgroundColor = corPrimeiro;
    statusBequer.textContent = `${nomeIngrediente} no béquer. Agora adicione o segundo ingrediente!`;
  } else if (ingredientesEscolhidos.length === 2) {
    // Segundo ingrediente adicionado: mostra o resultado da mistura
    mostrarResultadoMistura(rodada);
  }

  avisarAlturaPortal();
}

function mostrarResultadoMistura(rodada) {
  statusBequer.textContent = `Mistura pronta: ${rodada.ingrediente1.nome} + ${rodada.ingrediente2.nome}.`;

  if (rodada.efeito === "camadas") {
    camadaFundo.style.height = "40%";
    camadaFundo.style.backgroundColor = rodada.corFundo;
    camadaTopo.style.height = "35%";
    camadaTopo.style.backgroundColor = rodada.corTopo;
  } else {
    camadaTopo.style.height = "0%";
    camadaFundo.style.height = "75%";
    camadaFundo.style.backgroundColor = rodada.corFundo;
  }

  desenharDetalhesVisuais(rodada.efeito);
  areaClassificacao.classList.remove("oculto");
  avisarAlturaPortal();
}

function desenharDetalhesVisuais(efeito) {
  particulasMistura.innerHTML = "";

  if (efeito === "gelo") {
    // Desenha 3 cubos de gelo flutuando
    const posicoes = [
      { left: "22%", top: "30%" },
      { left: "52%", top: "26%" },
      { left: "38%", top: "42%" }
    ];
    posicoes.forEach((pos) => {
      const cubo = document.createElement("div");
      cubo.style.position = "absolute";
      cubo.style.width = "26px";
      cubo.style.height = "26px";
      cubo.style.backgroundColor = "rgba(255, 255, 255, 0.85)";
      cubo.style.border = "2px solid #bae6fd";
      cubo.style.borderRadius = "6px";
      cubo.style.left = pos.left;
      cubo.style.top = pos.top;
      particulasMistura.appendChild(cubo);
    });
  } else if (efeito === "bolhas") {
    // Desenha bolhas de gás subindo
    const bolhas = [
      { left: "25%", top: "40%", tamanho: "8px" },
      { left: "45%", top: "55%", tamanho: "10px" },
      { left: "65%", top: "35%", tamanho: "7px" },
      { left: "35%", top: "70%", tamanho: "9px" },
      { left: "60%", top: "65%", tamanho: "8px" }
    ];
    bolhas.forEach((b) => {
      const circulo = document.createElement("div");
      circulo.style.position = "absolute";
      circulo.style.width = b.tamanho;
      circulo.style.height = b.tamanho;
      circulo.style.borderRadius = "50%";
      circulo.style.backgroundColor = "rgba(255, 255, 255, 0.85)";
      circulo.style.left = b.left;
      circulo.style.top = b.top;
      particulasMistura.appendChild(circulo);
    });
  } else if (efeito === "graos") {
    // Desenha grãos escuros e claros misturados
    for (let i = 0; i < 18; i++) {
      const grao = document.createElement("div");
      grao.style.position = "absolute";
      grao.style.width = "7px";
      grao.style.height = "7px";
      grao.style.borderRadius = "50%";
      grao.style.backgroundColor = i % 2 === 0 ? "#ffffff" : "#92400e";
      grao.style.left = `${15 + ((i * 19) % 70)}%`;
      grao.style.top = `${32 + ((i * 23) % 58)}%`;
      particulasMistura.appendChild(grao);
    }
  }
}

function verificarResposta(escolhaJogador) {
  const rodada = rodadasMisturas[indiceRodadaAtual];
  const acertou = escolhaJogador === rodada.tipo;

  areaClassificacao.classList.add("oculto");
  caixaFeedback.classList.remove("oculto");

  if (acertou) {
    pontos += 10;
    acertos += 1;
    caixaFeedback.classList.add("acerto");
    tituloFeedback.textContent = "Muito bem! Você acertou (+10 pontos)";
  } else {
    caixaFeedback.classList.add("erro");
    const nomeCorreto = rodada.tipo === "homogenea" ? "Homogênea" : "Heterogênea";
    tituloFeedback.textContent = `Quase lá! Essa mistura é ${nomeCorreto}.`;
  }

  textoFeedback.textContent = rodada.explicacao;

  if (indiceRodadaAtual === rodadasMisturas.length - 1) {
    botaoProxima.textContent = "Ver Resultado Final";
  } else {
    botaoProxima.textContent = "Próxima Mistura";
  }

  atualizarPlacar();
  avisarAlturaPortal();
}

function avancarRodada() {
  indiceRodadaAtual += 1;

  if (indiceRodadaAtual < rodadasMisturas.length) {
    carregarRodada();
  } else {
    finalizarJogo();
  }
}

function finalizarJogo() {
  telaJogo.classList.add("oculto");
  telaFim.classList.remove("oculto");

  const maximoPontos = rodadasMisturas.length * 10;
  const tempoTotalMs = Date.now() - tempoInicio;

  document.getElementById("total-acertos").textContent = acertos;
  document.getElementById("pontuacao-final").textContent = pontos;

  const mensagemFinal = document.getElementById("mensagem-final");
  if (acertos >= 8) {
    mensagemFinal.textContent = "Excelente trabalho, cientista! Você domina as fases das misturas!";
  } else if (acertos >= 5) {
    mensagemFinal.textContent = "Bom trabalho! Você já reconhece várias misturas do dia a dia.";
  } else {
    mensagemFinal.textContent = "Valeu o treino! Que tal jogar de novo observando bem cada copo?";
  }

  // Envia o resultado final para o portal conforme o contrato
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: maximoPontos,
      timeMs: tempoTotalMs,
      detail: { jogo: "quimica-no-copo" }
    },
    "*"
  );

  avisarAlturaPortal();
}

// --- EVENTOS DE CLIQUE ---

botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("tema-escuro");
  avisarAlturaPortal();
});

botaoComecar.addEventListener("click", iniciarJogo);
botaoHomogenea.addEventListener("click", () => verificarResposta("homogenea"));
botaoHeterogenea.addEventListener("click", () => verificarResposta("heterogenea"));
botaoProxima.addEventListener("click", avancarRodada);
botaoReiniciar.addEventListener("click", iniciarJogo);

// Avisar o portal assim que o jogo terminar de carregar
window.addEventListener("DOMContentLoaded", () => {
  // Respeita o tema escuro do sistema caso o aparelho esteja configurado assim
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.body.classList.add("tema-escuro");
  }

  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  avisarAlturaPortal();
});