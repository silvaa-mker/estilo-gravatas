
/* =========================================
   ESTILO GRAVATAS - JAVASCRIPT
========================================= */

// CONFIGURAÇÕES DA LOJA

const WHATSAPP_NUMBER = "5513996235824";
// Substitua pelo WhatsApp real da loja.


// =========================================
// CATÁLOGO DE PRODUTOS
// =========================================

const produtos = [

    {
        id: 1,
        nome: "Gravata Clássica Preta",
        categoria: "gravatas",
        descricao: "Elegância para ocasiões especiais.",
        preco: 59.90,
        imagem: "imagens/gravata-preta.jpeg"
    },

    {
        id: 2,
        nome: "Gravata Slim Azul",
        categoria: "gravatas",
        descricao: "Visual moderno e sofisticado.",
        preco: 49.90,
        imagem: "imagens/gravata-azul.jpeg"
    },

    {
        id: 3,
        nome: "Camisa Social Branca",
        categoria: "camisas",
        descricao: "Um clássico indispensável.",
        preco: 119.90,
        imagem: "imagens/camisa-branca.jpeg"
    },

    {
        id: 4,
        nome: "Camisa Social Preta",
        categoria: "camisas",
        descricao: "Estilo e personalidade.",
        preco: 129.90,
        imagem: "imagens/camisa-preta.jpeg"
    },

    {
        id: 5,
        nome: "Terno Clássico Preto",
        categoria: "ternos",
        descricao: "Sofisticação em todos os detalhes.",
        preco: 599.90,
        imagem: "imagens/terno-preto.jpeg"
    },

    {
        id: 6,
        nome: "Terno Azul Marinho",
        categoria: "ternos",
        descricao: "Elegância para qualquer ocasião.",
        preco: 649.90,
        imagem: "imagens/terno-azul.jpeg"
    },

    {
        id: 7,
        nome: "Cinto Social Masculino",
        categoria: "acessorios",
        descricao: "O complemento perfeito para seu look.",
        preco: 89.90,
        imagem: "imagens/cinto.jpg"
    },

    {
        id: 8,
        nome: "Lenço de Bolso",
        categoria: "acessorios",
        descricao: "Um detalhe que faz a diferença.",
        preco: 39.90,
        imagem: "imagens/lenco.jpeg"
    }

];


// =========================================
// FORMATAÇÃO DE PREÇOS
// =========================================

function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}


// =========================================
// EXIBIR PRODUTOS
// =========================================

const areaProdutos = document.getElementById("produtos");

function mostrarProdutos(lista) {

    if (!areaProdutos) return;

    if (lista.length === 0) {
        areaProdutos.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    areaProdutos.innerHTML = lista.map(produto => `

        <article class="produto-card">

            <img
                src="${produto.imagem}"
                alt="${produto.nome}"
                loading="lazy"
                onerror="this.onerror=null; this.src='https://placehold.co/500x500/151515/C6A15B?text=Estilo+Gravatas';"
            >

            <div class="produto-info">

                <h3>${produto.nome}</h3>

                <p>${produto.descricao}</p>

                <span class="produto-preco">
                    ${formatarPreco(produto.preco)}
                </span>

                <button onclick="abrirDetalhes(${produto.id})">
                    Ver detalhes
                </button>

            </div>

        </article>

    `).join("");

}


// =========================================
// FILTROS DE CATEGORIA
// =========================================


const botoesFiltro = document.querySelectorAll(".filtro");

botoesFiltro.forEach(botao => {

    botao.addEventListener("click", () => {

        botoesFiltro.forEach(item => {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        const categoria = botao.dataset.categoria;

        if (categoria === "todos") {

            mostrarProdutos(produtos);

        } else {

            const filtrados = produtos.filter(produto =>
                produto.categoria === categoria
            );

            mostrarProdutos(filtrados);

        }

        // DESCER AUTOMATICAMENTE ATÉ O CATÁLOGO

       const posicaoCatalogo =
    areaProdutos.getBoundingClientRect().top +
    window.scrollY - 100;

window.scrollTo({
    top: posicaoCatalogo,
    behavior: "smooth"
});
    });

});



// =========================================
// DETALHES DO PRODUTO
// =========================================

function abrirDetalhes(id) {

    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    const modal = document.getElementById("modal-produto");

    if (!modal) {
        alert("A janela de detalhes não foi encontrada no HTML.");
        return;
    }

    document.getElementById("modal-imagem").src = produto.imagem;
    document.getElementById("modal-imagem").alt = produto.nome;

    document.getElementById("modal-nome").textContent = produto.nome;

    document.getElementById("modal-descricao").textContent =
        produto.descricao;

    document.getElementById("modal-preco").textContent =
        formatarPreco(produto.preco);

    const seletorTamanho =
        document.getElementById("seletor-tamanho-container");

    const campoTamanho =
        document.getElementById("modal-tamanho");

    const precisaTamanho =
        produto.categoria === "camisas" ||
        produto.categoria === "ternos";

    seletorTamanho.hidden = !precisaTamanho;

    campoTamanho.value = "";

    document.querySelectorAll(".opcao-tamanho").forEach(botao => {
    botao.classList.remove("selecionado");
});

    document.getElementById("modal-quantidade").value = 1;

    const botaoAdicionar =
        document.getElementById("modal-adicionar");

    botaoAdicionar.onclick = () => {

        const tamanho = precisaTamanho
            ? campoTamanho.value
            : "";

        if (precisaTamanho && !tamanho) {
            alert("Por favor, selecione um tamanho.");
            return;
        }

        const quantidade = Math.max(
            1,
            parseInt(
                document.getElementById("modal-quantidade").value
            ) || 1
        );

        adicionarCarrinho(id, quantidade, tamanho);

        fecharDetalhes();

    };

    modal.classList.add("aberto");

}


function fecharDetalhes() {

    document
        .getElementById("modal-produto")
        ?.classList.remove("aberto");

}


// Fechar ao clicar fora da janela

document.getElementById("modal-produto")?.addEventListener(
    "click",
    event => {

        if (event.target.id === "modal-produto") {
            fecharDetalhes();
        }

    }
);


// Fechar ao apertar ESC

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        fecharDetalhes();
    }

});


