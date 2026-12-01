const PRODUTOS = [
    {
        id: 1,
        nome: "Bolo de Chocolate",
        categoria: "Bolos",
        preco: 18.0,
        descricao: "Massa fofinha com cobertura cremosa de chocolate.",
        detalhes: "Fatia de bolo de chocolate com cobertura de chocolate. Combina com um café expresso.",
        imagem: "imagens/bolo_chocolate.jpg"
    },
    {
        id: 2,
        nome: "Bolo de Cenoura",
        categoria: "Bolos",
        preco: 16.0,
        descricao: "Clássico bolo de cenoura com cobertura de chocolate.",
        detalhes: "Bolo de cenoura macio com calda de chocolate. Uma fatia serve uma pessoa.",
        imagem: "imagens/bolo_de_cenoura.jpg"
    },
    {
        id: 3,
        nome: "Bolo de Laranja",
        categoria: "Bolos",
        preco: 14.5,
        descricao: "Bolo leve e aromático de laranja.",
        detalhes: "Fatia de bolo de laranja, ótima para acompanhar o café da tarde.",
        imagem: "imagens/bolo_de_laranja.jpg"
    },
    {
        id: 4,
        nome: "Torta de Limão",
        categoria: "Tortas",
        preco: 15.0,
        descricao: "Equilíbrio perfeito entre o doce e o azedinho do limão.",
        detalhes: "Base crocante, creme de limão e cobertura de merengue. Fatia individual.",
        imagem: "imagens/torta_de_limao.jpg"
    },
    {
        id: 5,
        nome: "Brigadeiro",
        categoria: "Doces",
        preco: 4.0,
        descricao: "O tradicional, enrolado no granulado.",
        detalhes: "Brigadeiro de chocolate com granulado. Vendido por unidade.",
        imagem: "imagens/brigadeiro.jpg"
    },
    {
        id: 6,
        nome: "Coxinha",
        categoria: "Salgados",
        preco: 9.5,
        descricao: "Crocante por fora, recheio cremoso por dentro.",
        detalhes: "Coxinha frita na hora. Vendida por unidade.",
        imagem: "imagens/coxinha.jpg"
    },
    {
        id: 7,
        nome: "Café Expresso",
        categoria: "Cafés",
        preco: 11.0,
        descricao: "Grãos 100% arábica, torra média, extraído na hora.",
        detalhes: "Expresso curto de grãos 100% arábica com torra média, preparado na hora.",
        imagem: "imagens/cafe_expresso.jpg"
    },
    {
        id: 8,
        nome: "Torta de Frango",
        categoria: "Tortas",
        preco: 13.0,
        descricao: "Fatia de torta fria, ótima para um lanche da tarde.",
        detalhes: "Fatia individual de torta fria. Combina com um suco ou um café.",
        imagem: "imagens/torta_salgada.jpg"
    },
    {
        id: 9,
        nome: "Suco de Laranja",
        categoria: "Bebidas",
        preco: 9.0,
        descricao: "Suco de laranja gelado para refrescar a tarde.",
        detalhes: "Suco de laranja servido gelado.",
        imagem: "imagens/suco_de_laranja.jpg"
    },
    {
        id: 10,
        nome: "Suco de Morango",
        categoria: "Bebidas",
        preco: 10.5,
        descricao: "Suco de morango gelado, doce na medida.",
        detalhes: "Suco de morango servido gelado.",
        imagem: "imagens/suco_de_morango.jpg"
    },
    {
        id: 11,
        nome: "Água com Gás 500 ml",
        categoria: "Bebidas",
        preco: 6.5,
        descricao: "Garrafa de água mineral com gás, 500 ml.",
        detalhes: "Água mineral com gás em garrafa de 500 ml.",
        imagem: "imagens/agua_com_gas.jpg"
    },
    {
        id: 12,
        nome: "Água sem Gás 500 ml",
        categoria: "Bebidas",
        preco: 4.5,
        descricao: "Garrafa de água mineral sem gás, 500 ml.",
        detalhes: "Água mineral sem gás em garrafa de 500 ml.",
        imagem: "imagens/agua_sem_gas.jpg"
    },
    {
        id: 13,
        nome: "Café Simples",
        categoria: "Cafés",
        preco: 6.0,
        descricao: "Café coado, para acompanhar os doces.",
        detalhes: "Café simples servido quentinho.",
        imagem: "imagens/cafe.jpg"
    },
    {
        id: 14,
        nome: "Pastel Assado",
        categoria: "Salgados",
        preco: 8.0,
        descricao: "Massa dourada e crocante, assada no forno.",
        detalhes: "Pastel assado. Vendido por unidade.",
        imagem: "imagens/pastel_assado.jpg"
    },
     {
        id: 15,
        nome: "Brigadeiro de Leite Ninho",
        categoria: "Doces",
        preco: 4.5,
        descricao: "Cremoso, enrolado no leite em pó.",
        detalhes: "Brigadeiro de leite ninho. Vendido por unidade.",
        imagem: "imagens/brigadeiro_de_leite_ninho.jpg"
    },
     {
        id: 16,
        nome: "Bolo de Ninho com Morango",
        categoria: "Bolos",
        preco: 24.5,
        descricao: "Massa branca fofinha com recheio de brigadeiro de ninho e morangos in natura.",
        detalhes: "A fatia perfeita para seu fim de tarde.",
        imagem: "imagens/bolo_ninho_com_morango.jpg"
    }
];
 
