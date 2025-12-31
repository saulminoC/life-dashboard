<?php
// backend/api/finance/create.php
include_once '../../config/cors.php';
include_once '../../config/db.php';

// Recibir los datos crudos del POST (React envía JSON)
$data = json_decode(file_get_contents("php://input"));

if(
    !empty($data->type) &&
    !empty($data->category) &&
    !empty($data->amount)
){
    try {
        $sql = "INSERT INTO transactions (type, category, amount, date) VALUES (:type, :category, :amount, CURDATE())";
        $stmt = $pdo->prepare($sql);

        // Limpiar datos (Sanitización básica)
        $type = htmlspecialchars(strip_tags($data->type));
        $category = htmlspecialchars(strip_tags($data->category));
        $amount = htmlspecialchars(strip_tags($data->amount));

        // Ejecutar
        if($stmt->execute([':type' => $type, ':category' => $category, ':amount' => $amount])) {
            http_response_code(201); // 201 = Created
            echo json_encode(["message" => "Transacción creada exitosamente."]);
        } else {
            throw new Exception("Error al ejecutar el query.");
        }
    } catch (Exception $e) {
        http_response_code(503); // 503 = Service Unavailable
        echo json_encode(["error" => "No se pudo crear: " . $e->getMessage()]);
    }
} else {
    http_response_code(400); // 400 = Bad Request
    echo json_encode(["error" => "Datos incompletos."]);
}
?>