// =========================================
// CARRINHO DE COMPRAS
// =========================================

 // =========================================
// SALVAR E RECUPERAR CARRINHO
// =========================================

const CHAVE_CARRINHO = "estiloGravatas_carrinho";

function carregarCarrinho() {
    try {
        const dados = JSON.parse(
            localStorage.getItem(CHAVE_CARRINHO)
        );

        if (!Array.isArray(dados)) return [];

        return dados.reduce((lista, item) => {
            const produto = produtos.find(
                p => p.id === item.id
            );

            const quantidade = Number(item.quantidade);

            if (!produto || !Number.isInteger(quantidade) || quantidade < 1) {
                return lista;
            }

            const precisaTamanho =
                produto.categoria === "camisas" ||
                produto.categoria === "ternos";

            const tamanho = precisaTamanho &&
                ["P", "M", "G", "GG"].includes(item.tamanho)
                ? item.tamanho
                : "";

            if (precisaTamanho && !tamanho) return lista;

            const chave = `${produto.id}-${tamanho || "unico"}`;

            lista.push({
                ...produto,
                chave,
                tamanho,
                quantidade
            });

            return lista;
        }, []);

    } catch (erro) {
        console.error("Erro ao recuperar carrinho:", erro);
        return [];
    }
}

let carrinho = carregarCarrinho();


// =========================================
// NOTIFICAÇÃO DE PRODUTO ADICIONADO
// =========================================

function mostrarNotificacao(mensagem) {

    let notificacao = document.getElementById("notificacao-loja");

    if (!notificacao) {
        notificacao = document.createElement("div");
        notificacao.id = "notificacao-loja";
        document.body.appendChild(notificacao);
    }

    notificacao.textContent = mensagem;
    notificacao.classList.add("mostrar");

    clearTimeout(notificacao.timer);

    notificacao.timer = setTimeout(() => {
        notificacao.classList.remove("mostrar");
    }, 2500);
}


function salvarCarrinho() {
    try {
        localStorage.setItem(
            CHAVE_CARRINHO,
            JSON.stringify(carrinho)
        );
    } catch (erro) {
        console.error("Erro ao salvar carrinho:", erro);
    }
}

  
function adicionarCarrinho(id, quantidade = 1, tamanho = "") {

    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    quantidade = Number(quantidade);

    if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 99) {
        alert("Quantidade inválida. Escolha entre 1 e 99 unidades.");
        return;
    }

    const precisaTamanho =
        produto.categoria === "camisas" ||
        produto.categoria === "ternos";

    if (precisaTamanho && !["P", "M", "G", "GG"].includes(tamanho)) {
        alert("Selecione um tamanho válido.");
        return;
    }

    if (!precisaTamanho) {
        tamanho = "";
    }

    const chave = `${id}-${tamanho || "unico"}`;

    const itemExistente = carrinho.find(
        item => item.chave === chave
    );

    if (itemExistente) {

        if (itemExistente.quantidade + quantidade > 99) {
            alert("Limite de 99 unidades por produto.");
            return;
        }

        itemExistente.quantidade += quantidade;

    } 
    else {

        carrinho.push({
            ...produto,
            chave,
            tamanho,
            quantidade
        });

    }

    atualizarCarrinho();

    mostrarNotificacao("Produto adicionado ao carrinho!");

    abrirCarrinho();
}





// =========================================
// ATUALIZAR CARRINHO
// =========================================