// Nome da "gaveta" onde guardamos os favoritos no navegador
const CHAVE_FAVORITOS = "meldelicias:favoritos";
 
// Imagem exibida se alguma foto do catálogo não carregar
const IMAGEM_RESERVA = "imagens/logo.png";
 
 
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
 
// Tira acentos e maiúsculas, para "limao" encontrar "Limão"
function normalizar(texto) {
    return texto
        .normalize("NFD")                  // separa a letra do acento
        .replace(/[\u0300-\u036f]/g, "")   // remove os acentos
        .toLowerCase();
}
 
// Se a foto falhar ao carregar, troca pela logo (evento "error")
function protegerImagens(container) {
    container.querySelectorAll("img").forEach(function (img) {
        img.addEventListener("error", function () {
            img.src = IMAGEM_RESERVA;
        }, { once: true });
    });
}
 
 
function iniciarVoltarTopo() {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "voltar-topo";
    botao.setAttribute("aria-label", "Voltar ao topo da página");
    botao.textContent = "🐝";
    document.body.appendChild(botao);
   
    window.addEventListener("scroll", function () {
        // Estrutura condicional: só mostra depois de rolar 300px
        if (window.scrollY > 300) {
            botao.classList.add("visivel");
        } else {
            botao.classList.remove("visivel");
        }
    });
 

    botao.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
 
 
const REGRAS = {
    nome: function (valor) {
        if (valor.trim().length < 3) return "Informe seu nome (mínimo de 3 letras).";
        if (/\d/.test(valor)) return "O nome não pode conter números.";
        return "";
    },
    email: function (valor) {
        // Expressão regular: algo@algo.algo
        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!formatoEmail.test(valor.trim())) return "Informe um e-mail válido, como nome@exemplo.com.";
        return "";
    },
    assunto: function (valor) {
        if (valor === "") return "Escolha um assunto.";
        return "";
    },
    mensagem: function (valor) {
        if (valor.trim().length < 10) return "Escreva uma mensagem com pelo menos 10 caracteres.";
        return "";
    },
    cep: function (valor) {
        // O CEP é opcional, mas se for preenchido precisa ter 8 números
        const numeros = valor.replace(/\D/g, "");
        if (numeros !== "" && numeros.length !== 8) return "O CEP deve ter 8 números.";
        return "";
    }
};
 

function lerValor(campo) {
    if (campo.tagName === "SELECT" && campo.selectedIndex <= 0) return "";
    return campo.value;
}
 

