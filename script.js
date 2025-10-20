const nomeInput = document.querySelector('#nome');
const quantidadeInput = document.querySelector('#qtd');
const valorInput = document.querySelector('#Valor');
const form = document.querySelector('#formProduto');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    // 1. Coleta os valores do formulário
    const produto = {
        nome: nomeInput.value,
        quantidade: parseInt(quantidadeInput.value), // Converte para número inteiro
        valor: parseFloat(valorInput.value).toFixed(2) // Converte para float e formata com 2 casas
    };

    // 2. Busca a lista existente de produtos no localStorage
    // Se não existir, inicializa com um array vazio.
    let produtos = JSON.parse(localStorage.getItem('produtos')) || [];

    // 3. Adiciona o novo produto à lista
    produtos.push(produto);

    // 4. Salva a lista atualizada de volta no localStorage
    localStorage.setItem('produtos', JSON.stringify(produtos));

    console.log('Produto Salvo:', produto);
    console.log('Estoque Atualizado:', produtos);
    
    // Opcional: Limpar o formulário após o envio bem-sucedido
    form.reset(); 

    // Opcional: Redirecionar para a página de estoque após salvar (como o link já existe no HTML)
    // window.location.href = 'estoque.html';
    
    // Adicione um feedback visual, como um alert
    alert(`Produto "${produto.nome}" adicionado ao estoque!`);
});

// Nota: Renomeei as variáveis para evitar conflitos (e.g., nome para nomeInput)