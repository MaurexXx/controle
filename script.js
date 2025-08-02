let salesData = [];
let saleNumber = 1;

// Função para ajustar a quantidade de um produto (aumentar ou diminuir)
function adjustQuantity(product, change) {
    // Pega o elemento de quantidade do produto (exemplo: comboChurrascoQty)
    const quantityElement = document.getElementById(product + 'Qty');

    // Pega a quantidade atual. Se o conteúdo não for um número, começa com 0
    let currentQuantity = parseInt(quantityElement.textContent) || 0;

    // Ajusta a quantidade de acordo com o valor de 'change' (positivo ou negativo)
    currentQuantity += change;

    // Garante que a quantidade não seja menor que 0
    if (currentQuantity < 0) {
        currentQuantity = 0;
    }

    // Atualiza a quantidade exibida no elemento
    quantityElement.textContent = currentQuantity;

    // Atualiza o total após ajustar a quantidade
    calcularTotal(); // Chama a função para recalcular o total com a nova quantidade
}

// Função para recalcular o total com base nas quantidades e preços dos produtos
function calcularTotal() {
    let total = 0;

    // Lista de produtos com seus respectivos preços
    const products = [
        { id: 'comboChurrasco', price: 14.99 },
        { id: 'espetoLinguiça', price: 6.99 },
        { id: 'espetoCarne', price: 8.99 },
        { id: 'copoSuco', price: 1.50 },
        { id: 'combo', price: 15.00 },
        { id: 'morangoDoAmor', price: 10.00 },
        { id: 'macaDoAmor', price: 4.00 },
        { id: 'canjica', price: 6.00 },
        { id: 'caldoVerde', price: 6.00 }
    ];

    // Itera sobre os produtos para calcular o total
    products.forEach(product => {
        const quantity = parseInt(document.getElementById(`${product.id}Qty`).textContent); // Pega a quantidade
        total += quantity * product.price; // Calcula o total
    });

    // Aplica o desconto para pagamento antecipado
    const antecipado = document.getElementById("antecipado").value;
    if (antecipado === 'sim') {
        total *= 0.9; // 10% de desconto
    }

    // Exibe o total calculado
    document.getElementById("total").textContent = total.toFixed(2);
}

// Função para lançar a venda (gravar no banco ou processar no servidor)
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
        numero: saleNumber++, // Incrementa o número da venda
        produtos: [],
        total: 0,
        formaPagamento: document.getElementById("pagamento").value,
        pagamentoAntecipado: document.getElementById("antecipado").value,
        nomeReserva: document.getElementById("antecipado").value === 'sim' ? document.getElementById("nomeReserva").value : "-"
    };

    // Adiciona os produtos vendidos à venda
    products.forEach(product => {
        const quantity = parseInt(document.getElementById(`${product.id}Qty`).textContent);
        if (quantity > 0) {
            const totalProduto = quantity * product.price;
            venda.produtos.push({ name: product.name, quantity: quantity, price: product.price, total: totalProduto });
            venda.total += totalProduto;
        }
    });

    // Enviar venda para o back-end (PHP)
    fetch('get-sales.php')
    .then(response => {
        if (!response.ok) {
            throw new Error('Erro ao carregar as vendas');
        }
        return response.json();  // Tenta converter a resposta para JSON
    })
    .then(data => {
        console.log('Vendas carregadas:', data);
    })
    .catch(error => {
        console.error('Erro ao carregar vendas:', error);
        alert('Ocorreu um erro ao carregar as vendas. Tente novamente mais tarde.');
    });


}


// Função para resetar as quantidades de todos os produtos
function resetQuantities() {
    const products = ['comboChurrasco', 'espetoLinguiça', 'espetoCarne', 'combo', 'morangoDoAmor', 'copoSuco', 'macaDoAmor', 'canjica', 'caldoVerde'];
    products.forEach(product => {
        document.getElementById(`${product}Qty`).textContent = 0; // Resetar quantidade
    });
    document.getElementById("antecipado").value = "não"; // Resetar pagamento antecipado para "não"
    document.getElementById("pagamento").value = "dinheiro"; // Resetar forma de pagamento para "dinheiro"
    document.getElementById("nomeReserva").value = ""; // Limpar campo de nome reserva
}

// Função para resetar o total de vendas
function resetTotal() {
    document.getElementById("total").textContent = '0.00'; // Zerar o total de vendas
}

// Função para carregar as vendas (se estiver usando o backend)
function loadSales() {
    fetch('/get-sales') // Alterar para a URL do seu backend PHP
        .then(response => response.json())
        .then(data => {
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

// Carregar as vendas quando a página for carregada
window.onload = loadSales;