function mostrarResultado(campo, mensagem) {
    // Procura a <div class="invalid-feedback"> do campo; cria se não existir
    let aviso = campo.parentElement.querySelector(".invalid-feedback");
    if (!aviso) {
        aviso = document.createElement("div");
        aviso.className = "invalid-feedback";
        campo.insertAdjacentElement("afterend", aviso);
    }
 
    if (mensagem) {
        campo.classList.add("is-invalid");
        campo.classList.remove("is-valid");
        aviso.textContent = mensagem;
    } else {
        campo.classList.remove("is-invalid");
        campo.classList.add("is-valid");
    }
}
 
// Valida um campo e devolve true (válido) ou false (inválido)
function validarCampo(campo) {
    const regra = REGRAS[campo.id];
    if (!regra) return true; // campo sem regra não precisa validar
 
    const mensagem = regra(lerValor(campo));
    mostrarResultado(campo, mensagem);
    return mensagem === "";
}
 
function iniciarFormulario() {
    const form = document.getElementById("form-contato");
    if (!form) return; 
 
    form.noValidate = true; 
 
    const campos = form.querySelectorAll("input, select, textarea");
 
    campos.forEach(function (campo) {
        campo.addEventListener("blur", function () {
            if (campo.value !== "" || campo.classList.contains("is-invalid")) validarCampo(campo);
        });
        campo.addEventListener("input", function () {
            if (campo.classList.contains("is-invalid")) validarCampo(campo);
        });
        campo.addEventListener("change", function () {
            validarCampo(campo);
        });
    });
 
    form.addEventListener("submit", function (evento) {
        evento.preventDefault(); // impede a página de recarregar
 
        let primeiroInvalido = null;
        campos.forEach(function (campo) {
            const valido = validarCampo(campo);
            if (!valido && !primeiroInvalido) primeiroInvalido = campo;
        });
 
        if (primeiroInvalido) {
            primeiroInvalido.focus(); // leva a pessoa direto ao primeiro erro
            return;
        }
 
        const primeiroNome = form.elements["nome"].value.trim().split(" ")[0];
        mostrarSucesso(form, primeiroNome);
        form.reset();
        campos.forEach(function (campo) {
            campo.classList.remove("is-valid", "is-invalid");
        });
    });
 
    iniciarCep(form);
}
 
function mostrarSucesso(form, primeiroNome) {
    let area = document.getElementById("form-feedback");
    if (!area) {
        area = document.createElement("div");
        area.id = "form-feedback";
        area.setAttribute("role", "status");
        form.insertAdjacentElement("beforebegin", area);
    }
 
    area.innerHTML = ""; // limpa mensagem anterior
    const alerta = document.createElement("div");
    alerta.className = "alert";

    alerta.textContent = "Obrigada, " + primeiroNome + "! Recebemos sua mensagem e responderemos em breve.";
    area.appendChild(alerta);
    area.scrollIntoView({ behavior: "smooth", block: "center" });
}
 
 
/* =====================================================================
   3. CONSULTA DE CEP (integração com API externa: ViaCEP)
   Usa fetch() com async/await. Se a API falhar, a pessoa vê uma
   mensagem e pode preencher a cidade manualmente.
   ===================================================================== */
function iniciarCep(form) {
    const campoCep = form.querySelector("#cep");
    if (!campoCep) return;
 
    const campoCidade = form.querySelector("#cidade");
    const campoUf = form.querySelector("#uf");
 
    // Mensagem de status abaixo do CEP
    let status = form.querySelector("#cep-status");
    if (!status) {
        status = document.createElement("div");
        status.id = "cep-status";
        status.className = "status-cep";
        status.setAttribute("aria-live", "polite");
        campoCep.insertAdjacentElement("afterend", status);
    }
 
    campoCep.addEventListener("input", async function () {
        // Máscara: deixa só números e coloca o hífen (00000-000)
        let numeros = campoCep.value.replace(/\D/g, "").slice(0, 8);
        campoCep.value = numeros.length > 5 ? numeros.slice(0, 5) + "-" + numeros.slice(5) : numeros;
 
        if (numeros.length < 8) {
            status.textContent = "";
            return;
        }
 
        status.textContent = "Buscando endereço...";
 
        try {
            const dados = await buscarCep(numeros);
            if (campoCidade) campoCidade.value = dados.localidade;
            if (campoUf) campoUf.value = dados.uf;
            status.textContent = "Encontrado: " + dados.localidade + " - " + dados.uf + ".";
        } catch (erro) {
            // Tratamento de erro: rede fora do ar, CEP inexistente, demora demais...
            if (campoCidade) campoCidade.value = "";
            if (campoUf) campoUf.value = "";
            status.textContent = erro.message;
        }
    });
}
 
