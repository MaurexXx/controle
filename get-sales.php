<?php
// Permitir requisições de qualquer origem (ajustado para permitir seu domínio)
header("Access-Control-Allow-Origin: *"); // Permite requisições de qualquer domínio
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS"); // Métodos permitidos
header("Access-Control-Allow-Headers: Content-Type"); // Permite o cabeçalho Content-Type

error_reporting(E_ALL);
ini_set('display_errors', 1);

// Conexão com o banco de dados
$servername = "sql300.epizy.com";  // Substitua pelo servidor MySQL do InfinityFree
$username = "seu_usuario_mysql";   // Nome de usuário do banco de dados
$password = "sua_senha_mysql";     // Senha do banco de dados
$dbname = "seu_banco_de_dados";   // Nome do banco de dados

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
