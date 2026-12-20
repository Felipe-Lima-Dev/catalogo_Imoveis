

// 1. Dados iniciais (usando exatamente as imagens e textos do seu HTML)
const imoveisIniciais = [
    {
        id: 1,
        titulo: "Apartamento Luxo",
        bairro: "Centro",
        preco: 500000,
        quarto: 3,
        imagem: "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_640.jpg"
    },
    {
        id: 2,
        titulo: "Casa de Campo",
        bairro: "São José",
        preco: 350000,
        quarto: 4,
        imagem: "https://cdn.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg"
    },
    {
        id: 3,
        titulo: "Cobertura Moderna",
        bairro: "Boa Vista",
        preco: 750000,
        quarto: 5,
        imagem: "https://img.magnific.com/fotos-gratis/casa-isolada-no-campo_1303-23773.jpg"
    }
];

// 2. Carrega do localStorage ou usa os iniciais
let imoveis = JSON.parse(localStorage.getItem("catalogoImoveis")) || imoveisIniciais;

function salvarNoLocalStorage() {
    localStorage.setItem("catalogoImoveis", JSON.stringify(imoveis));
}

// 3. Renderiza os cards mantendo as mesmas classes do seu HTML/CSS
function exibirImoveis() {
    const container = document.querySelector(".imoveis-container")
    container.innerHTML = "";

    if (imoveis.length === 0) {
        container.innerHTML = "<p>Nenhum imóvel cadastrado ainda</p>";
        return;
    }

    imoveis.forEach((imovel, index) => {
        const precoFormatado = Number(imovel.preco).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        container.innerHTML += `
            <article class="card card-imovel${index + 1}">
                <div>
                    <h2>Imóvel ${index + 1}</h2>
                    <img class="img" src="${imovel.imagem}" alt="Imagem do ${imovel.titulo}">
                    <p>${imovel.titulo}</p>
                    <p>Bairro: ${imovel.bairro}</p>
                    <p>${precoFormatado}</p>
                    <p>${imovel.quarto} quartos</p>
                    <button class="button button${index + 1}" type="button" onclick="excluirImovel(${imovel.id})">Excluir</button>
                </div>
            </article>
        `;
    });
}

// 4. Cadastrar novo imóvel pelo formulário
const form = document.querySelector("#formulario");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const urlImagem = document.querySelector("#imagem").value.trim();
    
    const novoImovel = {
        id: Date.now(), // Gera um ID único baseado no tempo
        titulo: document.querySelector("#titulo").value.trim(),
        bairro: document.querySelector("#bairro").value.trim(),
        preco: Number(document.querySelector("#preco").value),
        quarto: Number(document.querySelector("#quarto").value),
        // Se deixar a URL vazia, coloca uma imagem padrão para não quebrar o card
        imagem: urlImagem || "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_640.jpg"
        
    };
    
    if (!novoImovel.titulo || !novoImovel.bairro) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    if (isNaN(novoImovel.preco) || novoImovel.preco <= 0) {
        alert("Por favor, informe um preço válido maior que zero.");
        return;
    }
    if (isNaN(novoImovel.quarto) || novoImovel.quarto <= 0 || !Number.isInteger(novoImovel.quarto)) {
        alert("Por favor, informe um número válido de quartos.");
        return;
    }

    imoveis.push(novoImovel);
    salvarNoLocalStorage();
    exibirImoveis();
    form.reset();
});

// 5. Excluir imóvel ao clicar no botão
function excluirImovel(id) {
    imoveis = imoveis.filter(imovel => imovel.id !== id);
    salvarNoLocalStorage();
    exibirImoveis();
}

// Inicia a listagem assim que a página abre
document.addEventListener("DOMContentLoaded", exibirImoveis);