// "async" permite usar "await": esperar a resposta da internet sem travar a página
async function buscarCep(cep) {
    // Se a API demorar mais de 8 segundos, cancelamos a consulta
    const controle = new AbortController();
    const limite = setTimeout(function () { controle.abort(); }, 8000);
 
    try {
        const resposta = await fetch("https://viacep.com.br/ws/" + cep + "/json/", { signal: controle.signal });
 
        if (!resposta.ok) {
            throw new Error("O serviço de CEP está indisponível agora. Tente novamente mais tarde.");
        }
 
        const dados = await resposta.json();
 
        if (dados.erro) {
            throw new Error("CEP não encontrado. Confira os números digitados.");
        }
 
        return dados;
    } catch (erro) {
        if (erro.name === "AbortError") {
            throw new Error("A consulta demorou demais. Tente novamente.");
        }
        if (erro instanceof TypeError) {
            // fetch lança TypeError quando não há conexão
            throw new Error("Não foi possível consultar o CEP. Verifique sua conexão.");
        }
        throw erro; 
    } finally {
        clearTimeout(limite); 
    }
}


function lerFavoritos() {
    try {
        const salvo = localStorage.getItem(CHAVE_FAVORITOS);
        return salvo ? JSON.parse(salvo) : [];
    } catch (erro) {
        return []; // se o dado estiver corrompido ou o navegador bloquear, começa vazio
    }
}
 
function salvarFavoritos(lista) {
    try {
        localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(lista));
    } catch (erro) {
        console.warn("Não foi possível salvar os favoritos:", erro);
    }
}
 
// Adiciona se não existe; remove se já existe
function alternarFavorito(id) {
    const favoritos = lerFavoritos();
    const posicao = favoritos.indexOf(id);
 
    if (posicao === -1) {
        favoritos.push(id);
    } else {
        favoritos.splice(posicao, 1);
    }
 
    salvarFavoritos(favoritos);
}
 

