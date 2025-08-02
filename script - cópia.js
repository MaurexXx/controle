let salesData = [];
let saleNumber = 1;

function adjustQuantity(product, change) {
    let quantitySpan = document.getElementById(`${product}Qty`);
    let currentQuantity = parseInt(quantitySpan.textContent);
    currentQuantity += change;

    if (currentQuantity < 0) currentQuantity = 0;
    quantitySpan.textContent = currentQuantity;

    calcularTotal(); // Recalcular o total após ajustar a quantidade
}

function calcularTotal() {
    let total = 0;
    const products = [
        { id: 'comboChurrasco', price: 14.99 },
        { id: 'espetoLinguiça', price: 6.99 },
        { id: 'espetoCarne', price: 8.99 },
        { id: 'combo', price: 15.00 },
        { id: 'morangoDoAmor', price: 10.00 }
    ];

    products.forEach(product => {
        const quantity = parseInt(document.getElementById(`${product.id}Qty`).textContent);
        total += quantity * product.price;
    });

    const antecipado = document.getElementById("antecipado").value;
    if (antecipado === 'sim') {
        total *= 0.9; // 10% de desconto para pagamento antecipado
    }

    document.getElementById("total").textContent = total.toFixed(2);
}

function lancarVenda() {
    const products = [
        { id: 'comboChurrasco', name: 'Combo Churrasco', price: 14.99 },
        { id: 'espetoLinguiça', name: 'Espeto Linguiça', price: 6.99 },
        { id: 'espetoCarne', name: 'Espeto Carne', price: 8.99 },
        { id: 'combo', name: 'Combo Maça do Amor + Canjica + Caldo', price: 15.00 },
        { id: 'morangoDoAmor', name: 'Morango do Amor', price: 10.00 }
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

    salesData.unshift(venda); // Inserir no início para que a última venda apareça primeiro
    updateSalesTable();
    resetQuantities(); // Reseta as quantidades após o lançamento
    resetTotal(); // Zera o valor total de vendas

    // Ocultar o campo "Nome da Reserva" após o lançamento da venda
    hideNameField();
}

function resetQuantities() {
    const products = ['comboChurrasco', 'espetoLinguiça', 'espetoCarne', 'combo', 'morangoDoAmor'];
    products.forEach(product => {
        document.getElementById(`${product}Qty`).textContent = 0; // Resetar quantidade
    });
    document.getElementById("antecipado").value = "não"; // Resetar pagamento antecipado para "não"
    document.getElementById("pagamento").value = "dinheiro"; // Resetar forma de pagamento para "dinheiro"
    document.getElementById("nomeReserva").value = ""; // Limpar campo de nome reserva
}

function resetTotal() {
    document.getElementById("total").textContent = '0.00'; // Zerar o total de vendas
}

function updateSalesTable() {
    const tableBody = document.getElementById('sales-table').getElementsByTagName('tbody')[0];
    tableBody.innerHTML = '';

    salesData.forEach((venda, index) => {
        let row = tableBody.insertRow();

        row.insertCell(0).textContent = venda.numero;
        
        // Exibir somente o nome do produto (sem a quantidade)
        let produtosDetails = venda.produtos.map(p => `${p.name}`).join('<br>');
        row.insertCell(1).innerHTML = produtosDetails;

        // Exibir a quantidade total de itens vendidos
        row.insertCell(2).textContent = venda.produtos.reduce((acc, p) => acc + p.quantity, 0);

        // Exibir o preço unitário de cada item
        row.insertCell(3).innerHTML = venda.produtos.map(p => `R$ ${p.price.toFixed(2)}`).join('<br>');

        // Exibir a forma de pagamento
        row.insertCell(4).textContent = venda.formaPagamento;

        // Exibir o pagamento antecipado
        row.insertCell(5).textContent = venda.pagamentoAntecipado;

        // Exibir o nome da reserva ou "-" se não houver
        row.insertCell(6).textContent = venda.nomeReserva;

        // Exibir o valor total da venda
        row.insertCell(7).textContent = venda.total.toFixed(2);

        // Botão de excluir
        row.insertCell(8).innerHTML = `<button onclick="showDeleteModal(${index})">Excluir</button>`;
    });
}

function showDeleteModal(index) {
    const modal = document.getElementById("deleteModal");
    const venda = salesData[index];

    // Guardar o índice da venda para excluir
    modal.dataset.saleIndex = index;

    modal.style.display = "block";
}

function closeDeleteModal() {
    const modal = document.getElementById("deleteModal");
    modal.style.display = "none";
}

function confirmDelete() {
    const password = document.getElementById("delete-password").value;
    if (password === "alma") {
        const modal = document.getElementById("deleteModal");
        const saleIndex = modal.dataset.saleIndex;

        // Remover a venda da lista de vendas
        salesData.splice(saleIndex, 1);

        // Atualizar a tabela após a exclusão
        updateSalesTable();
        
        closeDeleteModal();
    } else {
        document.getElementById("error-message").style.display = "block"; // Exibir mensagem de erro
    }
}

function toggleNameField() {
    const antecipado = document.getElementById("antecipado").value;
    const nameSection = document.getElementById("name-section");

    if (antecipado === 'sim') {
        nameSection.style.display = 'block'; // Exibir o campo de nome da reserva
    } else {
        nameSection.style.display = 'none'; // Ocultar o campo de nome da reserva
    }
}

// Função para ocultar o campo "Nome da Reserva" após o lançamento da venda
function hideNameField() {
    const nameSection = document.getElementById("name-section");
    nameSection.style.display = 'none'; // Ocultar campo de nome reserva após venda
}

// Mostrar o modal para calcular o troco
function showTrocoModal() {
    const totalVenda = document.getElementById("total").textContent;
    document.getElementById("modal-total").textContent = totalVenda;
    document.getElementById("trocoModal").style.display = "block";
}

// Fechar o modal de troco
function closeTrocoModal() {
    document.getElementById("trocoModal").style.display = "none";
}

// Calcular o troco
function calcularTroco() {
    const valorPago = parseFloat(document.getElementById("valorPago").value);
    const totalVenda = parseFloat(document.getElementById("modal-total").textContent);

    if (valorPago >= totalVenda) {
        const troco = valorPago - totalVenda;
        document.getElementById("troco").textContent = troco.toFixed(2);
    } else {
        alert("Valor pago é menor que o total da venda!");
    }
}
