<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Permitir requisições de qualquer origem
header("Access-Control-Allow-Origin: *");  // Aceita requisições de qualquer domínio
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");  // Permite métodos de requisição
header("Access-Control-Allow-Headers: Content-Type");  // Permite o cabeçalho Content-Type

// Conexão com o banco de dados
$servername = "sql300.epizy.com";  // Substitua pelo servidor MySQL do InfinityFree
$username = "seu_usuario_mysql";   // Nome de usuário do banco de dados
$password = "sua_senha_mysql";     // Senha do banco de dados
$dbname = "seu_banco_de_dados";   // Nome do banco de dados

// Cria a conexão
$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Consulta para pegar todas as vendas
$sql = "SELECT * FROM vendas";
$result = $conn->query($sql);

$sales = [];

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $sales[] = $row;
    }
} else {
    echo json_encode([]);
    exit;
}

// Retorna os dados como JSON
echo json_encode($sales);

$conn->close();
?>


// Conexão com o banco de dados
$servername = "sql306.infinityfree.com";  // Substitua pelo servidor MySQL do InfinityFree
$username = "if0_38794696";  // Nome de usuário do banco de dados
$password = "267806gt";  // Senha do banco de dados
$dbname = "if0_38794696_vendas";  // Nome do banco de dados

// Conexão com o MySQL
$conn = new mysqli($servername, $username, $password, $dbname);

// Verifica a conexão
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Recebe os dados do frontend
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Insere os dados no banco de dados
$stmt = $conn->prepare("INSERT INTO vendas (cliente, produto, quantidade, preco, total, antecipado, pagamento) VALUES (?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssddsss", $data['cliente'], $data['produto'], $data['quantidade'], $data['preco'], $data['total'], $data['antecipado'], $data['pagamento']);
$stmt->execute();

// Retorna a resposta
echo json_encode(["message" => "Venda registrada com sucesso!"]);

// Fecha a conexão
$stmt->close();
$conn->close();
?>