function iniciarCatalogo() {
    const lista = document.getElementById("catalogo");
    const controles = document.getElementById("controles-catalogo");
    if (!lista || !controles) return; 
 
    const estado = { categoria: "Todos", busca: "" };
 
    const categorias = ["Todos"].concat(Array.from(new Set(PRODUTOS.map(function (p) { return p.categoria; }))));
    categorias.push("Favoritos");
 
    const botoes = categorias.map(function (nome) {
        const ativo = nome === estado.categoria ? " ativo" : "";
        const rotulo = nome === "Favoritos" ? "♥ Favoritos" : nome;
        return '<button type="button" class="btn btn-filtro' + ativo + '" data-categoria="' + nome + '" aria-pressed="' + (ativo !== "") + '">' + rotulo + "</button>";
    }).join("");
 
    controles.innerHTML =
        '<div class="row g-3 align-items-center mb-2">' +
            '<div class="col-md-5">' +
                '<label for="busca" class="visually-hidden">Buscar produto pelo nome</label>' +
                '<input type="search" id="busca" class="form-control" placeholder="Buscar pelo nome...">' +
            "</div>" +
            '<div class="col-md-7">' +
                '<div id="filtros" class="d-flex flex-wrap gap-2 justify-content-md-end" role="group" aria-label="Filtrar por categoria">' + botoes + "</div>" +
            "</div>" +
        "</div>" +
        '<p id="contador" class="small text-muted mb-4" aria-live="polite"></p>';
 
    const campoBusca = document.getElementById("busca");
    const filtros = document.getElementById("filtros");
    const contador = document.getElementById("contador");
 
    const modal = criarModal(function () {
        desenhar(); 
    });
 
    function desenhar() {
        const favoritos = lerFavoritos();
        const termo = normalizar(estado.busca);

        const visiveis = PRODUTOS.filter(function (produto) {
            let passaCategoria;
            if (estado.categoria === "Todos") {
                passaCategoria = true;
            } else if (estado.categoria === "Favoritos") {
                passaCategoria = favoritos.includes(produto.id);
            } else {
                passaCategoria = produto.categoria === estado.categoria;
            }
            const passaBusca = normalizar(produto.nome).includes(termo);
            return passaCategoria && passaBusca;
        });
 
        if (visiveis.length === 0) {
            const mensagem = estado.categoria === "Favoritos" && termo === ""
                ? "Você ainda não favoritou nenhum produto. Toque no ♡ de um item para guardá-lo aqui."
                : "Nenhum produto encontrado. Tente outro nome ou categoria.";
            lista.innerHTML = '<div class="col-12 sem-resultados">' + mensagem + "</div>";
            contador.textContent = "0 produtos encontrados";
            return;
        }
 
        lista.innerHTML = visiveis.map(function (produto) {
            const favorito = favoritos.includes(produto.id);
            return (
                '<article class="col-md-6 col-lg-3 mb-4">' +
                    '<div class="card h-100">' +
                        '<img src="' + produto.imagem + '" class="card-img-top" alt="' + produto.nome + '" loading="lazy">' +
                        '<div class="card-body d-flex flex-column">' +
                            '<h5 class="card-title">' + produto.nome + "</h5>" +
                            '<p class="card-text">' + produto.descricao + "</p>" +
                            '<p class="preco mt-auto">' + formatarPreco(produto.preco) + "</p>" +
                            '<div class="d-flex gap-2 align-items-center">' +
                                '<button type="button" class="btn btn-outline-primary btn-sm flex-grow-1" data-acao="detalhes" data-id="' + produto.id + '">Ver detalhes</button>' +
                                '<button type="button" class="btn btn-favorito' + (favorito ? " ativo" : "") + '" data-acao="favoritar" data-id="' + produto.id + '" aria-pressed="' + favorito + '" aria-label="' + (favorito ? "Remover " : "Adicionar ") + produto.nome + (favorito ? " dos favoritos" : " aos favoritos") + '">' + (favorito ? "♥" : "♡") + "</button>" +
                            "</div>" +
                        "</div>" +
                    "</div>" +
                "</article>"
            );
        }).join("");
 
        contador.textContent = visiveis.length + (visiveis.length === 1 ? " produto encontrado" : " produtos encontrados");
        protegerImagens(lista);
    }
 

    campoBusca.addEventListener("input", function () {
        estado.busca = campoBusca.value;
        desenhar();
    });
 

    filtros.addEventListener("click", function (evento) {
        const botao = evento.target.closest("[data-categoria]");
        if (!botao) return;
 
        estado.categoria = botao.dataset.categoria;
        filtros.querySelectorAll("[data-categoria]").forEach(function (b) {
            const ativo = b === botao;
            b.classList.toggle("ativo", ativo);
            b.setAttribute("aria-pressed", ativo);
        });
        desenhar();
    });
 

    lista.addEventListener("click", function (evento) {
        const botao = evento.target.closest("[data-acao]");
        if (!botao) return;
 
        const id = Number(botao.dataset.id);
 
        if (botao.dataset.acao === "favoritar") {
            alternarFavorito(id);
            desenhar();
        } else if (botao.dataset.acao === "detalhes") {
            modal.abrir(id);
        }
    });
 
    desenhar(); // primeira exibição
}
 
 
function criarModal(aoFavoritar) {
    const elemento = document.createElement("div");
    elemento.className = "modal fade";
    elemento.id = "modalProduto";
    elemento.tabIndex = -1;
    elemento.setAttribute("aria-labelledby", "modalProdutoTitulo");
    elemento.setAttribute("aria-hidden", "true");
    elemento.innerHTML =
        '<div class="modal-dialog modal-dialog-centered">' +
            '<div class="modal-content">' +
                '<div class="modal-header">' +
                    '<h5 class="modal-title" id="modalProdutoTitulo"></h5>' +
                    '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button>' +
                "</div>" +
                '<div class="modal-body">' +
                    '<img class="modal-img mb-3" src="" alt="">' +
                    '<p class="modal-descricao"></p>' +
                    '<p class="preco mb-0 modal-preco"></p>' +
                "</div>" +
                '<div class="modal-footer justify-content-between">' +
                    '<button type="button" class="btn btn-favorito modal-favorito" aria-pressed="false"></button>' +
                    '<button type="button" class="btn btn-primary" data-bs-dismiss="modal">Fechar</button>' +
                "</div>" +
            "</div>" +
        "</div>";
    document.body.appendChild(elemento);
 
    const instancia = bootstrap.Modal.getOrCreateInstance(elemento);
    const botaoFavorito = elemento.querySelector(".modal-favorito");
    let idAtual = null;
 
    function atualizarBotaoFavorito() {
        const favorito = lerFavoritos().includes(idAtual);
        botaoFavorito.classList.toggle("ativo", favorito);
        botaoFavorito.setAttribute("aria-pressed", favorito);
        botaoFavorito.textContent = favorito ? "♥ Nos favoritos" : "♡ Favoritar";
        botaoFavorito.style.width = "auto";
        botaoFavorito.style.padding = "0 1.1rem";
    }
 
    botaoFavorito.addEventListener("click", function () {
        alternarFavorito(idAtual);
        atualizarBotaoFavorito();
        if (typeof aoFavoritar === "function") aoFavoritar();
    });
 
    return {
        abrir: function (id) {
            // .find() devolve o primeiro produto com esse id
            const produto = PRODUTOS.find(function (p) { return p.id === id; });
            if (!produto) return;
 
            idAtual = id;
            elemento.querySelector(".modal-title").textContent = produto.nome;
            const imagem = elemento.querySelector(".modal-img");
            imagem.src = produto.imagem;
            imagem.alt = produto.nome;
            imagem.addEventListener("error", function () { imagem.src = IMAGEM_RESERVA; }, { once: true });
            elemento.querySelector(".modal-descricao").textContent = produto.detalhes;
            elemento.querySelector(".modal-preco").textContent = formatarPreco(produto.preco);
            atualizarBotaoFavorito();
            instancia.show();
        }
    };
}
 