function atualizarCarrinho() {

     salvarCarrinho();

    const contador = document.getElementById("contador");
    const areaItens = document.getElementById("itens-carrinho");
    const totalElemento = document.getElementById("total-carrinho");

    const quantidadeTotal = carrinho.reduce(
        (total, item) => total + item.quantidade,
        0
    );

    const valorTotal = carrinho.reduce(
        (total, item) => total + item.preco * item.quantidade,
        0
    );

    if (contador) {
        contador.textContent = quantidadeTotal;
    }

    if (totalElemento) {
        totalElemento.textContent = valorTotal
            .toFixed(2)
            .replace(".", ",");
    }

    if (!areaItens) return;

    if (carrinho.length === 0) {

        areaItens.innerHTML = "<p>Seu carrinho está vazio.</p>";

        return;

    }

    areaItens.innerHTML = carrinho.map(item => `

        <div class="item-carrinho">

            <h3>${item.nome}</h3>

            ${item.tamanho
                ? `<p>Tamanho: ${item.tamanho}</p>`
                : ""
            }

            <p>${formatarPreco(item.preco)}</p>

            <div class="quantidade-item">

                <button onclick="alterarQuantidade('${item.chave}', -1)">
                    −
                </button>

                <span>${item.quantidade}</span>

                <button onclick="alterarQuantidade('${item.chave}', 1)">
                    +
                </button>

            </div>

            <button
                class="remover-item"
                onclick="removerCarrinho('${item.chave}')"
            >
                Remover produto
            </button>

        </div>

    `).join("");

}


// =========================================
// ALTERAR QUANTIDADE
// =========================================

  
function alterarQuantidade(chave, alteracao) {

    const item = carrinho.find(
        produto => produto.chave === chave
    );

    if (!item) return;

    const novaQuantidade = item.quantidade + alteracao;

    if (novaQuantidade > 99) {
        alert("Limite de 99 unidades por produto.");
        return;
    }

    if (novaQuantidade <= 0) {

        carrinho = carrinho.filter(
            produto => produto.chave !== chave
        );

    } else {

        item.quantidade = novaQuantidade;

    }

    atualizarCarrinho();
}


// =========================================
// REMOVER PRODUTO
// =========================================

function removerCarrinho(chave) {

    carrinho = carrinho.filter(
        item => item.chave !== chave
    );

    atualizarCarrinho();

}


// =========================================
// ABRIR E FECHAR CARRINHO
// =========================================

function abrirCarrinho() {

    document
        .getElementById("painel-carrinho")
        ?.classList.add("aberto");

}


function fecharCarrinho() {

    document
        .getElementById("painel-carrinho")
        ?.classList.remove("aberto");

}


// =========================================
// FINALIZAR COMPRA PELO WHATSAPP
// =========================================

function finalizarCompra() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;
    }
         for (const item of carrinho) {

    const produtoAtual = produtos.find(
        produto => produto.id === item.id
    );

    if (
        !produtoAtual ||
        !Number.isInteger(item.quantidade) ||
        item.quantidade < 1 ||
        item.quantidade > 99
    ) {
        alert("Encontramos um problema no carrinho. Confira seus produtos.");
        return;
    }

    // Atualiza os dados com o catálogo atual.
    item.nome = produtoAtual.nome;
    item.preco = produtoAtual.preco;
}

    

    if (!/^\d{12,13}$/.test(WHATSAPP_NUMBER)) {

        alert("Configure o número de WhatsApp da loja no arquivo script.js.");

        return;

    }

    let mensagem =
        "Olá! Gostaria de fazer um pedido na Estilo Gravatas.\n\n";

    carrinho.forEach(item => {

        mensagem +=
            `• ${item.nome}\n` +
            (item.tamanho
                ? `Tamanho: ${item.tamanho}\n`
                : "") +
            `Quantidade: ${item.quantidade}\n` +
            `Subtotal: ${formatarPreco(item.preco * item.quantidade)}\n\n`;

    });

    const total = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    mensagem += `*TOTAL: ${formatarPreco(total)}*`;

    mensagem +=
        "\n\nGostaria de confirmar a disponibilidade dos produtos.";

    const link =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");


}


// =========================================
// BOTÃO DE CONTATO
// =========================================

const botaoContato = document.getElementById("contato-whatsapp");

if (botaoContato) {

    botaoContato.href = `https://wa.me/${WHATSAPP_NUMBER}`;

    botaoContato.target = "_blank";

    botaoContato.rel = "noopener noreferrer";

}

// SELEÇÃO VISUAL DE TAMANHOS

const botoesTamanho = document.querySelectorAll(".opcao-tamanho");
const seletorTamanho = document.getElementById("modal-tamanho");

botoesTamanho.forEach(botao => {

    botao.addEventListener("click", () => {

        botoesTamanho.forEach(item => {
            item.classList.remove("selecionado");
        });

        botao.classList.add("selecionado");

        seletorTamanho.value = botao.dataset.tamanho;

    });

});

// =========================================
// INICIALIZAÇÃO
// =========================================

mostrarProdutos(produtos);

atualizarCarrinho();
