document.addEventListener('DOMContentLoaded', () => {
    // 1. Referências aos elementos do DOM
    const tabelaBody = document.querySelector('#tabelaEstoque tbody');
    const tabelaEstoque = document.querySelector('#tabelaEstoque');
    const mensagemVazio = document.querySelector('#mensagemVazio');

    // 2. Função para remover um produto do estoque
    function removerProduto(index) {
        let produtos = JSON.parse(localStorage.getItem('produtos'));
        
        // Remove 1 elemento a partir da posição 'index'
        produtos.splice(index, 1); 

        // Salva a lista ATUALIZADA no localStorage
        localStorage.setItem('produtos', JSON.stringify(produtos));

        // Recarrega o estoque para refletir a exclusão na tela
        carregarEstoque();
    }

    // 3. Função principal para carregar e exibir os produtos
    function carregarEstoque() {
        // Limpa o corpo da tabela antes de carregar novos dados
        tabelaBody.innerHTML = '';
        
        const produtosJSON = localStorage.getItem('produtos');
        
        // Verifica se há produtos salvos ou se o array está vazio
        if (!produtosJSON || JSON.parse(produtosJSON).length === 0) {
            tabelaEstoque.style.display = 'none';
            mensagemVazio.style.display = 'block';
            return;
        }

        // Converte a string JSON de volta para um Array de objetos
        const produtos = JSON.parse(produtosJSON);

        // Exibe a tabela
        tabelaEstoque.style.display = 'table';
        mensagemVazio.style.display = 'none';

        // Itera sobre os produtos e cria as linhas da tabela
        produtos.forEach((produto, index) => { 
            const row = tabelaBody.insertRow();
            
            // Garante que os valores são tratados como números
            const valorUnitario = parseFloat(produto.valor);
            const quantidade = parseInt(produto.quantidade);
            const valorTotal = (quantidade * valorUnitario).toFixed(2);
            
            // Células de dados
            row.insertCell().textContent = produto.nome;
            row.insertCell().textContent = quantidade;
            row.insertCell().textContent = `R$ ${valorUnitario.toFixed(2).replace('.', ',')}`;
            row.insertCell().textContent = `R$ ${valorTotal.replace('.', ',')}`;
            
            // Célula do botão de exclusão
            const acaoCell = row.insertCell();
            const btnExcluir = document.createElement('button');
            btnExcluir.textContent = 'Excluir';
            btnExcluir.classList.add('btn-excluir');
            btnExcluir.dataset.index = index; // Armazena o índice do produto para exclusão
            
            acaoCell.appendChild(btnExcluir);
        });
    }

    // 4. Adiciona o Event Listener GLOBAL para gerenciar o clique no botão de Excluir
    tabelaBody.addEventListener('click', (event) => {
        // Checa se o elemento clicado é o botão de exclusão
        if (event.target.classList.contains('btn-excluir')) {
            const indexParaExcluir = event.target.dataset.index;
            
            // Confirmação antes de excluir
            if (confirm("Tem certeza que deseja excluir este produto do estoque?")) {
                removerProduto(indexParaExcluir);
            }
        }
    });

    // 5. Inicia o carregamento do estoque quando a página é carregada
    carregarEstoque();
});