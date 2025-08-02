function loadSales() {
    fetch('http://localhost:3000/get-sales')  // Altere a URL para localhost:3000
        .then(response => response.json())
        .then(data => {
            console.log('Vendas carregadas:', data); // Verifique no console se os dados estão sendo carregados corretamente

            const tableBody = document.getElementById('sales-table').getElementsByTagName('tbody')[0];
            tableBody.innerHTML = ''; // Limpar a tabela antes de preencher

            data.forEach((venda) => {
                let row = tableBody.insertRow();

                row.insertCell(0).textContent = venda.id; // Exibe o número da venda
                row.insertCell(1).textContent = venda.produtos; // Exibe os produtos
                row.insertCell(2).textContent = venda.quantidade; // Exibe a quantidade total de itens vendidos
                row.insertCell(3).textContent = venda.preco; // Exibe o preço unitário
                row.insertCell(4).textContent = venda.forma_pagamento; // Exibe a forma de pagamento
                row.insertCell(5).textContent = venda.pagamento_antecipado; // Exibe se foi pago antecipado
                row.insertCell(6).textContent = venda.nome_reserva; // Exibe o nome da reserva
                row.insertCell(7).textContent = venda.total; // Exibe o valor total
            });
        })
        .catch(error => {
            console.error('Erro ao carregar vendas:', error);
        });
}

// Função para lançar a venda
function lancarVenda() {
    const products = [
        { id: 'comboChurrasco', name: 'Combo Churrasco', price: 14.99 },
        { id: 'espetoLinguiça', name: 'Espeto Linguiça', price: 6.99 },
        { id: 'espetoCarne', name: 'Espeto Carne', price: 8.99 },
        { id: 'combo', name: 'Combo Maça do Amor + Canjica + Caldo', price: 15.00 },
        { id: 'morangoDoAmor', name: 'Morango do Amor', price: 10.00 },
        { id: 'copoSuco', name: 'Copo de Suco', price: 1.50 },
        { id: 'macaDoAmor', name: 'Maçã do Amor', price: 4.00 },
        { id: 'canjica', name: 'Canjica', price: 6.00 },
        { id: 'caldoVerde', name: 'Caldo Verde', price: 6.00 }
    ];

    let venda = {
        numero: saleNumber++,
        produtos: [],
        total: 0,
        formaPagamento: document.getElementById("pagamento").value,
        pagamentoAntecipado: document.getElementById("antecipado").value,
        nomeReserva: document.getElementById("antecipado").value === 'sim' ? document.getElementById("nomeReserva").value : "-"
    };

    products.forEach(product => {
        const quantity = parseInt(document.getElementById(`${product.id}Qty`).textContent);
        if (quantity > 0) {
            const totalProduto = quantity * product.price;
            venda.produtos.push({ name: product.name, quantity: quantity, price: product.price, total: totalProduto });
            venda.total += totalProduto;
        }
    });

    // Enviar venda para o back-end
    fetch('http://localhost:3000/add-sale', {  // Alterar URL para localhost:3000
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(venda)
    })
    .then(response => response.json())
    .then(data => {
        alert(`Venda registrada com sucesso! ID da venda: ${data.saleId}`);
        resetQuantities(); // Reseta as quantidades após o lançamento
        resetTotal(); // Zera o valor total de vendas
    })
    .catch(error => {
        console.error('Erro:', error);
        alert('Erro ao registrar a venda. Tente novamente!');
    });
}
