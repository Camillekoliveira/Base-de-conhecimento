let cardContainer = document.querySelector(".card-container");
let dados = [];

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);

    // Adiciona um ouvinte de evento ao campo de busca
    const searchInput = document.querySelector("#search-input");
    searchInput.addEventListener("input", () => {
        const termoBusca = searchInput.value.toLowerCase();
        const dadosFiltrados = dados.filter(dado => {
            // Verifica se o termo de busca corresponde ao nome, ano ou descrição
            return (
                dado.nome.toLowerCase().includes(termoBusca) ||
                dado.ano.toLowerCase().includes(termoBusca) ||
                dado.descricao.toLowerCase().includes(termoBusca)
            );
        });
        renderizarCards(dadosFiltrados);
    });
}

function renderizarCards(dadosParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar os novos
    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}