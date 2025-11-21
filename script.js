document.addEventListener('DOMContentLoaded', () => {
    const cardContainer = document.querySelector("#card-container");
    const searchInput = document.querySelector("#searchInput");
    const searchForm = document.querySelector("#searchForm");
    let allData = [];

    // 1. Busca os dados do arquivo JSON
    async function fetchData() {
        try {
            const response = await fetch("data.json");
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            allData = await response.json();
            renderCards(allData);
        } catch (error) {
            console.error("Não foi possível carregar os dados:", error);
            cardContainer.innerHTML = "<p>Erro ao carregar as informações. Tente novamente mais tarde.</p>";
        }
    }

    // 2. Renderiza os cards na tela
    function renderCards(items) {
        // Limpa o container antes de adicionar novos cards
        cardContainer.innerHTML = "";

        // Verifica se há itens para exibir
        if (items.length === 0) {
            cardContainer.innerHTML = `<p class="no-results">Nenhum resultado encontrado.</p>`;
            return;
        }

        // Cria e adiciona um card para cada item
        for (const item of items) {
            const card = document.createElement("article");
            card.classList.add("card");
            card.innerHTML = `
                <img src="${item.imagem}" alt="Logo ${item.nome}" class="card__image">
                <h3 class="card__title">${item.nome}</h3>
                <p class="card__text"><strong>Ano:</strong> ${item.ano}</p>
                <p class="card__text">${item.descrição}</p>
                <a href="${item.link}" target="_blank" class="btn">Saiba mais</a>
            `;
            cardContainer.appendChild(card);
        }
    }

    // 3. Filtra os dados com base na busca
    function handleSearch(event) {
        // Impede o comportamento padrão do formulário (recarregar a página)
        event.preventDefault();
        const searchTerm = searchInput.value.toLowerCase().trim();

        const filteredData = allData.filter(item =>
            item.nome.toLowerCase().includes(searchTerm) ||
            item.descrição.toLowerCase().includes(searchTerm)
        );

        renderCards(filteredData);
    }

    // Adiciona o evento de 'submit' ao formulário
    searchForm.addEventListener('submit', handleSearch);
    
    // Bônus: busca em tempo real enquanto o usuário digita
    searchInput.addEventListener('input', handleSearch);

    // Inicia o processo carregando os dados
    fetchData();
});


      