// Script unico das 3 paginas. Nem todo elemento existe em toda pagina,
// por isso o "?." antes de cada addEventListener.

const raiz = document.documentElement;
const statusAcessibilidade = document.getElementById("status-acessibilidade");

// Escreve na regiao com role="status": o leitor de tela le sem tirar o foco do botao
function anunciar(texto) {
  if (statusAcessibilidade) statusAcessibilidade.textContent = texto;
}

// O navegador pode bloquear o localStorage (aba anonima, por exemplo).
// O try/catch evita que isso derrube o resto do script.
function salvarPreferencia(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
  } catch {
    // sem armazenamento, a preferencia vale so nesta pagina
  }
}

function lerPreferencia(chave) {
  try {
    return localStorage.getItem(chave);
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// 1. Tamanho do texto (A+ e A-)
// ---------------------------------------------------------------------------
const btnAumentarFonte = document.getElementById("btn-aumentar-fonte");
const btnDiminuirFonte = document.getElementById("btn-diminuir-fonte");

const MIN_FONTE = 90;
const MAX_FONTE = 200; // a WCAG 1.4.4 (AA) pede texto ampliavel ate 200%
const PASSO_FONTE = 10;

let tamanhoFonte = Number(lerPreferencia("tamanhoFonte")) || 100;

function aplicarTamanhoFonte() {
  tamanhoFonte = Math.min(MAX_FONTE, Math.max(MIN_FONTE, tamanhoFonte));
  raiz.style.fontSize = `${tamanhoFonte}%`;

  // aria-disabled em vez de disabled: o botao nao perde o foco ao chegar no limite
  btnAumentarFonte?.setAttribute("aria-disabled", String(tamanhoFonte === MAX_FONTE));
  btnDiminuirFonte?.setAttribute("aria-disabled", String(tamanhoFonte === MIN_FONTE));
}

function mudarTamanhoFonte(passo) {
  tamanhoFonte += passo;
  aplicarTamanhoFonte();
  salvarPreferencia("tamanhoFonte", tamanhoFonte);
  anunciar(`Tamanho do texto: ${tamanhoFonte}%`);
}

btnAumentarFonte?.addEventListener("click", () => mudarTamanhoFonte(PASSO_FONTE));
btnDiminuirFonte?.addEventListener("click", () => mudarTamanhoFonte(-PASSO_FONTE));

aplicarTamanhoFonte();

// ---------------------------------------------------------------------------
// 2. Alto contraste
// ---------------------------------------------------------------------------
const btnContraste = document.getElementById("btn-contraste");

function aplicarContraste(ligado) {
  if (ligado) {
    raiz.dataset.contraste = "alto";
  } else {
    delete raiz.dataset.contraste;
  }
  btnContraste?.setAttribute("aria-pressed", String(ligado));
}

btnContraste?.addEventListener("click", () => {
  const ligado = raiz.dataset.contraste !== "alto";
  aplicarContraste(ligado);
  salvarPreferencia("altoContraste", ligado);
});

aplicarContraste(lerPreferencia("altoContraste") === "true");

// ---------------------------------------------------------------------------
// 3. Filtro da imagem do banner (index.html)
// ---------------------------------------------------------------------------
const btnFiltroImagem = document.getElementById("btn-filtro-imagem");
const imagemBanner = document.getElementById("imagem-banner");

btnFiltroImagem?.addEventListener("click", () => {
  const ligado = imagemBanner?.classList.toggle("preto-e-branco") ?? false;
  btnFiltroImagem.setAttribute("aria-pressed", String(ligado));
});

// ---------------------------------------------------------------------------
// 4. Formulario (contato.html)
// ---------------------------------------------------------------------------
const formulario = document.getElementById("form-contato");
const resumoErros = document.getElementById("resumo-erros");
const confirmacao = document.getElementById("confirmacao");

// Cada chave e o "name" do campo. A mensagem diz como corrigir (WCAG 3.3.3).
const mensagensErro = {
  tipo: "Escolha do que você precisa.",
  plano: "Escolha a modalidade do plano.",
  nome: "Escreva seu nome completo, com pelo menos 3 letras.",
  email: "Escreva um e-mail completo, como nome@exemplo.com.",
  telefone: "Escreva o telefone com DDD, como (51) 99999-1234.",
  nascimento: "Informe uma data de nascimento válida, até hoje.",
  carteirinha: "Escreva os 8 números da carteirinha ou deixe em branco.",
  consentimento: "Marque esta opção para podermos responder ao pedido.",
};

function buscarCampo(nome) {
  // em grupos de radio, devolve a primeira opcao
  return formulario.querySelector(`[name="${nome}"]`);
}

// Usa as regras do proprio HTML (required, pattern, type...) e mostra o erro em texto.
// Devolve true quando o campo esta certo.
function validarCampo(nome) {
  const campo = buscarCampo(nome);
  const erro = document.getElementById(`erro-${nome}`);
  if (!campo || !erro) return true;

  const valido = campo.checkValidity();
  erro.textContent = valido ? "" : `Erro: ${mensagensErro[nome]}`;

  // em grupos de radio, quem recebe aria-invalid e o grupo inteiro
  const alvo = campo.closest('[role="radiogroup"]') ?? campo;
  if (valido) {
    alvo.removeAttribute("aria-invalid");
  } else {
    alvo.setAttribute("aria-invalid", "true");
  }
  return valido;
}

// Lista os erros no topo, com um link para cada campo, e leva o foco ate la
function mostrarResumoErros(nomes) {
  const titulo = document.createElement("h3");
  titulo.textContent =
    nomes.length === 1 ? "Falta corrigir 1 campo" : `Falta corrigir ${nomes.length} campos`;

  const lista = document.createElement("ul");
  nomes.forEach((nome) => {
    const campo = buscarCampo(nome);
    const link = document.createElement("a");
    link.href = `#${campo.id}`;
    link.textContent = mensagensErro[nome];
    link.addEventListener("click", (evento) => {
      evento.preventDefault();
      campo.focus();
    });

    const item = document.createElement("li");
    item.append(link);
    lista.append(item);
  });

  resumoErros.replaceChildren(titulo, lista);
  resumoErros.hidden = false;
  resumoErros.focus();
}

function mostrarConfirmacao() {
  const titulo = document.createElement("h3");
  titulo.textContent = "Pedido preenchido corretamente";

  // textContent (e nao innerHTML) impede que o texto digitado vire codigo na pagina
  const resumo = document.createElement("p");
  resumo.textContent = `${buscarCampo("nome").value}, a resposta iria para ${buscarCampo("email").value}.`;

  const aviso = document.createElement("p");
  aviso.textContent = "Este site é um projeto de estudo: seus dados não foram enviados nem guardados.";

  confirmacao.replaceChildren(titulo, resumo, aviso);
  confirmacao.hidden = false;
  confirmacao.focus();
  formulario.reset();
}

if (formulario) {
  // Sem JavaScript vale a validacao nativa do navegador.
  // Com JavaScript, trocamos os baloes do navegador pelas nossas mensagens.
  formulario.noValidate = true;

  // ninguem nasceu depois de hoje
  const hoje = new Date();
  hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
  buscarCampo("nascimento").max = hoje.toISOString().slice(0, 10);

  // contato.html?plano=familiar ja chega com a opcao marcada
  const planoDaUrl = new URLSearchParams(window.location.search).get("plano");
  const opcaoPlano = document.getElementById(`plano-${planoDaUrl}`);
  if (opcaoPlano) {
    opcaoPlano.checked = true;
    document.getElementById("tipo-cotacao").checked = true;
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    resumoErros.hidden = true;
    confirmacao.hidden = true;

    const nomesComErro = Object.keys(mensagensErro).filter((nome) => !validarCampo(nome));

    if (nomesComErro.length > 0) {
      mostrarResumoErros(nomesComErro);
    } else {
      mostrarConfirmacao();
    }
  });

  // Depois do primeiro erro, confere de novo a cada tecla.
  // Com "change", a mensagem sumia no meio do clique seguinte, a pagina subia e o clique se perdia.
  formulario.addEventListener("input", (evento) => {
    const nome = evento.target.name;
    const temErro = document.getElementById(`erro-${nome}`)?.textContent;
    if (temErro) validarCampo(nome);
  });
}

// ---------------------------------------------------------------------------
// 5. Ano do rodape
// ---------------------------------------------------------------------------
const anoAtual = document.getElementById("ano-atual");
if (anoAtual) anoAtual.textContent = new Date().getFullYear();
