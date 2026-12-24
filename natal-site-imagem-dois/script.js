
console.log("JAVASCRIPT CARREGADO!");

// CONTEÚDO DOS PRESENTES
const surpresas = {
  1: {
    titulo: "Seu sorriso 😊",
    mensagem: `Mesmo nos meus dias ruins, ver o seu sorriso me dá forças para continuar. Você é uma das partes mais bonitas da minha vida. Obrigado por fazer meus dias melhores. ❤️`
  },

  2: {
    titulo: "Seus olhinhos 👀",
    mensagem: `Eles são como uma porta para o céu, um lugar onde encontro paz mesmo quando tudo parece difícil.

Às vezes eu fico em silêncio, só admirando eles, e sei que você até acha estranho. Mas é que talvez você não perceba o quanto eles são especiais pra mim.

Eu poderia ficar ali, quietinho, olhando para eles por um tempão. Tem algo no seu olhar que me faz esquecer um pouquinho do mundo e lembrar de tudo que existe de bonito nele.

Nunca deixe de olhar pra mim com esses olhinhos. Eu encontro um pedacinho do céu neles. ❤️`
  },

  3: {
    titulo: "Seu jeitinho 🎀",
    mensagem: `O seu jeitinho me fascina. A forma como você enxerga o mundo, como fala, como age e como simplesmente é... Eu gosto de cada detalhe. Sua alegria é contagiante e, mesmo nos dias mais comuns, você consegue deixar tudo mais bonito. Você é uma mulher guerreira, que enfrenta tanta coisa e continua seguindo em frente, mas ainda assim carrega uma menininha dentro de si. E sabe o que mais me encanta? Sua criança interior. Ela é tão linda, tão espontânea e tão cheia de vida. Eu espero que você nunca perca essa parte de si, porque ela é uma das coisas mais especiais que existem em você. Nunca deixe o mundo apagar esse seu jeitinho. Eu amo conhecer cada versão sua. ❤️`
  },

  4: {
    titulo: "Seu cachinhos 🌀",
    mensagem: `Eu me perco naquelas ondas... Cada cachinho seu parece ter um jeitinho próprio de me prender. Quando sinto seu cheirinho, quando faço cafuné e passo os dedos pelo seu cabelo, parece que o mundo fica quietinho por um instante. Eu me perco dentro de mim, esqueço de tudo e só quero ficar ali, pertinho de você. Acho que nunca vou me cansar de admirar cada ondinha sua. ❤️`
  }
};


// ABRIR PRESENTE
function abrirPresente(numero) {
  const surpresa = surpresas[numero];

  if (!surpresa) {
    console.error("Presente não encontrado:", numero);
    return;
  }

  const modal = document.getElementById("modal");

  document.getElementById("modal-titulo").textContent = surpresa.titulo;
  document.getElementById("modal-mensagem").textContent = surpresa.mensagem;

  modal.classList.add("ativo");
  modal.setAttribute("aria-hidden", "false");

  document.getElementById("fechar").focus();
}


// FECHAR PRESENTE
function fecharPresente() {
  const modal = document.getElementById("modal");

  modal.classList.remove("ativo");
  modal.setAttribute("aria-hidden", "true");
}


// EVENTOS
document.addEventListener("DOMContentLoaded", function () {
  const botaoFechar = document.getElementById("fechar");
  const modal = document.getElementById("modal");

  botaoFechar.addEventListener("click", fecharPresente);

  // Fechar clicando fora da cartinha
  modal.addEventListener("click", function (evento) {
    if (evento.target === modal) {
      fecharPresente();
    }
  });

  // Fechar com ESC
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
      fecharPresente();
    }
  });
});