function iniciarLogoAmpliada() {
    const logo = document.querySelector(".navbar-brand img");
    if (!logo) return;
    const link = logo.closest("a");

    const elemento = document.createElement("div");
    elemento.className = "modal fade";
    elemento.id = "modalLogo";
    elemento.tabIndex = -1;
    elemento.setAttribute("aria-label", "Logo da mel delícias ampliada");
    elemento.setAttribute("aria-hidden", "true");
    elemento.innerHTML =
        '<div class="modal-dialog modal-dialog-centered modal-lg">' +
            '<div class="modal-content">' +
                '<div class="modal-header border-0 pb-0">' +
                    '<button type="button" class="btn-close ms-auto" data-bs-dismiss="modal" aria-label="Fechar"></button>' +
                "</div>" +
                '<div class="modal-body pt-0 pb-4">' +
                    '<img class="modal-logo" src="' + logo.getAttribute("src") + '" alt="' + logo.alt + '">' +
                "</div>" +
            "</div>" +
        "</div>";
    document.body.appendChild(elemento);

    const instancia = bootstrap.Modal.getOrCreateInstance(elemento);

    link.setAttribute("aria-label", "Ampliar a logo da mel delícias");
    link.addEventListener("click", function (evento) {
        evento.preventDefault();
        instancia.show();
    });
}
 

document.addEventListener("DOMContentLoaded", function () {
    iniciarVoltarTopo();
    iniciarLogoAmpliada();
    iniciarFormulario();
    iniciarCatalogo();
});