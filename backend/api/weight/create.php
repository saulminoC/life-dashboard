<?php
include_once '../../config/cors.php';
include_once '../../config/db.php';

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->weight)) {
    try {
        $sql = "INSERT INTO weight_logs (weight, date) VALUES (:weight, CURDATE())
                ON DUPLICATE KEY UPDATE weight = :weight_update";
        
        $stmt = $pdo->prepare($sql);
        
        $stmt->execute([
            ':weight' => $data->weight,
            ':weight_update' => $data->weight
        ]);

        echo json_encode(["message" => "Peso registrado"]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["error" => $e->getMessage()]);
    }
}
?>