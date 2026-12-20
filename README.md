# CATÁLOGO DE IMOVÉIS 

## Funcionalidades

**Cadastro de imóveis:** formulário com título, bairro, preço, quantidade de quartos e URL da imagem.
- **Imagem padrão automática:** caso o usuário deixe o campo de imagem em branco (ou apenas com espaços), o sistema aplica uma foto padrão automaticamente.
- **Formatação monetária:** exibição dos valores formatados em Real brasileiro (`R$`) com `toLocaleString("pt-BR")`.
- **Persistência no navegador:** os imóveis cadastrados continuam salvos mesmo após fechar ou recarregar a página, usando `localStorage`.
- **Exclusão segura por ID:** cada imóvel recebe um identificador único (`Date.now()`), garantindo a remoção exata do item selecionado.

---

## Tecnologias Utilizadas

- **HTML5:** estrutura semântica da página e do formulário de cadastro.
- **CSS3:** estilização dos cards, layout e responsividade.
- **JavaScript (ES6+):** manipulação do DOM, eventos, métodos de array (`forEach`, `filter`), `JSON` e `localStorage`.

##  Como executar o projeto

1. Clone este repositório:
   ```bash
   git clone https://github.com/Felipe-Lima-Dev/catalogo_Imoveis
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd catalogo-imoveis
   ```
3. Abra o arquivo `index.html` diretamente no navegador (ou utilize a extensão **Live Server** no VS Code).

---

## Estrutura de Arquivos

```text
catalogo-imoveis/
├── index.html   # Estrutura da página e formulário
├── style.css    # Estilização dos cards e layout
├── script.js    # Lógica de cadastro, listagem, exclusão e localStorage
└── README.md    # Documentação do projeto
```

## O que aprendi neste projeto

Desenvolver este catálogo na prática me ajudou a conectar conceitos essenciais do JavaScript moderno para construir uma aplicação interativa sem depender de um servidor:

- **Manipulação do DOM e `querySelector`:** Aprendi a enxergar o HTML como uma árvore de elementos (`document`) que o JavaScript pode ler e modificar. Usei `document.querySelector()` com seletores CSS (`#id` e `.classe`) para capturar o formulário, ler o que o usuário digitou nos inputs (`.value`) e injetar novos cards na tela com `innerHTML` e `+=`.
- **Prevenir o recarregamento da página (`submit` e `preventDefault`):** Entendi que formulários HTML recarregam a página por padrão ao serem enviados. Ao escutar o evento `submit` no `<form>` com `addEventListener` e chamar `event.preventDefault()`, consegui interceptar o envio e deixar o JavaScript assumir o controle dos dados sem perder o estado da aplicação.
- **Validação e tratamento de entradas:** Aprendi a não confiar diretamente no dado bruto que vem do formulário. Como todo `.value` chega como texto (`string`), usei `Number()` para converter preço e quartos em números reais, `.trim()` para remover espaços vazios acidentais na URL da imagem e o operador lógico `||` (OR) para aplicar uma imagem padrão caso o campo ficasse vazio.
- **Organização com Funções:** Estruturei o código separando responsabilidades em funções reutilizáveis — como `exibirImoveis()` (que limpa o container antes de redesenhar os cards para evitar duplicidade) e `salvarNoLocalStorage()`, facilitando a leitura e a manutenção do fluxo (`push` -> salvar -> exibir -> `form.reset()`).
- **Persistência de dados com `localStorage` e JSON:** Compreendi como funciona o armazena
